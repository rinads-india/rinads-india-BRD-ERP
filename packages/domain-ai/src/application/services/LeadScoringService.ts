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

import type { AiInferenceRecord, AiServiceContext, AiUsage, LeadScore } from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher, LlmProvider } from '../../domain/ports.js';
import { type LeadScoringInput, leadScoringSchema } from '../schemas.js';

type LeadScoringOptions = {
  readonly useLlmEnhancement?: boolean;
};

const validationError = (details: unknown): AppError =>
  new ValidationError('Lead scoring input validation failed', details);

const numberFeature = (features: Record<string, unknown>, key: string): number | undefined => {
  const value = features[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
};

const booleanFeature = (features: Record<string, unknown>, key: string): boolean =>
  features[key] === true || features[key] === 'true' || features[key] === 'yes';

const clampScore = (score: number): number => Math.max(0, Math.min(100, Math.round(score)));

const leadGrade = (score: number): LeadScore['grade'] => {
  if (score >= 75) return 'hot';
  if (score >= 45) return 'warm';
  return 'cold';
};

const heuristicLeadScore = (features: Record<string, unknown>): Omit<LeadScore, 'leadId'> => {
  const signals: string[] = [];
  let score = 45;

  if (booleanFeature(features, 'testDriveCompleted')) {
    score += 15;
    signals.push('Test drive completed');
  }
  if (booleanFeature(features, 'financePreApproved')) {
    score += 12;
    signals.push('Finance pre-approved');
  }
  if (booleanFeature(features, 'budgetMatched')) {
    score += 10;
    signals.push('Budget matches selected vehicle');
  }
  if (booleanFeature(features, 'exchangeReady')) {
    score += 6;
    signals.push('Exchange vehicle is ready');
  }

  const engagementScore = numberFeature(features, 'engagementScore');
  if (engagementScore !== undefined) {
    score += (Math.max(0, Math.min(100, engagementScore)) - 50) * 0.35;
    signals.push(`Engagement score ${engagementScore}`);
  }

  const daysSinceEnquiry = numberFeature(features, 'daysSinceEnquiry');
  if (daysSinceEnquiry !== undefined) {
    score -= Math.min(25, Math.max(0, daysSinceEnquiry - 3) * 2);
    signals.push(`${daysSinceEnquiry} days since enquiry`);
  }

  const responseTimeHours = numberFeature(features, 'responseTimeHours');
  if (responseTimeHours !== undefined) {
    score -= Math.min(12, Math.max(0, responseTimeHours - 4) * 0.5);
    signals.push(`${responseTimeHours} hour response time`);
  }

  const finalScore = clampScore(score);
  const grade = leadGrade(finalScore);

  return {
    score: finalScore,
    grade,
    rationale: `${grade} lead based on ${signals.length > 0 ? signals.join(', ') : 'baseline CRM signals'}.`,
    signals,
  };
};

const publishEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  score: LeadScore,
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
      eventName: EVENT_NAMES.LEAD_SCORE_INFERRED,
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
        leadId: score.leadId,
        score: score.score,
        grade: score.grade,
      },
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish lead score event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class LeadScoringService {
  private readonly useLlmEnhancement: boolean;

  constructor(
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
    private readonly llmProvider?: LlmProvider,
    options: LeadScoringOptions = {},
  ) {
    this.useLlmEnhancement = options.useLlmEnhancement ?? false;
  }

  async scoreLead(input: LeadScoringInput): Promise<Result<LeadScore, AppError>> {
    const parsed = leadScoringSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));
    if (this.useLlmEnhancement && !this.llmProvider) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NOT_CONFIGURED',
          message: 'An LLM provider is required when lead scoring LLM enhancement is enabled',
          statusCode: 503,
        }),
      );
    }

    const heuristic = heuristicLeadScore(parsed.data.features);
    let score: LeadScore = {
      leadId: parsed.data.leadId,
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
              'You are a dealership lead scoring analyst. Return one concise rationale sentence; do not change the supplied score.',
          },
          {
            role: 'user',
            content: JSON.stringify({
              leadId: parsed.data.leadId,
              heuristicScore: heuristic.score,
              grade: heuristic.grade,
              signals: heuristic.signals,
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
      kind: 'lead_score',
      input: { leadId: parsed.data.leadId, features: parsed.data.features },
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
