import type { EventBus } from '@brd-one/events';
import type { AppError, Result } from '@brd-one/shared';

import type {
  AiInferenceKind,
  AiInferenceRecord,
  EmbeddingRequest,
  EmbeddingResponse,
  LlmChatRequest,
  LlmChatResponse,
  SimilaritySearchRequest,
  VectorChunk,
  VectorSearchMatch,
} from './models.js';

export interface LlmProvider {
  completeChat(request: LlmChatRequest): Promise<Result<LlmChatResponse, AppError>>;
}

export interface EmbeddingProvider {
  embed(request: EmbeddingRequest): Promise<Result<EmbeddingResponse, AppError>>;
}

export interface VectorStore {
  upsert(chunks: readonly VectorChunk[]): Promise<Result<{ readonly count: number }, AppError>>;
  similaritySearch(
    request: SimilaritySearchRequest,
  ): Promise<Result<readonly VectorSearchMatch[], AppError>>;
}

export interface AiRepository {
  saveInference(record: AiInferenceRecord): Promise<Result<AiInferenceRecord, AppError>>;
  listInferences?(kind?: AiInferenceKind): Promise<Result<readonly AiInferenceRecord[], AppError>>;
}

export type DomainEventPublisher = Pick<EventBus, 'publish'>;
