import { NextRequest } from 'next/server';
import { z } from 'zod';
import { requireJwt } from '@/lib/auth';
import { fixedAssets } from '@/lib/fixtures/assets';

const querySchema = z.object({
  branch: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  status: z.enum(['active', 'maintenance', 'retired']).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

function validationError(error: z.ZodError) {
  return Response.json(
    {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request validation failed',
        issues: error.flatten(),
      },
    },
    { status: 400 },
  );
}

export async function GET(request: NextRequest) {
  const auth = await requireJwt(request);

  if (auth instanceof Response) {
    return auth;
  }

  const parsedQuery = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));

  if (!parsedQuery.success) {
    return validationError(parsedQuery.error);
  }

  const { branch, category, status, limit } = parsedQuery.data;
  const data = fixedAssets
    .filter((asset) => (branch ? asset.branch === branch : true))
    .filter((asset) => (category ? asset.category === category : true))
    .filter((asset) => (status ? asset.status === status : true))
    .slice(0, limit);

  return Response.json({
    ok: true,
    data,
    meta: {
      apiVersion: 'v1',
      generatedAt: new Date().toISOString(),
      domain: 'assets',
      resource: 'fixed-assets',
      principal: auth.subject,
      tenantId: auth.tenantId,
      filters: parsedQuery.data,
    },
  });
}
