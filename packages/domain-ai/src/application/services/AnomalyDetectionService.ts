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

import type {
  AiInferenceRecord,
  AiServiceContext,
  AnomalyDetectionResult,
} from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher } from '../../domain/ports.js';
import { anomalyDetectionSchema, type AnomalyDetectionInput } from '../schemas.js';

const validationError = (details: unknown): AppError =>
  new ValidationError('Anomaly detection input validation failed', details);

const publishEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  result: AnomalyDetectionResult,
): Promise<Result<void, AppError>> => {
  if (!publisher || result.anomalies.length === 0) return ok(undefined);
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
      eventName: EVENT_NAMES.ANOMALY_DETECTED,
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
        anomalyCount: result.anomalies.length,
        anomalies: result.anomalies.slice(0, 10).map((anomaly) => ({
          timestamp: anomaly.timestamp.toISOString(),
          value: anomaly.value,
          zScore: anomaly.zScore,
          direction: anomaly.direction,
        })),
      },
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish anomaly event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class AnomalyDetectionService {
  constructor(
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
  ) {}

  async detect(input: AnomalyDetectionInput): Promise<Result<AnomalyDetectionResult, AppError>> {
    const parsed = anomalyDetectionSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));

    const values = parsed.data.series.map((point) => point.value);
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const variance =
      values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
    const standardDeviation = Math.sqrt(variance);

    const anomalies =
      standardDeviation === 0
        ? []
        : parsed.data.series
            .map((point) => {
              const zScore = (point.value - mean) / standardDeviation;
              return {
                timestamp: point.timestamp,
                value: point.value,
                zScore,
                direction: zScore >= 0 ? ('high' as const) : ('low' as const),
              };
            })
            .filter((point) => Math.abs(point.zScore) >= parsed.data.threshold);

    const result: AnomalyDetectionResult = {
      anomalies,
      mean,
      standardDeviation,
    };

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'anomaly_detection',
      input: {
        threshold: parsed.data.threshold,
        series: parsed.data.series.map((point) => ({
          timestamp: point.timestamp.toISOString(),
          value: point.value,
        })),
      },
      output: {
        anomalies: result.anomalies.map((anomaly) => ({
          timestamp: anomaly.timestamp.toISOString(),
          value: anomaly.value,
          zScore: anomaly.zScore,
          direction: anomaly.direction,
        })),
        mean,
        standardDeviation,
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
