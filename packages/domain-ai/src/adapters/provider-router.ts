import type { AiProviderName } from '../domain/models.js';
import type { EmbeddingProvider, LlmProvider } from '../domain/ports.js';
import { AnthropicProvider } from './anthropic.provider.js';
import { GeminiProvider } from './gemini.provider.js';
import { OpenAiProvider } from './openai.provider.js';

export type ProviderRouterOptions = {
  readonly provider?: AiProviderName;
  readonly embeddingProvider?: Exclude<AiProviderName, 'anthropic'>;
  readonly openAiApiKey?: string;
  readonly anthropicApiKey?: string;
  readonly geminiApiKey?: string;
  readonly fetchFn?: typeof fetch;
};

export const PROVIDER_ROUTER_FALLBACKS = {
  defaultProvider: 'openai',
  unsupportedProvider: 'openai',
  anthropicEmbeddings: 'openai',
} as const;

const parseProviderName = (value: string | undefined): AiProviderName | undefined => {
  if (value === 'openai' || value === 'anthropic' || value === 'gemini') return value;
  return undefined;
};

const providerOptions = (apiKey: string | undefined, fetchFn: typeof fetch | undefined) => ({
  ...(apiKey === undefined ? {} : { apiKey }),
  ...(fetchFn === undefined ? {} : { fetchFn }),
});

export const resolveAiProviderName = (explicitProvider?: AiProviderName): AiProviderName =>
  explicitProvider ??
  parseProviderName(process.env.AI_PROVIDER?.toLowerCase()) ??
  PROVIDER_ROUTER_FALLBACKS.defaultProvider;

export const createLlmProvider = (options: ProviderRouterOptions = {}): LlmProvider => {
  const provider = resolveAiProviderName(options.provider);

  if (provider === 'anthropic') {
    return new AnthropicProvider(providerOptions(options.anthropicApiKey, options.fetchFn));
  }

  if (provider === 'gemini') {
    return new GeminiProvider(providerOptions(options.geminiApiKey, options.fetchFn));
  }

  return new OpenAiProvider(providerOptions(options.openAiApiKey, options.fetchFn));
};

export const createEmbeddingProvider = (options: ProviderRouterOptions = {}): EmbeddingProvider => {
  const provider =
    options.embeddingProvider ??
    (resolveAiProviderName(options.provider) === 'gemini' ? 'gemini' : PROVIDER_ROUTER_FALLBACKS.anthropicEmbeddings);

  if (provider === 'gemini') {
    return new GeminiProvider(providerOptions(options.geminiApiKey, options.fetchFn));
  }

  return new OpenAiProvider(providerOptions(options.openAiApiKey, options.fetchFn));
};

export class ProviderRouter {
  readonly llmProvider: LlmProvider;
  readonly embeddingProvider: EmbeddingProvider;

  constructor(options: ProviderRouterOptions = {}) {
    this.llmProvider = createLlmProvider(options);
    this.embeddingProvider = createEmbeddingProvider(options);
  }
}
