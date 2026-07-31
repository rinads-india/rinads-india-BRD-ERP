import { NextRequest } from 'next/server';
import { z } from 'zod';
import { requireJwt } from '@/lib/auth';
import { purchaseOrders } from '@/lib/fixtures/procurement';

const querySchema = z.object({
  branch: z.string().min(1).optional(),
  vendorId: z.string().min(1).optional(),
  status: z.enum(['issued', 'partially_received', 'received', 'closed']).optional(),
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

  const { branch, vendorId, status, limit } = parsedQuery.data;
  const data = purchaseOrders
    .filter((order) => (branch ? order.branch === branch : true))
    .filter((order) => (vendorId ? order.vendorId === vendorId : true))
    .filter((order) => (status ? order.status === status : true))
    .slice(0, limit);

  return Response.json({
    ok: true,
    data,
    meta: {
      apiVersion: 'v1',
      generatedAt: new Date().toISOString(),
      domain: 'procurement',
      resource: 'purchase-orders',
      principal: auth.subject,
      tenantId: auth.tenantId,
      filters: parsedQuery.data,
    },
  });
}
