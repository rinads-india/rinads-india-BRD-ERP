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

import type { AiInferenceRecord, AiServiceContext, AiUsage, ChurnScore } from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher, LlmProvider } from '../../domain/ports.js';
import { type ChurnScoringInput, churnScoringSchema } from '../schemas.js';

type ChurnScoringOptions = {
  readonly useLlmEnhancement?: boolean;
};

const validationError = (details: unknown): AppError =>
  new ValidationError('Churn scoring input validation failed', details);

const numberFeature = (features: Record<string, unknown>, key: string): number | undefined => {
  const value = features[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
};

const clampScore = (score: number): number => Math.max(0, Math.min(100, Math.round(score)));

const riskBand = (score: number): ChurnScore['riskBand'] => {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
};

const heuristicChurnScore = (features: Record<string, unknown>): Omit<ChurnScore, 'customerId'> => {
  const drivers: string[] = [];
  let score = 25;

  const inactiveDays = numberFeature(features, 'inactiveDays');
  if (inactiveDays !== undefined) {
    score += Math.min(35, inactiveDays / 6);
    drivers.push(`${inactiveDays} inactive days`);
  }

  const nps = numberFeature(features, 'nps');
  if (nps !== undefined) {
    score += Math.max(0, 9 - nps) * 4;
    drivers.push(`NPS ${nps}`);
  }

  const complaintCount = numberFeature(features, 'complaintCount');
  if (complaintCount !== undefined) {
    score += Math.min(20, complaintCount * 5);
    drivers.push(`${complaintCount} complaints`);
  }

  const missedServiceCount = numberFeature(features, 'missedServiceCount');
  if (missedServiceCount !== undefined) {
    score += Math.min(18, missedServiceCount * 6);
    drivers.push(`${missedServiceCount} missed services`);
  }

  const purchaseRecencyDays = numberFeature(features, 'purchaseRecencyDays');
  if (purchaseRecencyDays !== undefined && purchaseRecencyDays < 180) {
    score -= 10;
    drivers.push('Recent purchase activity');
  }

  const finalScore = clampScore(score);
  const band = riskBand(finalScore);

  return {
    score: finalScore,
    riskBand: band,
    rationale: `${band} churn risk based on ${drivers.length > 0 ? drivers.join(', ') : 'baseline customer activity'}.`,
    drivers,
  };
};

const publishEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  score: ChurnScore,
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
      eventName: EVENT_NAMES.CHURN_SCORE_INFERRED,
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
        customerId: score.customerId,
        score: score.score,
        riskBand: score.riskBand,
      },
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish churn score event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class ChurnScoringService {
  private readonly useLlmEnhancement: boolean;

  constructor(
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
    private readonly llmProvider?: LlmProvider,
    options: ChurnScoringOptions = {},
  ) {
    this.useLlmEnhancement = options.useLlmEnhancement ?? false;
  }

  async scoreCustomer(input: ChurnScoringInput): Promise<Result<ChurnScore, AppError>> {
    const parsed = churnScoringSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));
    if (this.useLlmEnhancement && !this.llmProvider) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NOT_CONFIGURED',
          message: 'An LLM provider is required when churn scoring LLM enhancement is enabled',
          statusCode: 503,
        }),
      );
    }

    const heuristic = heuristicChurnScore(parsed.data.features);
    let score: ChurnScore = {
      customerId: parsed.data.customerId,
      ...heuristic,
    };

    let usage: AiUsage | undefined;
    if (this.useLlmEnhancement && this.llmProvider) {
      const completion = await this.llmProvider.completeChat({
        model: parsed.data.model,
        temperature: 0.1,
        messages: [
          {
            role: 'system',
            content:
              'You are a customer retention analyst. Return one concise rationale sentence; do not change the supplied score.',
          },
          {
            role: 'user',
            content: JSON.stringify({
              customerId: parsed.data.customerId,
              heuristicScore: heuristic.score,
              riskBand: heuristic.riskBand,
              drivers: heuristic.drivers,
              features: parsed.data.features,
            }),
          },
        ],
      });
      if (!completion.ok) return completion;
      score = { ...score, rationale: completion.value.text.trim() || score.rationale };
      usage = completion.value.usage;
    }

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'churn_score',
      input: { customerId: parsed.data.customerId, features: parsed.data.features },
      output: score,
      ...(this.useLlmEnhancement ? { model: parsed.data.model } : { provider: 'heuristic' as const }),
      ...(usage ? { usage } : {}),
      status: 'succeeded',
      createdAt: new Date(),
    };

    const saved = await this.repository?.saveInference(inference);
    if (saved && !saved.ok) return saved;

    const published = await publishEvent(this.publisher, this.context, inference, score);
    if (!published.ok) return published;

    return ok(score);
  }
}
