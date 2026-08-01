import { NextRequest } from 'next/server';
import { z } from 'zod';
import {
  authenticateUser,
  getDemoAuthenticatorCode,
  logout as revokeSession,
  refresh as refreshAccessToken,
  verifyMfa as verifyMfaCode,
} from '@/server/auth-service';

const loginSchema = z.object({
  tenant: z.string().min(2).optional(),
  tenantSlug: z.string().min(2).optional(),
  email: z.string().email(),
  password: z.string().min(8),
}).refine((value) => value.tenant || value.tenantSlug, {
  message: 'Tenant is required',
  path: ['tenantSlug'],
});

const mfaSchema = z.object({
  sessionId: z.string().min(4),
  code: z.string().regex(/^\d{6}$/),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(16),
});

const logoutSchema = z.object({
  sessionId: z.string().min(4),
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

function authError(error: unknown, status = 401) {
  return Response.json(
    {
      ok: false,
      error: {
        code: status === 401 ? 'AUTHENTICATION_FAILED' : 'AUTH_SERVICE_ERROR',
        message: error instanceof Error ? error.message : 'Authentication failed',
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

  try {
    const result = await authenticateUser({
      tenantSlug: parsed.data.tenantSlug ?? parsed.data.tenant ?? '',
      email: parsed.data.email,
      password: parsed.data.password,
    });

    return authOk(
      'login',
      {
        ...result,
        channels: ['totp'],
      },
      202,
    );
  } catch (error) {
    return authError(error);
  }
}

export async function verifyMfa(request: NextRequest) {
  const json = await request.json().catch(() => ({}));
  const parsed = mfaSchema.safeParse(json);

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  try {
    const result = await verifyMfaCode(parsed.data);

    return authOk('mfa', {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      accessTokenExpiresAt: result.accessTokenExpiresAt.toISOString(),
      refreshTokenExpiresAt: result.refreshTokenExpiresAt.toISOString(),
      expiresIn: result.expiresIn,
      user: result.user,
    });
  } catch (error) {
    return authError(error);
  }
}

export async function demoMfaCode(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('sessionId') ?? '';
  const code = sessionId ? getDemoAuthenticatorCode(sessionId) : null;

  return authOk('mfa.demo-code', { code });
}

export async function refresh(request: NextRequest) {
  const json = await request.json().catch(() => ({}));
  const parsed = refreshSchema.safeParse(json);

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  try {
    const result = await refreshAccessToken(parsed.data.refreshToken);

    return authOk('refresh', {
      accessToken: result.accessToken,
      accessTokenExpiresAt: result.accessTokenExpiresAt.toISOString(),
      expiresIn: result.expiresIn,
    });
  } catch (error) {
    return authError(error);
  }
}

export async function logout(request: NextRequest) {
  const idempotencyKey = request.headers.get('idempotency-key');
  const json = await request.json().catch(() => ({}));
  const parsed = logoutSchema.safeParse(json);

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  try {
    await revokeSession(parsed.data.sessionId);

    return authOk('logout', {
      revoked: true,
      idempotencyKey,
    });
  } catch (error) {
    return authError(error);
  }
}
