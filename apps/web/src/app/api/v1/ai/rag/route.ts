import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiPlatform } from '@/server/ai-platform';
import { invalidJsonError, okResponse, requireAiAuth, validationError } from '../_helpers';

const ragRequestSchema = z.object({
  question: z.string().min(3).max(500),
  collection: z.string().min(1).max(120).optional(),
});

export async function POST(request: NextRequest) {
  const auth = await requireAiAuth(request);

  if (auth instanceof Response) {
    return auth;
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return invalidJsonError();
  }

  const parsedBody = ragRequestSchema.safeParse(body);

  if (!parsedBody.success) {
    return validationError(parsedBody.error);
  }

  const platform = await getAiPlatform();
  const data = await platform.answerQuestion(parsedBody.data);

  return okResponse({
    data,
    auth,
    resource: 'rag',
    filters: { collection: parsedBody.data.collection },
    source: platform.source,
  });
}
