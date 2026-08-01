import { AppError, createUuid, err, ok, ValidationError, type Result } from '@brd-one/shared';

import type { Citation, DocumentSearchResult, IndexedDocumentChunk } from '../../domain/models.js';
import type { EmbeddingProvider, VectorStore } from '../../domain/ports.js';
import {
  type DocumentSearchInput,
  documentSearchSchema,
  type IndexDocumentsInput,
  indexDocumentsSchema,
} from '../schemas.js';

const validationError = (details: unknown): AppError =>
  new ValidationError('AI embedding input validation failed', details);

const splitText = (text: string, chunkSize: number, chunkOverlap: number): readonly string[] => {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();
    if (chunk.length > 0) chunks.push(chunk);

    const nextStart = end - chunkOverlap;
    start = nextStart > start ? nextStart : end;
  }

  return chunks;
};

const citationFromMatch = (match: {
  readonly chunk: {
    readonly id: string;
    readonly documentId: string;
    readonly text: string;
    readonly score?: number;
    readonly source?: string;
    readonly metadata: Record<string, unknown>;
  };
  readonly score: number;
}): Citation => ({
  id: match.chunk.id,
  documentId: match.chunk.documentId,
  text: match.chunk.text,
  score: match.score,
  ...(match.chunk.source ? { source: match.chunk.source } : {}),
  metadata: match.chunk.metadata,
});

export class EmbeddingService {
  constructor(
    private readonly embeddingProvider: EmbeddingProvider,
    private readonly vectorStore: VectorStore,
  ) {}

  async indexDocuments(
    input: IndexDocumentsInput,
  ): Promise<Result<{ readonly chunks: readonly IndexedDocumentChunk[] }, AppError>> {
    const parsed = indexDocumentsSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));

    const chunks = parsed.data.documents.flatMap((document) => {
      const documentId = document.documentId ?? createUuid();
      return splitText(document.text, parsed.data.chunkSize, parsed.data.chunkOverlap).map(
        (text, index) => ({
          id: `${documentId}:${index + 1}`,
          collection: parsed.data.collection,
          documentId,
          text,
          metadata: { ...document.metadata, chunkIndex: index + 1 },
          ...(document.source ? { source: document.source } : {}),
        }),
      );
    });

    const embedding = await this.embeddingProvider.embed({
      model: parsed.data.model,
      texts: chunks.map((chunk) => chunk.text),
    });
    if (!embedding.ok) return embedding;

    const vectorChunks = chunks.map((chunk, index) => ({
      ...chunk,
      vector: embedding.value.vectors[index] ?? [],
    }));

    const upserted = await this.vectorStore.upsert(vectorChunks);
    if (!upserted.ok) return upserted;

    return ok({
      chunks: chunks.map((chunk) => ({
        id: chunk.id,
        documentId: chunk.documentId,
        collection: chunk.collection,
        text: chunk.text,
        ...(chunk.source ? { source: chunk.source } : {}),
        metadata: chunk.metadata,
      })),
    });
  }

  async search(input: DocumentSearchInput): Promise<Result<DocumentSearchResult, AppError>> {
    const parsed = documentSearchSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));

    const embedding = await this.embeddingProvider.embed({
      model: parsed.data.model,
      texts: [parsed.data.query],
    });
    if (!embedding.ok) return embedding;

    const queryVector = embedding.value.vectors[0];
    if (!queryVector) {
      return err(
        new AppError({
          code: 'AI_EMBEDDING_EMPTY_VECTOR',
          message: 'Embedding provider did not return a query vector',
          statusCode: 502,
        }),
      );
    }

    const searchRequest = parsed.data.filter
      ? {
          collection: parsed.data.collection,
          vector: queryVector,
          topK: parsed.data.topK,
          filter: parsed.data.filter,
        }
      : {
          collection: parsed.data.collection,
          vector: queryVector,
          topK: parsed.data.topK,
        };
    const matches = await this.vectorStore.similaritySearch(searchRequest);
    if (!matches.ok) return matches;

    const value = {
      matches: matches.value.map(citationFromMatch),
      ...(embedding.value.usage ? { usage: embedding.value.usage } : {}),
    };
    return ok(value);
  }
}
