import {
  allocationSuggestions,
  anomalies,
  churnRisks,
  forecastPoints,
  leadScores,
  ragSamples,
  recommendations,
  usageCostDaily,
  type AiAllocationSuggestion,
  type AiAnomalyEvent,
  type AiChurnRisk,
  type AiForecastPoint,
  type AiLeadScore,
  type AiRagSample,
  type AiRecommendation,
  type AiUsageCostDaily,
} from '@/lib/fixtures/ai';

export type AiRagRequest = {
  question: string;
  collection?: string;
};

export type AiRagResponse = Pick<AiRagSample, 'answer' | 'citations' | 'collection' | 'confidence'> & {
  question: string;
  source: 'domain-ai' | 'fixtures';
};

export type AiPlatformService = {
  readonly source: 'domain-ai' | 'fixtures';
  answerQuestion(request: AiRagRequest): Promise<AiRagResponse>;
  listLeadScores(): Promise<readonly AiLeadScore[]>;
  listAllocations(): Promise<readonly AiAllocationSuggestion[]>;
  listChurnRisks(): Promise<readonly AiChurnRisk[]>;
  listForecasts(): Promise<readonly AiForecastPoint[]>;
  listAnomalies(): Promise<readonly AiAnomalyEvent[]>;
  listRecommendations(): Promise<readonly AiRecommendation[]>;
  listUsageCosts(): Promise<readonly AiUsageCostDaily[]>;
};

type DomainDelegate = Record<string, unknown>;
type Constructor = new (...args: unknown[]) => unknown;

let cachedPlatform: Promise<AiPlatformService> | undefined;

export function getAiPlatform(): Promise<AiPlatformService> {
  cachedPlatform ??= buildAiPlatform();
  return cachedPlatform;
}

async function buildAiPlatform(): Promise<AiPlatformService> {
  const domainPlatform = await tryBuildDomainPlatform();

  if (domainPlatform) {
    return new DomainAiPlatform(domainPlatform);
  }

  return new FixtureAiPlatform();
}

async function tryBuildDomainPlatform(): Promise<DomainDelegate | null> {
  if (!hasProviderKey()) {
    return null;
  }

  try {
    const domainAi = asRecord(await dynamicImport('@brd-one/domain-ai'));
    const AiPlatform = readConstructor(domainAi, 'AiPlatform');
    const InMemoryVectorStore = readConstructor(domainAi, 'InMemoryVectorStore');
    const ProviderRouter = readConstructor(domainAi, 'ProviderRouter') ?? readConstructor(domainAi, 'AiProviderRouter');

    if (!AiPlatform || !InMemoryVectorStore) {
      return null;
    }

    const vectorStore = new InMemoryVectorStore();
    const providerRouter = ProviderRouter
      ? new ProviderRouter({
          openAiApiKey: process.env.OPENAI_API_KEY,
          anthropicApiKey: process.env.ANTHROPIC_API_KEY,
          geminiApiKey: process.env.GEMINI_API_KEY,
        })
      : undefined;
    const routerRecord = asRecord(providerRouter);

    const platform = new AiPlatform({
      vectorStore,
      openAiApiKey: process.env.OPENAI_API_KEY,
      anthropicApiKey: process.env.ANTHROPIC_API_KEY,
      geminiApiKey: process.env.GEMINI_API_KEY,
      provider: normalizeProviderName(process.env.AI_PROVIDER),
      ...(routerRecord.llmProvider ? { llmProvider: routerRecord.llmProvider } : {}),
      ...(routerRecord.embeddingProvider ? { embeddingProvider: routerRecord.embeddingProvider } : {}),
      useLlmEnhancement: false,
    });

    const platformRecord = asRecord(platform);
    await seedDomainRag(platformRecord);

    return platformRecord;
  } catch {
    return null;
  }
}

const dynamicImport = new Function('specifier', 'return import(specifier)') as (
  specifier: string,
) => Promise<unknown>;

function hasProviderKey() {
  return Boolean(
    process.env.OPENAI_API_KEY ||
      process.env.ANTHROPIC_API_KEY ||
      process.env.AZURE_OPENAI_API_KEY ||
      process.env.GEMINI_API_KEY ||
      process.env.AI_PROVIDER_API_KEY,
  );
}

function asRecord(value: unknown): DomainDelegate {
  return value && typeof value === 'object' ? (value as DomainDelegate) : {};
}

function readConstructor(record: DomainDelegate, key: string): Constructor | undefined {
  const value = record[key];

  return typeof value === 'function' ? (value as Constructor) : undefined;
}

function readMethod(record: DomainDelegate, keys: readonly string[]) {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === 'function') {
      return value as (...args: unknown[]) => Promise<unknown> | unknown;
    }
  }

  return undefined;
}

function normalizeProviderName(value: string | undefined) {
  const normalized = value?.toLowerCase();

  return normalized === 'openai' || normalized === 'anthropic' || normalized === 'gemini'
    ? normalized
    : undefined;
}

async function seedDomainRag(platform: DomainDelegate) {
  const embedding = asRecord(platform.embedding);
  const indexDocuments = readMethod(embedding, ['indexDocuments']);

  if (!indexDocuments) {
    return;
  }

  for (const sample of ragSamples) {
    await indexDocuments.call(embedding, {
      collection: sample.collection,
      chunkSize: 1200,
      chunkOverlap: 80,
      documents: sample.citations.map((citation, index) => ({
        documentId: `${sample.id}-${index + 1}`,
        text: `${sample.question}\n\n${sample.answer}\n\n${citation.excerpt}`,
        source: citation.source,
        metadata: {
          title: citation.title,
          url: citation.url,
          sampleId: sample.id,
        },
      })),
    });
  }
}

