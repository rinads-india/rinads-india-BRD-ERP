import { NextRequest } from 'next/server';
import { getAiPlatform } from '@/server/ai-platform';
import { listQuerySchema, okResponse, requireAiAuth, validationError } from '../_helpers';

const querySchema = listQuerySchema.omit({ branch: true });

export async function GET(request: NextRequest) {
  const auth = await requireAiAuth(request);

  if (auth instanceof Response) {
    return auth;
  }

  const parsedQuery = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));

  if (!parsedQuery.success) {
    return validationError(parsedQuery.error);
  }

  const platform = await getAiPlatform();
  const data = (await platform.listForecasts()).slice(0, parsedQuery.data.limit);

  return okResponse({
    data,
    auth,
    resource: 'forecasts',
    filters: parsedQuery.data,
    source: platform.source,
  });
}
