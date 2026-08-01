import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiPlatform } from '@/server/ai-platform';
import { listQuerySchema, okResponse, requireAiAuth, validationError } from '../_helpers';

const querySchema = listQuerySchema.extend({
  model: z.string().min(1).optional(),
  minPriorityScore: z.coerce.number().min(0).max(100).optional(),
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

  const { branch, model, minPriorityScore, limit } = parsedQuery.data;
  const platform = await getAiPlatform();
  const data = (await platform.listAllocations())
    .filter((suggestion) => (branch ? suggestion.branch === branch : true))
    .filter((suggestion) => (model ? suggestion.model === model : true))
    .filter((suggestion) => (minPriorityScore ? suggestion.priorityScore >= minPriorityScore : true))
    .slice(0, limit);

  return okResponse({
    data,
    auth,
    resource: 'allocations',
    filters: parsedQuery.data,
    source: platform.source,
  });
}