class FixtureAiPlatform implements AiPlatformService {
  readonly source: 'domain-ai' | 'fixtures' = 'fixtures';

  async answerQuestion({ question, collection }: AiRagRequest): Promise<AiRagResponse> {
    const sample = findRagSample(question, collection);

    return {
      question,
      collection: sample.collection,
      answer: sample.answer,
      confidence: sample.confidence,
      citations: sample.citations,
      source: this.source,
    };
  }

  async listLeadScores(): Promise<readonly AiLeadScore[]> {
    return leadScores;
  }

  async listAllocations(): Promise<readonly AiAllocationSuggestion[]> {
    return allocationSuggestions;
  }

  async listChurnRisks(): Promise<readonly AiChurnRisk[]> {
    return churnRisks;
  }

  async listForecasts(): Promise<readonly AiForecastPoint[]> {
    return forecastPoints;
  }

  async listAnomalies(): Promise<readonly AiAnomalyEvent[]> {
    return anomalies;
  }

  async listRecommendations(): Promise<readonly AiRecommendation[]> {
    return recommendations;
  }

  async listUsageCosts(): Promise<readonly AiUsageCostDaily[]> {
    return usageCostDaily;
  }
}

class DomainAiPlatform extends FixtureAiPlatform {
  readonly source = 'domain-ai' as const;

  constructor(private readonly delegate: DomainDelegate) {
    super();
  }

  override async answerQuestion(request: AiRagRequest): Promise<AiRagResponse> {
    const method = readMethod(this.delegate, ['answerQuestion', 'askRag', 'queryRag']);

    if (method) {
      const result = asRecord(await method.call(this.delegate, request));
      return this.toRagResponse(result, request);
    }

    const ragService = asRecord(this.delegate.rag);
    const ask = readMethod(ragService, ['ask']);

    if (ask) {
      const result = asRecord(
        await ask.call(ragService, {
          question: request.question,
          collection: request.collection ?? ragSamples[0].collection,
          topK: 4,
        }),
      );
      return this.toRagResponse(result, request);
    }

    return super.answerQuestion(request);
  }

  override async listLeadScores() {
    return this.invokeList<AiLeadScore>(['listLeadScores', 'getLeadScores'], leadScores);
  }

  override async listAllocations() {
    return this.invokeList<AiAllocationSuggestion>(
      ['listAllocations', 'listAllocationSuggestions', 'getAllocationSuggestions'],
      allocationSuggestions,
    );
  }

  override async listChurnRisks() {
    return this.invokeList<AiChurnRisk>(['listChurnRisks', 'getChurnRisks'], churnRisks);
  }

  override async listForecasts() {
    return this.invokeList<AiForecastPoint>(['listForecasts', 'getForecastPoints'], forecastPoints);
  }

  override async listAnomalies() {
    return this.invokeList<AiAnomalyEvent>(['listAnomalies', 'getAnomalies'], anomalies);
  }

  override async listRecommendations() {
    return this.invokeList<AiRecommendation>(['listRecommendations', 'getRecommendations'], recommendations);
  }

  override async listUsageCosts() {
    return this.invokeList<AiUsageCostDaily>(['listUsageCosts', 'getUsageCostDaily'], usageCostDaily);
  }

  private async invokeList<T>(methodNames: readonly string[], fallback: readonly T[]): Promise<readonly T[]> {
    const method = readMethod(this.delegate, methodNames);

    if (!method) {
      return fallback;
    }

    const result = await method.call(this.delegate);

    return Array.isArray(result) ? (result as T[]) : fallback;
  }

  private async toRagResponse(result: DomainDelegate, request: AiRagRequest): Promise<AiRagResponse> {
    const fallback = await super.answerQuestion(request);

    if (result.ok === false) {
      return fallback;
    }

    const value = asRecord(result.value ?? result);
    const rawCitations = Array.isArray(value.citations) ? value.citations : [];
    const citations = rawCitations.map((citation, index) => {
      const citationRecord = asRecord(citation);
      const metadata = asRecord(citationRecord.metadata);

      return {
        title: String(metadata.title ?? citationRecord.documentId ?? `Citation ${index + 1}`),
        source: String(citationRecord.source ?? metadata.source ?? 'domain-ai RAG'),
        excerpt: String(citationRecord.text ?? citationRecord.excerpt ?? ''),
        url: String(metadata.url ?? '#'),
      };
    });

    return {
      question: String(value.question ?? request.question),
      collection: String(value.collection ?? request.collection ?? fallback.collection),
      answer: String(value.answer ?? fallback.answer),
      confidence: typeof value.confidence === 'number' ? value.confidence : fallback.confidence,
      citations: citations.length > 0 ? citations : fallback.citations,
      source: this.source,
    };
  }
}

function findRagSample(question: string, collection?: string) {
  const normalized = question.toLowerCase();
  const scoped = collection ? ragSamples.filter((sample) => sample.collection === collection) : ragSamples;
  const exact = scoped.find((sample) => sample.question.toLowerCase() === normalized);

  if (exact) {
    return exact;
  }

  const keywordMatch = scoped.find((sample) =>
    sample.question
      .toLowerCase()
      .split(/\W+/)
      .filter(Boolean)
      .some((keyword) => keyword.length > 4 && normalized.includes(keyword)),
  );

  return keywordMatch ?? scoped[0] ?? ragSamples[0];
}
