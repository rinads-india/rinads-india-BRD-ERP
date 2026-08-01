import { AppError, createUuid, err, ok, ValidationError, type Result } from '@brd-one/shared';

import type { AiInferenceRecord, ExecutiveInsight } from '../../domain/models.js';
import type { AiRepository, LlmProvider } from '../../domain/ports.js';
import { executiveInsightSchema, type ExecutiveInsightInput } from '../schemas.js';

const validationError = (details: unknown): AppError =>
  new ValidationError('Executive insight input validation failed', details);

const stripJsonFence = (text: string): string =>
  text
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

const parseInsight = (text: string): Result<ExecutiveInsight, AppError> => {
  try {
    const parsed = JSON.parse(stripJsonFence(text)) as {
      readonly summary?: unknown;
      readonly risks?: unknown;
      readonly opportunities?: unknown;
    };

    if (
      typeof parsed.summary !== 'string' ||
      !Array.isArray(parsed.risks) ||
      !parsed.risks.every((risk) => typeof risk === 'string') ||
      !Array.isArray(parsed.opportunities) ||
      !parsed.opportunities.every((opportunity) => typeof opportunity === 'string')
    ) {
      return err(
        new AppError({
          code: 'AI_INSIGHT_INVALID_RESPONSE',
          message: 'Executive insight response did not match the required schema',
          statusCode: 502,
          details: { expected: { summary: 'string', risks: 'string[]', opportunities: 'string[]' } },
        }),
      );
    }

    return ok({
      summary: parsed.summary,
      risks: parsed.risks,
      opportunities: parsed.opportunities,
    });
  } catch (cause) {
    return err(
      new AppError({
        code: 'AI_INSIGHT_INVALID_JSON',
        message: 'Executive insight response was not valid JSON',
        statusCode: 502,
        cause,
      }),
    );
  }
};

export class ExecutiveInsightService {
  constructor(
    private readonly llmProvider: LlmProvider,
    private readonly repository?: AiRepository,
  ) {}

  async summarizeKpis(input: ExecutiveInsightInput): Promise<Result<ExecutiveInsight, AppError>> {
    const parsed = executiveInsightSchema.safeParse(input);
    if (!parsed.success) return err(validationError(parsed.error.flatten()));

    const completion = await this.llmProvider.completeChat({
      model: parsed.data.model,
      temperature: 0.2,
      messages: [
        {
          role: 'system',
          content:
            'You are an automotive dealership executive analyst. Return strict JSON with keys summary, risks, and opportunities. risks and opportunities must be arrays of strings.',
        },
        {
          role: 'user',
          content: JSON.stringify({
            kpis: parsed.data.kpis,
            narrativePrompt:
              parsed.data.narrativePrompt ??
              'Summarize performance, flag material risks, and identify near-term opportunities.',
          }),
        },
      ],
    });
    if (!completion.ok) return completion;

    const insight = parseInsight(completion.value.text);
    if (!insight.ok) return insight;

    const value: ExecutiveInsight = {
      ...insight.value,
      ...(completion.value.usage ? { usage: completion.value.usage } : {}),
    };

    const inference: AiInferenceRecord = {
      id: createUuid(),
      kind: 'executive_insight',
      input: {
        kpis: parsed.data.kpis,
        narrativePrompt: parsed.data.narrativePrompt ?? null,
      },
      output: {
        summary: value.summary,
        risks: value.risks,
        opportunities: value.opportunities,
      },
      model: parsed.data.model,
      ...(completion.value.usage ? { usage: completion.value.usage } : {}),
      status: 'succeeded',
      createdAt: new Date(),
    };

    const saved = await this.repository?.saveInference(inference);
    if (saved && !saved.ok) return saved;

    return ok(value);
  }
}
