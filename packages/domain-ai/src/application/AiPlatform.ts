import { AppError, err, ok, type Result } from '@brd-one/shared';

import { InMemoryVectorStore } from '../adapters/in-memory-vector-store.js';
import {
  createEmbeddingProvider,
  createLlmProvider,
  type ProviderRouterOptions,
} from '../adapters/provider-router.js';
import type { AiInferenceKind, AiInferenceRecord, AiServiceContext } from '../domain/models.js';
import type {
  AiRepository,
  DomainEventPublisher,
  EmbeddingProvider,
  LlmProvider,
  VectorStore,
} from '../domain/ports.js';
import { AnomalyDetectionService } from './services/AnomalyDetectionService.js';
import { ChurnScoringService } from './services/ChurnScoringService.js';
import { EmbeddingService } from './services/EmbeddingService.js';
import { ExecutiveInsightService } from './services/ExecutiveInsightService.js';
import { ForecastService } from './services/ForecastService.js';
import { InventoryAllocationAiService } from './services/InventoryAllocationAiService.js';
import { LeadScoringService } from './services/LeadScoringService.js';
import { RagService } from './services/RagService.js';
import { RecommendationService } from './services/RecommendationService.js';

export type AiPlatformOptions = ProviderRouterOptions & {
  readonly llmProvider?: LlmProvider;
  readonly embeddingProvider?: EmbeddingProvider;
  readonly vectorStore?: VectorStore;
  readonly repository?: AiRepository;
  readonly publisher?: DomainEventPublisher;
  readonly context?: AiServiceContext;
  readonly useLlmEnhancement?: boolean;
};

export class InMemoryAiRepository implements AiRepository {
  private readonly records: AiInferenceRecord[] = [];

  async saveInference(record: AiInferenceRecord): Promise<Result<AiInferenceRecord, AppError>> {
    try {
      this.records.push(record);
      return ok(record);
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_REPOSITORY_SAVE_FAILED',
          message: 'Failed to save AI inference record',
          statusCode: 500,
          cause,
        }),
      );
    }
  }

  async listInferences(
    kind?: AiInferenceKind,
  ): Promise<Result<readonly AiInferenceRecord[], AppError>> {
    try {
      return ok(kind ? this.records.filter((record) => record.kind === kind) : [...this.records]);
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_REPOSITORY_LIST_FAILED',
          message: 'Failed to list AI inference records',
          statusCode: 500,
          cause,
        }),
      );
    }
  }
}

export class AiPlatform {
  readonly embedding: EmbeddingService;
  readonly rag: RagService;
  readonly leadScoring: LeadScoringService;
  readonly inventoryAllocation: InventoryAllocationAiService;
  readonly churnScoring: ChurnScoringService;
  readonly forecast: ForecastService;
  readonly anomalyDetection: AnomalyDetectionService;
  readonly recommendation: RecommendationService;
  readonly executiveInsight: ExecutiveInsightService;
  readonly repository: AiRepository;
  readonly vectorStore: VectorStore;
  readonly llmProvider: LlmProvider;
  readonly embeddingProvider: EmbeddingProvider;

  constructor(options: AiPlatformOptions = {}) {
    this.llmProvider = options.llmProvider ?? createLlmProvider(options);
    this.embeddingProvider = options.embeddingProvider ?? createEmbeddingProvider(options);
    this.vectorStore = options.vectorStore ?? new InMemoryVectorStore();
    this.repository = options.repository ?? new InMemoryAiRepository();
    const enhancementOptions =
      options.useLlmEnhancement === undefined
        ? {}
        : { useLlmEnhancement: options.useLlmEnhancement };

    this.embedding = new EmbeddingService(this.embeddingProvider, this.vectorStore);
    this.rag = new RagService(
      this.embedding,
      this.llmProvider,
      this.repository,
      options.publisher,
      options.context,
    );
    this.leadScoring = new LeadScoringService(
      this.repository,
      options.publisher,
      options.context,
      this.llmProvider,
      enhancementOptions,
    );
    this.inventoryAllocation = new InventoryAllocationAiService(
      this.repository,
      options.publisher,
      options.context,
      this.llmProvider,
      enhancementOptions,
    );
    this.churnScoring = new ChurnScoringService(
      this.repository,
      options.publisher,
      options.context,
      this.llmProvider,
      enhancementOptions,
    );
    this.forecast = new ForecastService(this.repository, options.publisher, options.context);
    this.anomalyDetection = new AnomalyDetectionService(
      this.repository,
      options.publisher,
      options.context,
    );
    this.recommendation = new RecommendationService(
      this.repository,
      options.publisher,
      options.context,
      this.llmProvider,
      enhancementOptions,
    );
    this.executiveInsight = new ExecutiveInsightService(this.llmProvider, this.repository);
  }
}

export const createAiPlatform = (options: AiPlatformOptions = {}): AiPlatform =>
  new AiPlatform(options);
