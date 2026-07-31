import { NextRequest } from 'next/server';
import { verifyAccessToken } from '@/server/auth-service';

export type AuthContext = {
  subject: string;
  tenantId: string;
  scopes: string[];
  roles: string[];
  branchIds: string[];
};

const unauthorized = (message: string) =>
  Response.json(
    {
      ok: false,
      error: {
        code: 'UNAUTHORIZED',
        message,
      },
    },
    { status: 401 },
  );

export async function requireJwt(request: NextRequest): Promise<AuthContext | Response> {
  const authorization = request.headers.get('authorization');

  if (!authorization?.startsWith('Bearer ')) {
    if (process.env.AUTH_DEV_BYPASS === 'true') {
      return {
        subject: '00000000-0000-4000-8000-000000000101',
        tenantId: '00000000-0000-4000-8000-000000000001',
        scopes: ['tenant.admin', 'sales.admin'],
        roles: ['tenant.admin', 'sales.admin'],
        branchIds: ['00000000-0000-4000-8000-000000000201'],
      };
    }

    return unauthorized('Missing bearer token');
  }

  try {
    const claims = await verifyAccessToken(authorization.slice('Bearer '.length).trim());

    return {
      subject: claims.userId,
      tenantId: claims.tenantId,
      scopes: [...claims.roles],
      roles: [...claims.roles],
      branchIds: [...claims.branchIds],
    };
  } catch {
    return unauthorized('Invalid bearer token');
  }
}
