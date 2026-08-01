import { AppError, err, ok, type Result } from '@brd-one/shared';

import type { SimilaritySearchRequest, VectorChunk, VectorSearchMatch } from '../domain/models.js';
import type { VectorStore } from '../domain/ports.js';

const dot = (left: readonly number[], right: readonly number[]): number => {
  const length = Math.min(left.length, right.length);
  let value = 0;
  for (let index = 0; index < length; index += 1) {
    value += (left[index] ?? 0) * (right[index] ?? 0);
  }
  return value;
};

const magnitude = (vector: readonly number[]): number =>
  Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));

const cosineSimilarity = (left: readonly number[], right: readonly number[]): number => {
  const denominator = magnitude(left) * magnitude(right);
  if (denominator === 0) return 0;
  return dot(left, right) / denominator;
};

const matchesFilter = (
  chunk: VectorChunk,
  filter: SimilaritySearchRequest['filter'],
): boolean => {
  if (!filter) return true;

  return Object.entries(filter).every(([key, expected]) => chunk.metadata[key] === expected);
};

export class InMemoryVectorStore implements VectorStore {
  private readonly chunksByCollection = new Map<string, Map<string, VectorChunk>>();

  async upsert(chunks: readonly VectorChunk[]): Promise<Result<{ readonly count: number }, AppError>> {
    try {
      for (const chunk of chunks) {
        const collection = this.chunksByCollection.get(chunk.collection) ?? new Map<string, VectorChunk>();
        collection.set(chunk.id, chunk);
        this.chunksByCollection.set(chunk.collection, collection);
      }

      return ok({ count: chunks.length });
    } catch (cause) {
      return err(
        new AppError({
          code: 'VECTOR_STORE_UPSERT_FAILED',
          message: 'Failed to upsert vector chunks',
          statusCode: 500,
          cause,
        }),
      );
    }
  }

  async similaritySearch(
    request: SimilaritySearchRequest,
  ): Promise<Result<readonly VectorSearchMatch[], AppError>> {
    try {
      const collection = this.chunksByCollection.get(request.collection);
      if (!collection) return ok([]);

      const matches = [...collection.values()]
        .filter((chunk) => matchesFilter(chunk, request.filter))
        .map((chunk) => ({
          chunk,
          score: cosineSimilarity(request.vector, chunk.vector),
        }))
        .sort((left, right) => right.score - left.score)
        .slice(0, request.topK);

      return ok(matches);
    } catch (cause) {
      return err(
        new AppError({
          code: 'VECTOR_STORE_SEARCH_FAILED',
          message: 'Failed to search vector chunks',
          statusCode: 500,
          cause,
        }),
      );
    }
  }
}
