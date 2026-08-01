import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiPlatform } from '@/server/ai-platform';
import { listQuerySchema, okResponse, requireAiAuth, validationError } from '../_helpers';

const querySchema = listQuerySchema.extend({
  model: z.string().min(1).optional(),
  minScore: z.coerce.number().min(0).max(100).optional(),
});

export async function GET(request: NextRequest) {
  const auth = await requireAiAuth(request);

  if (auth instanceof Response) {
    return auth;
  }

  const parsedQuery = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));

  if (!parsedQuery.success) {
    return validationError(parsedQuery.error);
  }

  const { branch, model, minScore, limit } = parsedQuery.data;
  const platform = await getAiPlatform();
  const data = (await platform.listLeadScores())
    .filter((lead) => (branch ? lead.branch === branch : true))
    .filter((lead) => (model ? lead.model === model : true))
    .filter((lead) => (minScore ? lead.score >= minScore : true))
    .slice(0, limit);

  return okResponse({
    data,
    auth,
    resource: 'lead-scores',
    filters: parsedQuery.data,
    source: platform.source,
  });
}
