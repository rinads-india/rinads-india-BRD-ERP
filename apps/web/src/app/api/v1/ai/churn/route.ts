import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiPlatform } from '@/server/ai-platform';
import { listQuerySchema, okResponse, requireAiAuth, validationError } from '../_helpers';

const querySchema = listQuerySchema.extend({
  riskBand: z.enum(['medium', 'high', 'critical']).optional(),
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

  const { branch, riskBand, limit } = parsedQuery.data;
  const platform = await getAiPlatform();
  const data = (await platform.listChurnRisks())
    .filter((risk) => (branch ? risk.branch === branch : true))
    .filter((risk) => (riskBand ? risk.riskBand === riskBand : true))
    .slice(0, limit);

  return okResponse({
    data,
    auth,
    resource: 'churn',
    filters: parsedQuery.data,
    source: platform.source,
  });
}
