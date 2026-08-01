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

import type { AiInferenceRecord, AiServiceContext, RagAnswer } from '../../domain/models.js';
import type { AiRepository, DomainEventPublisher, LlmProvider } from '../../domain/ports.js';
import { type RagAskInput, ragAskSchema } from '../schemas.js';
import type { EmbeddingService } from './EmbeddingService.js';

const validationError = (details: unknown): AppError =>
  new ValidationError('AI RAG input validation failed', details);

const publishAiEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: AiServiceContext | undefined,
  inference: AiInferenceRecord,
  payload: Record<string, unknown>,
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
      eventName: EVENT_NAMES.AI_RAG_ANSWERED,
      aggregateType: 'AiInference',
      aggregateId: inference.id as Uuid as AggregateId,
      tenantId: context.tenantId,
      branchId: context.branchId ?? null,
      occurredAt: new Date(),
      actorId: context.actorId ?? null,
      correlationId: context.correlationId ?? createUuid(),
      causationId: null,
      payload,
      schemaVersion: 1,
    });
    return ok(undefined);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_EVENT_PUBLISH_FAILED',
        message: 'Failed to publish AI RAG event',
        statusCode: 500,
        cause,
      }),
    );
  }
};

export class RagService {
  constructor(
    private readonly embeddingService: EmbeddingService,
    private readonly llmProvider: LlmProvider,
    private readonly repository?: AiRepository,
    private readonly publisher?: DomainEventPublisher,
    private readonly context?: AiServiceContext,
  ) {}

  async ask(input: RagAskInput): Promise<Result<RagAnswer, AppError>> {
    const parsed = ragAskSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));

    const search = await this.embeddingService.search({
      collection: parsed.data.collection,
      query: parsed.data.question,
      topK: parsed.data.topK,
      model: parsed.data.embeddingModel,
    });
    if (!search.ok) return search;

    const contextBlocks = search.value.matches
      .map(
        (citation, index) =>
          `[${index + 1}] source=${citation.source ?? citation.documentId} score=${citation.score.toFixed(
            4,
          )}\n${citation.text}`,
      )
      .join('\n\n');

    const completion = await this.llmProvider.completeChat({
      model: parsed.data.model,
      temperature: 0.2,
      messages: [
        {
          role: 'system',
          content:
            'Answer using only the provided context. Include bracketed citation numbers for factual claims. If the context is insufficient, say so clearly.',
        },
        {
          role: 'user',
          content: `Question:\n${parsed.data.question}\n\nContext:\n${contextBlocks || 'No matching context was found.'}`,
        },
      ],
    });
    if (!completion.ok) return completion;

    const answer: RagAnswer = {
      answer: completion.value.text,
      citations: search.value.matches,
      ...(completion.value.usage ? { usage: completion.value.usage } : {}),
    };

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'rag_answer',
      input: {
        question: parsed.data.question,
        collection: parsed.data.collection,
        topK: parsed.data.topK,
      },
      output: {
        answer: answer.answer,
        citations: answer.citations.map((citation) => ({
          id: citation.id,
          documentId: citation.documentId,
          source: citation.source ?? null,
          score: citation.score,
        })),
      },
      model: parsed.data.model,
      ...(completion.value.usage ? { usage: completion.value.usage } : {}),
      status: 'succeeded',
      createdAt: new Date(),
    };

    const saved = await this.repository?.saveInference(inference);
    if (saved && !saved.ok) return saved;

    const published = await publishAiEvent(this.publisher, this.context, inference, {
      inferenceId: inference.id,
      question: parsed.data.question,
      collection: parsed.data.collection,
      citationCount: answer.citations.length,
    });
    if (!published.ok) return published;

    return ok(answer);
  }
}
