import { AppError, err, ok, type Result } from '@brd-one/shared';

import type { AiUsage, EmbeddingResponse, LlmChatResponse } from '../domain/models.js';
import type { EmbeddingProvider, LlmProvider } from '../domain/ports.js';

type ProviderOptions = {
  readonly apiKey?: string;
  readonly baseUrl?: string;
  readonly fetchFn?: typeof fetch;
};

type OpenAiUsage = {
  readonly prompt_tokens?: number;
  readonly completion_tokens?: number;
  readonly total_tokens?: number;
};

type OpenAiChatResponse = {
  readonly choices?: readonly {
    readonly message?: {
      readonly content?: string;
    };
  }[];
  readonly usage?: OpenAiUsage;
};

type OpenAiEmbeddingResponse = {
  readonly data?: readonly {
    readonly index?: number;
    readonly embedding?: number[];
  }[];
  readonly usage?: OpenAiUsage;
};

const OPENAI_BASE_URL = 'https://api.openai.com/v1';

const toUsage = (usage: OpenAiUsage | undefined): AiUsage | undefined => {
  if (!usage) return undefined;

  const mapped: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  } = {};
  if (typeof usage.prompt_tokens === 'number') mapped.promptTokens = usage.prompt_tokens;
  if (typeof usage.completion_tokens === 'number') mapped.completionTokens = usage.completion_tokens;
  if (typeof usage.total_tokens === 'number') mapped.totalTokens = usage.total_tokens;

  return Object.keys(mapped).length > 0 ? mapped : undefined;
};

const parseJson = (text: string): Result<unknown, AppError> => {
  try {
    return ok(JSON.parse(text) as unknown);
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_PROVIDER_INVALID_JSON',
        message: 'AI provider returned invalid JSON',
        statusCode: 502,
        cause,
      }),
    );
  }
};

export class OpenAiProvider implements LlmProvider, EmbeddingProvider {
  private readonly apiKey: string | undefined;
  private readonly baseUrl: string;
  private readonly fetchFn: typeof fetch;

  constructor(options: ProviderOptions = {}) {
    this.apiKey = options.apiKey ?? process.env.OPENAI_API_KEY;
    this.baseUrl = options.baseUrl ?? OPENAI_BASE_URL;
    this.fetchFn = options.fetchFn ?? fetch;
  }

  async completeChat(request: {
    readonly model: string;
    readonly messages: readonly { readonly role: 'system' | 'user' | 'assistant'; readonly content: string }[];
    readonly temperature?: number;
  }): Promise<Result<LlmChatResponse, AppError>> {
    if (!this.apiKey) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NOT_CONFIGURED',
          message: 'OPENAI_API_KEY is required to call OpenAI chat completions',
          statusCode: 503,
          details: { provider: 'openai' },
        }),
      );
    }

    try {
      const response = await this.fetchFn(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${this.apiKey}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model: request.model,
          messages: request.messages,
          temperature: request.temperature,
        }),
      });

      const text = await response.text();
      if (!response.ok) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_REQUEST_FAILED',
            message: 'OpenAI chat completion request failed',
            statusCode: response.status,
            details: { provider: 'openai', body: text.slice(0, 2000) },
          }),
        );
      }

      const parsed = parseJson(text);
      if (!parsed.ok) return parsed;

      const body = parsed.value as OpenAiChatResponse;
      const completionText = body.choices?.[0]?.message?.content;
      if (!completionText) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_EMPTY_RESPONSE',
            message: 'OpenAI chat completion response did not include text',
            statusCode: 502,
            details: { provider: 'openai' },
          }),
        );
      }

      const usage = toUsage(body.usage);
      return ok(usage ? { text: completionText, usage } : { text: completionText });
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NETWORK_ERROR',
          message: 'OpenAI chat completion request could not be completed',
          statusCode: 502,
          cause,
        }),
      );
    }
  }

  async embed(request: {
    readonly model: string;
    readonly texts: readonly string[];
  }): Promise<Result<EmbeddingResponse, AppError>> {
    if (!this.apiKey) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NOT_CONFIGURED',
          message: 'OPENAI_API_KEY is required to call OpenAI embeddings',
          statusCode: 503,
          details: { provider: 'openai' },
        }),
      );
    }

    try {
      const response = await this.fetchFn(`${this.baseUrl}/embeddings`, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${this.apiKey}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model: request.model,
          input: request.texts,
        }),
      });

      const text = await response.text();
      if (!response.ok) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_REQUEST_FAILED',
            message: 'OpenAI embeddings request failed',
            statusCode: response.status,
            details: { provider: 'openai', body: text.slice(0, 2000) },
          }),
        );
      }

      const parsed = parseJson(text);
      if (!parsed.ok) return parsed;

      const body = parsed.value as OpenAiEmbeddingResponse;
      const vectors = [...(body.data ?? [])]
        .sort((left, right) => (left.index ?? 0) - (right.index ?? 0))
        .map((entry) => entry.embedding)
        .filter((embedding): embedding is number[] => Array.isArray(embedding));

      if (vectors.length !== request.texts.length) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_INVALID_RESPONSE',
            message: 'OpenAI embeddings response count did not match request count',
            statusCode: 502,
            details: { provider: 'openai', expected: request.texts.length, actual: vectors.length },
          }),
        );
      }

      const usage = toUsage(body.usage);
      return ok(usage ? { vectors, usage } : { vectors });
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NETWORK_ERROR',
          message: 'OpenAI embeddings request could not be completed',
          statusCode: 502,
          cause,
        }),
      );
    }
  }
}
