import { describe, expect, it } from 'vitest';

import { ok, type AppError, type Result } from '@brd-one/shared';
import { InMemoryVectorStore } from '../../packages/domain-ai/src/adapters/in-memory-vector-store.js';
import { EmbeddingService } from '../../packages/domain-ai/src/application/services/EmbeddingService.js';
import { RagService } from '../../packages/domain-ai/src/application/services/RagService.js';
import type {
  EmbeddingRequest,
  EmbeddingResponse,
  LlmChatRequest,
  LlmChatResponse,
} from '../../packages/domain-ai/src/domain/models.js';
import type { EmbeddingProvider, LlmProvider } from '../../packages/domain-ai/src/domain/ports.js';

class StubEmbeddingProvider implements EmbeddingProvider {
  async embed(request: EmbeddingRequest): Promise<Result<EmbeddingResponse, AppError>> {
    return ok({
      vectors: request.texts.map((text) =>
        text.toLowerCase().includes('warranty') ? [1, 0, 0] : [0, 1, 0],
      ),
    });
  }
}

class StubLlmProvider implements LlmProvider {
  readonly prompts: string[] = [];

  async completeChat(request: LlmChatRequest): Promise<Result<LlmChatResponse, AppError>> {
    this.prompts.push(request.messages.map((message) => message.content).join('\n'));
    return ok({ text: 'Warranty repairs require claim submission with cited evidence [1].' });
  }
}

describe('RagService', () => {
  it('retrieves matching chunks and returns citations with the answer', async () => {
    const vectorStore = new InMemoryVectorStore();
    const embeddingService = new EmbeddingService(new StubEmbeddingProvider(), vectorStore);
    const llmProvider = new StubLlmProvider();
    const ragService = new RagService(embeddingService, llmProvider);

    const indexed = await embeddingService.indexDocuments({
      collection: 'workshop',
      documents: [
        {
          documentId: 'warranty-policy',
          source: 'warranty.md',
          text: 'Warranty repair claims require diagnostic evidence and approval before invoicing.',
          metadata: { topic: 'warranty' },
        },
        {
          documentId: 'service-policy',
          source: 'service.md',
          text: 'Regular paid service appointments should include odometer capture.',
          metadata: { topic: 'service' },
        },
      ],
    });

    expect(indexed.ok).toBe(true);

    const result = await ragService.ask({
      question: 'How should warranty repairs be handled?',
      collection: 'workshop',
      topK: 1,
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.value.answer).toContain('[1]');
    expect(result.value.citations).toHaveLength(1);
    expect(result.value.citations[0]).toMatchObject({
      documentId: 'warranty-policy',
      source: 'warranty.md',
      metadata: expect.objectContaining({ topic: 'warranty' }),
    });
    expect(llmProvider.prompts[0]).toContain('[1] source=warranty.md');
  });
});
