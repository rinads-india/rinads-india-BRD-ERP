import type { BranchId, TenantId, UserId, Uuid } from '@brd-one/shared';

export type AiProviderName = 'openai' | 'anthropic' | 'gemini';

export type AiServiceContext = {
  readonly tenantId?: TenantId;
  readonly branchId?: BranchId;
  readonly actorId?: UserId;
  readonly correlationId?: Uuid;
};

export type ChatRole = 'system' | 'user' | 'assistant';

export type ChatMessage = {
  readonly role: ChatRole;
  readonly content: string;
};

export type AiUsage = {
  readonly promptTokens?: number;
  readonly completionTokens?: number;
  readonly totalTokens?: number;
};

export type LlmChatRequest = {
  readonly model: string;
  readonly messages: readonly ChatMessage[];
  readonly temperature?: number;
};

export type LlmChatResponse = {
  readonly text: string;
  readonly usage?: AiUsage;
};

export type EmbeddingRequest = {
  readonly model: string;
  readonly texts: readonly string[];
};

export type EmbeddingResponse = {
  readonly vectors: number[][];
  readonly usage?: AiUsage;
};

export type VectorMetadata = Record<string, unknown>;

export type VectorChunk = {
  readonly id: string;
  readonly collection: string;
  readonly documentId: string;
  readonly text: string;
  readonly vector: readonly number[];
  readonly metadata: VectorMetadata;
  readonly source?: string;
};

export type SimilaritySearchRequest = {
  readonly collection: string;
  readonly vector: readonly number[];
  readonly topK: number;
  readonly filter?: VectorMetadata;
};

export type VectorSearchMatch = {
  readonly chunk: VectorChunk;
  readonly score: number;
};

export type AiInferenceKind =
  | 'rag_answer'
  | 'lead_score'
  | 'allocation_suggestion'
  | 'churn_score'
  | 'forecast'
  | 'anomaly_detection'
  | 'recommendation'
  | 'executive_insight';

export type AiInferenceStatus = 'succeeded' | 'failed';

export type AiInferenceRecord = {
  readonly id: Uuid;
  readonly kind: AiInferenceKind;
  readonly input: Record<string, unknown>;
  readonly output: Record<string, unknown>;
  readonly provider?: AiProviderName | 'heuristic' | 'statistical';
  readonly model?: string;
  readonly usage?: AiUsage;
  readonly status: AiInferenceStatus;
  readonly createdAt: Date;
};

export type Citation = {
  readonly id: string;
  readonly documentId: string;
  readonly text: string;
  readonly score: number;
  readonly source?: string;
  readonly metadata: VectorMetadata;
};

export type RagAnswer = {
  readonly answer: string;
  readonly citations: readonly Citation[];
  readonly usage?: AiUsage;
};

export type IndexedDocumentChunk = {
  readonly id: string;
  readonly documentId: string;
  readonly collection: string;
  readonly text: string;
  readonly source?: string;
  readonly metadata: VectorMetadata;
};

export type DocumentSearchResult = {
  readonly matches: readonly Citation[];
  readonly usage?: AiUsage;
};

export type LeadScore = {
  readonly leadId: string;
  readonly score: number;
  readonly grade: 'hot' | 'warm' | 'cold';
  readonly rationale: string;
  readonly signals: readonly string[];
};

export type AllocationSuggestion = {
  readonly bookingId: string;
  readonly selectedCandidateId: string;
  readonly score: number;
  readonly rationale: string;
  readonly rankedCandidates: readonly {
    readonly candidateId: string;
    readonly score: number;
    readonly rationale: string;
  }[];
};

export type ChurnScore = {
  readonly customerId: string;
  readonly score: number;
  readonly riskBand: 'low' | 'medium' | 'high';
  readonly rationale: string;
  readonly drivers: readonly string[];
};

export type ForecastPoint = {
  readonly timestamp: Date;
  readonly value: number;
};

export type ForecastResult = {
  readonly metric: string;
  readonly forecast: readonly ForecastPoint[];
  readonly slope: number;
  readonly intercept: number;
};

export type AnomalyResult = {
  readonly timestamp: Date;
  readonly value: number;
  readonly zScore: number;
  readonly direction: 'high' | 'low';
};

export type AnomalyDetectionResult = {
  readonly anomalies: readonly AnomalyResult[];
  readonly mean: number;
  readonly standardDeviation: number;
};

export type RecommendationResult = {
  readonly customerId: string;
  readonly action: string;
  readonly priority: 'low' | 'medium' | 'high';
  readonly rationale: string;
};

export type ExecutiveInsight = {
  readonly summary: string;
  readonly risks: readonly string[];
  readonly opportunities: readonly string[];
  readonly usage?: AiUsage;
};
