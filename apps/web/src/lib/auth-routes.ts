import { NextRequest } from 'next/server';
import { z } from 'zod';

const loginSchema = z.object({
  tenant: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

const mfaSchema = z.object({
  sessionId: z.string().min(4).default('sess_demo_001'),
  code: z.string().regex(/^\d{6}$/),
});

function authOk(action: string, data: Record<string, unknown>, status = 200) {
  return Response.json(
    {
      ok: true,
      data,
      meta: {
        apiVersion: 'v1',
        action,
        generatedAt: new Date().toISOString(),
      },
    },
    { status },
  );
}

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

export async function login(request: NextRequest) {
  const json = await request.json().catch(() => ({}));
  const parsed = loginSchema.safeParse(json);

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  return authOk(
    'login',
    {
      sessionId: 'sess_demo_001',
      tenantId: 'brd-group',
      mfaRequired: true,
      channels: ['totp'],
    },
    202,
  );
}

export async function verifyMfa(request: NextRequest) {
  const json = await request.json().catch(() => ({}));
  const parsed = mfaSchema.safeParse(json);

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  return authOk('mfa', {
    accessToken: 'demo.jwt.access',
    refreshToken: 'demo.jwt.refresh',
    expiresIn: 3600,
    user: {
      id: 'usr_001',
      name: 'Ananya Menon',
      role: 'Dealer Principal',
    },
  });
}

export async function refresh() {
  return authOk('refresh', {
    accessToken: 'demo.jwt.access.rotated',
    expiresIn: 3600,
  });
}

export async function logout(request: NextRequest) {
  const idempotencyKey = request.headers.get('idempotency-key');

  return authOk('logout', {
    revoked: true,
    idempotencyKey,
  });
}
