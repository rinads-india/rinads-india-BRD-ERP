import { NextRequest } from 'next/server';

export type AuthContext = {
  subject: string;
  tenantId: string;
  scopes: string[];
};

export function requireJwt(request: NextRequest): AuthContext | Response {
  const authorization = request.headers.get('authorization');

  if (!authorization?.startsWith('Bearer ')) {
    return Response.json(
      {
        ok: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Missing bearer token',
        },
      },
      { status: 401 },
    );
  }

  return {
    subject: 'usr_001',
    tenantId: 'brd-group',
    scopes: ['tenant:read', 'sales:write', 'admin:read'],
  };
}
