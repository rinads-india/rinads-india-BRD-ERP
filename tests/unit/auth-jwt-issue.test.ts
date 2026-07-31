import { describe, expect, it } from 'vitest';

import { issueTokenPair, verifyToken } from '@brd-one/auth';
import type { BranchId, TenantId, UserId } from '@brd-one/shared';

describe('auth JWT issue/verify', () => {
  it('roundtrips access and refresh tokens with JWT_SECRET material', async () => {
    const options = {
      secret: 'unit-test-jwt-secret-with-at-least-32-characters',
      issuer: 'brd-one-web',
      audience: 'brd-one-api',
      accessTokenTtlSeconds: 60,
      refreshTokenTtlSeconds: 120,
    };
    const claims = {
      tenantId: '00000000-0000-4000-8000-000000000001' as TenantId,
      userId: '00000000-0000-4000-8000-000000000101' as UserId,
      roles: ['dealer.principal'],
      branchIds: ['00000000-0000-4000-8000-000000000201' as BranchId],
      sessionId: '00000000-0000-4000-8000-000000000301',
    };

    const issued = await issueTokenPair(claims, options);

    await expect(verifyToken(issued.accessToken, 'access', options)).resolves.toMatchObject({
      tokenKind: 'access',
      tenantId: claims.tenantId,
      userId: claims.userId,
      roles: claims.roles,
      branchIds: claims.branchIds,
      sessionId: claims.sessionId,
    });
    await expect(verifyToken(issued.refreshToken, 'refresh', options)).resolves.toMatchObject({
      tokenKind: 'refresh',
      tenantId: claims.tenantId,
      userId: claims.userId,
      sessionId: claims.sessionId,
    });
  });
});
