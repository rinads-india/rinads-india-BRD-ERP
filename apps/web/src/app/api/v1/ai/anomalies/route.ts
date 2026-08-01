import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiPlatform } from '@/server/ai-platform';
import { listQuerySchema, okResponse, requireAiAuth, validationError } from '../_helpers';

const querySchema = listQuerySchema.extend({
  severity: z.enum(['medium', 'high', 'critical']).optional(),
  status: z.enum(['open', 'triaged', 'monitoring']).optional(),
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

  const { branch, severity, status, limit } = parsedQuery.data;
  const platform = await getAiPlatform();
  const data = (await platform.listAnomalies())
    .filter((anomaly) => (branch ? anomaly.branch === branch : true))
    .filter((anomaly) => (severity ? anomaly.severity === severity : true))
    .filter((anomaly) => (status ? anomaly.status === status : true))
    .slice(0, limit);

  return okResponse({
    data,
    auth,
    resource: 'anomalies',
    filters: parsedQuery.data,
    source: platform.source,
  });
}
