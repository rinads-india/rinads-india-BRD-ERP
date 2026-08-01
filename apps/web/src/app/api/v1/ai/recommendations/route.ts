import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiPlatform } from '@/server/ai-platform';
import { listQuerySchema, okResponse, requireAiAuth, validationError } from '../_helpers';

const querySchema = listQuerySchema.extend({
  domain: z.string().min(1).optional(),
  priority: z.enum(['medium', 'high', 'critical']).optional(),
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

  const { branch, domain, priority, limit } = parsedQuery.data;
  const platform = await getAiPlatform();
  const data = (await platform.listRecommendations())
    .filter((recommendation) => (branch ? recommendation.branch === branch : true))
    .filter((recommendation) => (domain ? recommendation.domain === domain : true))
    .filter((recommendation) => (priority ? recommendation.priority === priority : true))
    .slice(0, limit);

  return okResponse({
    data,
    auth,
    resource: 'recommendations',
    filters: parsedQuery.data,
    source: platform.source,
  });
}
