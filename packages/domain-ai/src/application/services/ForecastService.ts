import {
  type AggregateId,
  AppError,
  createUuid,
  err,
  EVENT_NAMES,
  ok,
  ValidationError,
  type Result,
  type Uuid,
} from '@brd-one/shared';

import type { AiInferenceRecord, AiServiceContext, ForecastResult } from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher } from '../../domain/ports.js';
import { forecastSeriesSchema, type ForecastSeriesInput } from '../schemas.js';

const validationError = (details: unknown): AppError =>
  new ValidationError('Forecast input validation failed', details);

const publishEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  forecast: ForecastResult,
): Promise<Result<void, AppError>> => {
  if (!publisher) return ok(undefined);
  if (!context?.tenantId) {
    return err(
      new AppError({
        code: 'AI_EVENT_CONTEXT_MISSING',
        message: 'tenantId is required to publish AI domain events',
        statusCode: 500,
      }),
    );
  }

  try {
    await publisher.publish({
      eventId: createUuid(),
      eventName: EVENT_NAMES.FORECAST_GENERATED,
      aggregateType: 'AiInference',
      aggregateId: inference.id as Uuid as AggregateId,
      tenantId: context.tenantId,
      branchId: context.branchId ?? null,
      occurredAt: new Date(),
      actorId: context.actorId ?? null,
      correlationId: context.correlationId ?? createUuid(),
      causationId: null,
      payload: {
        inferenceId: inference.id,
        metric: forecast.metric,
        horizon: forecast.forecast.length,
      },
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish forecast event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class ForecastService {
  constructor(
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
  ) {}

  async forecastSeries(input: ForecastSeriesInput): Promise<Result<ForecastResult, AppError>> {
    const parsed = forecastSeriesSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));

    const points = [...parsed.data.points].sort(
      (left, right) => left.timestamp.getTime() - right.timestamp.getTime(),
    );
    const baseTime = points[0]?.timestamp.getTime();
    if (baseTime === undefined) {
      return err(
        new AppError({
          code: 'AI_FORECAST_EMPTY_SERIES',
          message: 'Forecast series must include at least one point',
          statusCode: 400,
        }),
      );
    }

    const xs = points.map((point) => (point.timestamp.getTime() - baseTime) / (24 * 60 * 60 * 1000));
    const ys = points.map((point) => point.value);
    const xMean = xs.reduce((sum, value) => sum + value, 0) / xs.length;
    const yMean = ys.reduce((sum, value) => sum + value, 0) / ys.length;
    const numerator = xs.reduce((sum, x, index) => sum + (x - xMean) * ((ys[index] ?? 0) - yMean), 0);
    const denominator = xs.reduce((sum, x) => sum + (x - xMean) ** 2, 0);
    const slope = denominator === 0 ? 0 : numerator / denominator;
    const intercept = yMean - slope * xMean;

    const lastPoint = points[points.length - 1];
    if (!lastPoint) {
      return err(
        new AppError({
          code: 'AI_FORECAST_EMPTY_SERIES',
          message: 'Forecast series must include at least one point',
          statusCode: 400,
        }),
      );
    }

    const forecast = Array.from({ length: parsed.data.horizon }, (_, index) => {
      const daysAfterBase =
        (lastPoint.timestamp.getTime() - baseTime) / (24 * 60 * 60 * 1000) + index + 1;
      return {
        timestamp: new Date(lastPoint.timestamp.getTime() + (index + 1) * 24 * 60 * 60 * 1000),
        value: Math.max(0, intercept + slope * daysAfterBase),
      };
    });

    const result: ForecastResult = {
      metric: parsed.data.metric,
      forecast,
      slope,
      intercept,
    };

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'forecast',
      input: {
        metric: parsed.data.metric,
        points: points.map((point) => ({ timestamp: point.timestamp.toISOString(), value: point.value })),
        horizon: parsed.data.horizon,
      },
      output: {
        ...result,
        forecast: result.forecast.map((point) => ({
          timestamp: point.timestamp.toISOString(),
          value: point.value,
        })),
      },
      provider: 'statistical',
      status: 'succeeded',
      createdAt: new Date(),
    };

    const saved = await this.repository?.saveInference(inference);
    if (saved && !saved.ok) return saved;

    const published = await publishEvent(this.publisher, this.context, inference, result);
    if (!published.ok) return published;

    return ok(result);
  }
}
