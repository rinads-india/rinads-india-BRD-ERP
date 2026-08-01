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
  AiUsage,
  RecommendationResult,
} from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher, LlmProvider } from '../../domain/ports.js';
import { recommendationSchema, type RecommendationInput } from '../schemas.js';

type RecommendationOptions = {
  readonly useLlmEnhancement?: boolean;
};

const validationError = (details: unknown): AppError =>
  new ValidationError('Recommendation input validation failed', details);

const numberFeature = (context: Record<string, unknown>, key: string): number | undefined => {
  const value = context[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
};

const booleanFeature = (context: Record<string, unknown>, key: string): boolean =>
  context[key] === true || context[key] === 'true' || context[key] === 'yes';

const heuristicRecommendation = (
  customerId: string,
  context: Record<string, unknown>,
): RecommendationResult => {
  const churnScore = numberFeature(context, 'churnScore');
  if (churnScore !== undefined && churnScore >= 70) {
    return {
      customerId,
      action: 'Schedule retention call with service advisor',
      priority: 'high',
      rationale: `High churn score ${churnScore} requires immediate retention outreach.`,
    };
  }

  if (booleanFeature(context, 'complaintOpen')) {
    return {
      customerId,
      action: 'Escalate open complaint and confirm resolution timeline',
      priority: 'high',
      rationale: 'Open complaint should be resolved before additional sales outreach.',
    };
  }

  const serviceDueDays = numberFeature(context, 'serviceDueDays');
  if (serviceDueDays !== undefined && serviceDueDays <= 14) {
    return {
      customerId,
      action: 'Send service booking reminder with available slots',
      priority: 'medium',
      rationale: `Service is due in ${serviceDueDays} days.`,
    };
  }

  const accessoryInterestScore = numberFeature(context, 'accessoryInterestScore');
  if (accessoryInterestScore !== undefined && accessoryInterestScore >= 60) {
    return {
      customerId,
      action: 'Offer curated accessories bundle',
      priority: 'medium',
      rationale: `Accessory interest score ${accessoryInterestScore} indicates upsell readiness.`,
    };
  }

  return {
    customerId,
    action: 'Send personalized relationship check-in',
    priority: 'low',
    rationale: 'No urgent risk or conversion signal was detected.',
  };
};

const publishEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  recommendation: RecommendationResult,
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
      eventName: EVENT_NAMES.RECOMMENDATION_GENERATED,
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
        customerId: recommendation.customerId,
        action: recommendation.action,
        priority: recommendation.priority,
      },
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish recommendation event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class RecommendationService {
  private readonly useLlmEnhancement: boolean;

  constructor(
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
    private readonly llmProvider?: LlmProvider,
    options: RecommendationOptions = {},
  ) {
    this.useLlmEnhancement = options.useLlmEnhancement ?? false;
  }

  async recommendNextBestAction(
    input: RecommendationInput,
  ): Promise<Result<RecommendationResult, AppError>> {
    const parsed = recommendationSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));
    if (this.useLlmEnhancement && !this.llmProvider) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NOT_CONFIGURED',
          message: 'An LLM provider is required when recommendation LLM enhancement is enabled',
          statusCode: 503,
        }),
      );
    }

    let recommendation = heuristicRecommendation(parsed.data.customerId, parsed.data.context);
    let usage: AiUsage | undefined;

    if (this.useLlmEnhancement && this.llmProvider) {
      const completion = await this.llmProvider.completeChat({
        model: parsed.data.model,
        temperature: 0.2,
        messages: [
          {
            role: 'system',
            content:
              'You are a dealership next-best-action analyst. Return one concise rationale sentence for the supplied action.',
          },
          {
            role: 'user',
            content: JSON.stringify({ recommendation, context: parsed.data.context }),
          },
        ],
      });
      if (!completion.ok) return completion;
      recommendation = {
        ...recommendation,
        rationale: completion.value.text.trim() || recommendation.rationale,
      };
      usage = completion.value.usage;
    }

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'recommendation',
      input: { customerId: parsed.data.customerId, context: parsed.data.context },
      output: recommendation,
      ...(this.useLlmEnhancement ? { model: parsed.data.model } : { provider: 'heuristic' as const }),
      ...(usage ? { usage } : {}),
      status: 'succeeded',
      createdAt: new Date(),
    };

    const saved = await this.repository?.saveInference(inference);
    if (saved && !saved.ok) return saved;

    const published = await publishEvent(this.publisher, this.context, inference, recommendation);
    if (!published.ok) return published;

    return ok(recommendation);
  }
}
