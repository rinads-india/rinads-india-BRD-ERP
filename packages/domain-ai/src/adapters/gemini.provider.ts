import { AppError, err, ok, type Result } from '@brd-one/shared';

import type { AiUsage, EmbeddingResponse, LlmChatResponse } from '../domain/models.js';
import type { EmbeddingProvider, LlmProvider } from '../domain/ports.js';

type ProviderOptions = {
  readonly apiKey?: string;
  readonly baseUrl?: string;
  readonly fetchFn?: typeof fetch;
};

type GeminiUsage = {
  readonly promptTokenCount?: number;
  readonly candidatesTokenCount?: number;
  readonly totalTokenCount?: number;
};

type GeminiGenerateResponse = {
  readonly candidates?: readonly {
    readonly content?: {
      readonly parts?: readonly {
        readonly text?: string;
      }[];
    };
  }[];
  readonly usageMetadata?: GeminiUsage;
};

type GeminiEmbeddingResponse = {
  readonly embeddings?: readonly {
    readonly values?: number[];
  }[];
};

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';

const modelPath = (model: string): string => (model.startsWith('models/') ? model : `models/${model}`);

const toUsage = (usage: GeminiUsage | undefined): AiUsage | undefined => {
  if (!usage) return undefined;

  const mapped: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  } = {};
  if (typeof usage.promptTokenCount === 'number') mapped.promptTokens = usage.promptTokenCount;
  if (typeof usage.candidatesTokenCount === 'number') {
    mapped.completionTokens = usage.candidatesTokenCount;
  }
  if (typeof usage.totalTokenCount === 'number') mapped.totalTokens = usage.totalTokenCount;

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

export class GeminiProvider implements LlmProvider, EmbeddingProvider {
  private readonly apiKey: string | undefined;
  private readonly baseUrl: string;
  private readonly fetchFn: typeof fetch;

  constructor(options: ProviderOptions = {}) {
    this.apiKey = options.apiKey ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    this.baseUrl = options.baseUrl ?? GEMINI_BASE_URL;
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
          message: 'GOOGLE_GENERATIVE_AI_API_KEY is required to call Gemini generation',
          statusCode: 503,
          details: { provider: 'gemini' },
        }),
      );
    }

    const systemInstruction = request.messages
      .filter((message) => message.role === 'system')
      .map((message) => message.content)
      .join('\n\n');
    const contents = request.messages
      .filter((message) => message.role !== 'system')
      .map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.content }],
      }));

    try {
      const response = await this.fetchFn(
        `${this.baseUrl}/${modelPath(request.model)}:generateContent?key=${encodeURIComponent(this.apiKey)}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            contents,
            generationConfig: { temperature: request.temperature },
            systemInstruction:
              systemInstruction.length > 0 ? { parts: [{ text: systemInstruction }] } : undefined,
          }),
        },
      );

      const text = await response.text();
      if (!response.ok) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_REQUEST_FAILED',
            message: 'Gemini generation request failed',
            statusCode: response.status,
            details: { provider: 'gemini', body: text.slice(0, 2000) },
          }),
        );
      }

      const parsed = parseJson(text);
      if (!parsed.ok) return parsed;

      const body = parsed.value as GeminiGenerateResponse;
      const completionText = body.candidates?.[0]?.content?.parts
        ?.map((part) => part.text)
        .filter((part): part is string => typeof part === 'string')
        .join('\n')
        .trim();

      if (!completionText) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_EMPTY_RESPONSE',
            message: 'Gemini generation response did not include text',
            statusCode: 502,
            details: { provider: 'gemini' },
          }),
        );
      }

      const usage = toUsage(body.usageMetadata);
      return ok(usage ? { text: completionText, usage } : { text: completionText });
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NETWORK_ERROR',
          message: 'Gemini generation request could not be completed',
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
          message: 'GOOGLE_GENERATIVE_AI_API_KEY is required to call Gemini embeddings',
          statusCode: 503,
          details: { provider: 'gemini' },
        }),
      );
    }

    try {
      const response = await this.fetchFn(
        `${this.baseUrl}/${modelPath(request.model)}:batchEmbedContents?key=${encodeURIComponent(this.apiKey)}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            requests: request.texts.map((text) => ({
              model: modelPath(request.model),
              content: { parts: [{ text }] },
            })),
          }),
        },
      );

      const text = await response.text();
      if (!response.ok) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_REQUEST_FAILED',
            message: 'Gemini embeddings request failed',
            statusCode: response.status,
            details: { provider: 'gemini', body: text.slice(0, 2000) },
          }),
        );
      }

      const parsed = parseJson(text);
      if (!parsed.ok) return parsed;

      const body = parsed.value as GeminiEmbeddingResponse;
      const vectors =
        body.embeddings
          ?.map((embedding) => embedding.values)
          .filter((values): values is number[] => Array.isArray(values)) ?? [];

      if (vectors.length !== request.texts.length) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_INVALID_RESPONSE',
            message: 'Gemini embeddings response count did not match request count',
            statusCode: 502,
            details: { provider: 'gemini', expected: request.texts.length, actual: vectors.length },
          }),
        );
      }

      return ok({ vectors });
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NETWORK_ERROR',
          message: 'Gemini embeddings request could not be completed',
          statusCode: 502,
          cause,
        }),
      );
    }
  }
}
