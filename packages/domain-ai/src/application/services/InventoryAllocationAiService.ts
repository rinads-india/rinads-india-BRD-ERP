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
  AllocationSuggestion,
} from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher, LlmProvider } from '../../domain/ports.js';
import { type AllocationSuggestionInput, allocationSuggestionSchema } from '../schemas.js';

type AllocationOptions = {
  readonly useLlmEnhancement?: boolean;
};

type RankedCandidate = AllocationSuggestion['rankedCandidates'][number];

const validationError = (details: unknown): AppError =>
  new ValidationError('Inventory allocation input validation failed', details);

const candidateIdentifier = (
  candidate: {
    readonly candidateId?: string | undefined;
    readonly vehicleId?: string | undefined;
    readonly vin?: string | undefined;
  },
  index: number,
): string => candidate.candidateId ?? candidate.vehicleId ?? candidate.vin ?? `candidate-${index + 1}`;

const scoreCandidate = (
  candidate: {
    readonly availabilityDate?: Date | undefined;
    readonly attributes: Record<string, unknown>;
  },
  requirements: Record<string, unknown>,
): RankedCandidate => {
  let score = 50;
  const rationale: string[] = [];

  for (const [key, expected] of Object.entries(requirements)) {
    if (expected === undefined || expected === null) continue;
    if (candidate.attributes[key] === expected) {
      score += 8;
      rationale.push(`${key} matches`);
    } else if (candidate.attributes[key] !== undefined) {
      score -= 4;
      rationale.push(`${key} differs`);
    }
  }

  if (candidate.availabilityDate) {
    const daysUntilAvailable = Math.ceil(
      (candidate.availabilityDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000),
    );
    if (daysUntilAvailable <= 0) {
      score += 20;
      rationale.push('available now');
    } else {
      score -= Math.min(25, daysUntilAvailable * 2);
      rationale.push(`available in ${daysUntilAvailable} days`);
    }
  }

  const stockAgeDays = candidate.attributes.stockAgeDays;
  if (typeof stockAgeDays === 'number' && Number.isFinite(stockAgeDays)) {
    score += Math.min(10, stockAgeDays / 18);
    rationale.push(`${stockAgeDays} stock age days`);
  }

  const marginPaise = candidate.attributes.marginPaise;
  if (typeof marginPaise === 'number' && Number.isFinite(marginPaise)) {
    score += Math.min(8, marginPaise / 100000);
    rationale.push('positive margin signal');
  }

  return {
    candidateId: '',
    score: Math.max(0, Math.min(100, Math.round(score))),
    rationale: rationale.length > 0 ? rationale.join(', ') : 'baseline allocation fit',
  };
};

const publishEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  suggestion: AllocationSuggestion,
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
      eventName: EVENT_NAMES.ALLOCATION_SUGGESTED,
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
        bookingId: suggestion.bookingId,
        selectedCandidateId: suggestion.selectedCandidateId,
        score: suggestion.score,
      },
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish allocation suggestion event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class InventoryAllocationAiService {
  private readonly useLlmEnhancement: boolean;

  constructor(
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
    private readonly llmProvider?: LlmProvider,
    options: AllocationOptions = {},
  ) {
    this.useLlmEnhancement = options.useLlmEnhancement ?? false;
  }

  async suggestAllocation(
    input: AllocationSuggestionInput,
  ): Promise<Result<AllocationSuggestion, AppError>> {
    const parsed = allocationSuggestionSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));
    if (this.useLlmEnhancement && !this.llmProvider) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NOT_CONFIGURED',
          message: 'An LLM provider is required when allocation LLM enhancement is enabled',
          statusCode: 503,
        }),
      );
    }

    const rankedCandidates = parsed.data.candidates
      .map((candidate, index) => ({
        ...scoreCandidate(candidate, parsed.data.requirements),
        candidateId: candidateIdentifier(candidate, index),
      }))
      .sort((left, right) => right.score - left.score);

    const selected = rankedCandidates[0];
    if (!selected) {
      return err(
        new AppError({
          code: 'AI_ALLOCATION_NO_CANDIDATES',
          message: 'No allocation candidates were available after validation',
          statusCode: 400,
        }),
      );
    }

    let suggestion: AllocationSuggestion = {
      bookingId: parsed.data.bookingId,
      selectedCandidateId: selected.candidateId,
      score: selected.score,
      rationale: selected.rationale,
      rankedCandidates,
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
              'You are an automotive inventory allocation analyst. Return one concise rationale sentence for the selected candidate.',
          },
          {
            role: 'user',
            content: JSON.stringify({
              bookingId: parsed.data.bookingId,
              requirements: parsed.data.requirements,
              selected,
              rankedCandidates,
            }),
          },
        ],
      });
      if (!completion.ok) return completion;
      suggestion = {
        ...suggestion,
        rationale: completion.value.text.trim() || suggestion.rationale,
      };
      usage = completion.value.usage;
    }

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'allocation_suggestion',
      input: {
        bookingId: parsed.data.bookingId,
        candidates: parsed.data.candidates,
        requirements: parsed.data.requirements,
      },
      output: suggestion,
      ...(this.useLlmEnhancement ? { model: parsed.data.model } : { provider: 'heuristic' as const }),
      ...(usage ? { usage } : {}),
      status: 'succeeded',
      createdAt: new Date(),
    };

    const saved = await this.repository?.saveInference(inference);
    if (saved && !saved.ok) return saved;

    const published = await publishEvent(this.publisher, this.context, inference, suggestion);
    if (!published.ok) return published;

    return ok(suggestion);
  }
}
