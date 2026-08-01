import { AppError, err, ok, type Result } from '@brd-one/shared';

import type { AiUsage, LlmChatResponse } from '../domain/models.js';
import type { LlmProvider } from '../domain/ports.js';

type ProviderOptions = {
  readonly apiKey?: string;
  readonly baseUrl?: string;
  readonly fetchFn?: typeof fetch;
  readonly maxTokens?: number;
};

type AnthropicUsage = {
  readonly input_tokens?: number;
  readonly output_tokens?: number;
};

type AnthropicMessageResponse = {
  readonly content?: readonly {
    readonly type?: string;
    readonly text?: string;
  }[];
  readonly usage?: AnthropicUsage;
};

const ANTHROPIC_BASE_URL = 'https://api.anthropic.com/v1';
const ANTHROPIC_VERSION = '2023-06-01';

const toUsage = (usage: AnthropicUsage | undefined): AiUsage | undefined => {
  if (!usage) return undefined;

  const mapped: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  } = {};
  if (typeof usage.input_tokens === 'number') mapped.promptTokens = usage.input_tokens;
  if (typeof usage.output_tokens === 'number') mapped.completionTokens = usage.output_tokens;
  if (typeof usage.input_tokens === 'number' && typeof usage.output_tokens === 'number') {
    mapped.totalTokens = usage.input_tokens + usage.output_tokens;
  }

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

export class AnthropicProvider implements LlmProvider {
  private readonly apiKey: string | undefined;
  private readonly baseUrl: string;
  private readonly fetchFn: typeof fetch;
  private readonly maxTokens: number;

  constructor(options: ProviderOptions = {}) {
    this.apiKey = options.apiKey ?? process.env.ANTHROPIC_API_KEY;
    this.baseUrl = options.baseUrl ?? ANTHROPIC_BASE_URL;
    this.fetchFn = options.fetchFn ?? fetch;
    this.maxTokens = options.maxTokens ?? 1024;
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
          message: 'ANTHROPIC_API_KEY is required to call Anthropic messages',
          statusCode: 503,
          details: { provider: 'anthropic' },
        }),
      );
    }

    const system = request.messages
      .filter((message) => message.role === 'system')
      .map((message) => message.content)
      .join('\n\n');
    const messages = request.messages
      .filter((message) => message.role !== 'system')
      .map((message) => ({ role: message.role, content: message.content }));

    try {
      const response = await this.fetchFn(`${this.baseUrl}/messages`, {
        method: 'POST',
        headers: {
          'anthropic-version': ANTHROPIC_VERSION,
          'content-type': 'application/json',
          'x-api-key': this.apiKey,
        },
        body: JSON.stringify({
          model: request.model,
          max_tokens: this.maxTokens,
          messages,
          system: system.length > 0 ? system : undefined,
          temperature: request.temperature,
        }),
      });

      const text = await response.text();
      if (!response.ok) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_REQUEST_FAILED',
            message: 'Anthropic messages request failed',
            statusCode: response.status,
            details: { provider: 'anthropic', body: text.slice(0, 2000) },
          }),
        );
      }

      const parsed = parseJson(text);
      if (!parsed.ok) return parsed;

      const body = parsed.value as AnthropicMessageResponse;
      const completionText = body.content
        ?.filter((entry) => entry.type === 'text' && typeof entry.text === 'string')
        .map((entry) => entry.text)
        .join('\n')
        .trim();

      if (!completionText) {
        return err(
          new AppError({
            code: 'AI_PROVIDER_EMPTY_RESPONSE',
            message: 'Anthropic messages response did not include text',
            statusCode: 502,
            details: { provider: 'anthropic' },
          }),
        );
      }

      const usage = toUsage(body.usage);
      return ok(usage ? { text: completionText, usage } : { text: completionText });
    } catch (cause) {
      return err(
        new AppError({
          code: 'AI_PROVIDER_NETWORK_ERROR',
          message: 'Anthropic messages request could not be completed',
          statusCode: 502,
          cause,
        }),
      );
    }
  }
}
