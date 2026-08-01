import { NextRequest } from 'next/server';
import { z } from 'zod';
import { requireJwt, type AuthContext } from '@/lib/auth';

export const listQuerySchema = z.object({
  branch: z.string().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export function validationError(error: z.ZodError) {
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

export function invalidJsonError() {
  return Response.json(
    {
      ok: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Request body must be valid JSON',
      },
    },
    { status: 400 },
  );
}

export async function requireAiAuth(request: NextRequest) {
  return requireJwt(request);
}

export function okResponse({
  data,
  auth,
  resource,
  filters,
  source,
}: {
  data: unknown;
  auth: AuthContext;
  resource: string;
  filters?: unknown;
  source: 'domain-ai' | 'fixtures';
}) {
  return Response.json({
    ok: true,
    data,
    meta: {
      apiVersion: 'v1',
      generatedAt: new Date().toISOString(),
      domain: 'ai',
      resource,
      source,
      principal: auth.subject,
      tenantId: auth.tenantId,
      filters,
    },
  });
}
