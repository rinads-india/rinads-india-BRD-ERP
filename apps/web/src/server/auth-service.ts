import { createHash } from 'node:crypto';

import {
  generateTotp,
  issueTokenPair,
  signToken,
  verifyPassword,
  verifyToken,
  verifyTotp,
  type AuthTokenClaims,
  type IssuedTokenPair,
} from '@brd-one/auth';
import { db, isDatabaseConfigured, mfaFactors, roles, tenants, userRoles, users, userSessions } from '@brd-one/database';
import type { BranchId, TenantId, UserId } from '@brd-one/shared';
import { createUuid, isUuid } from '@brd-one/shared';
import { and, eq, isNull } from 'drizzle-orm';

import { findBootstrapUser, normalizeTenantSlug, type BootstrapUser } from '@/server/bootstrap-directory';

const JWT_ISSUER = 'brd-one-web';
const JWT_AUDIENCE = 'brd-one-api';
const ACCESS_TOKEN_TTL_SECONDS = 60 * 60;
const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 30;
const SESSION_TTL_SECONDS = 60 * 10;
const DEVELOPMENT_JWT_SECRET = 'brd-one-development-only-jwt-secret-change-me-32-bytes';

type SessionStatus = 'pending_mfa' | 'active' | 'revoked';

type AuthSessionRecord = {
  readonly sessionId: string;
  readonly tenantId: TenantId;
  readonly tenantSlug: string;
  readonly userId: UserId;
  readonly email: string;
  readonly displayName: string;
  readonly roleLabel: string;
  readonly roles: readonly string[];
  readonly branchIds: readonly BranchId[];
  readonly branchName: string;
  readonly mfaSecret: string;
  readonly source: 'database' | 'bootstrap';
  status: SessionStatus;
  expiresAt: Date;
};

export type AuthenticateUserInput = {
  readonly tenantSlug: string;
  readonly email: string;
  readonly password: string;
};

export type AuthenticateUserResult = {
  readonly sessionId: string;
  readonly mfaRequired: boolean;
  readonly mfaSetup?: {
    readonly secret?: string;
    readonly otpauthUrl?: string;
    readonly message: string;
  };
};

export type VerifyMfaInput = {
  readonly sessionId: string;
  readonly code: string;
};

export type AuthenticatedUser = {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly branch: string;
};

export type VerifyMfaResult = IssuedTokenPair & {
  readonly expiresIn: number;
  readonly user: AuthenticatedUser;
};

export type RefreshResult = {
  readonly accessToken: string;
  readonly accessTokenExpiresAt: Date;
  readonly expiresIn: number;
};

/**
 * Next.js compiles every route handler (and, in dev mode, the middleware
 * pipeline) into its own isolated webpack bundle, so a plain module-level
 * `new Map()` here would NOT be shared between `/api/v1/auth/login` and
 * `/api/v1/auth/mfa` — each request would see a different, empty instance.
 * `globalThis` is the one thing guaranteed to be a true singleton within a
 * single Node.js server process, so we pin the in-memory session store
 * there instead. This only matters for the offline bootstrap/demo path;
 * once `DATABASE_URL` is configured, sessions are persisted in Postgres.
 */
const globalForAuthSessions = globalThis as unknown as {
  __brdOneAuthSessions__?: Map<string, AuthSessionRecord>;
};

const sessions = globalForAuthSessions.__brdOneAuthSessions__ ?? new Map<string, AuthSessionRecord>();
globalForAuthSessions.__brdOneAuthSessions__ = sessions;

let warnedAboutDevelopmentJwtSecret = false;

const sha256 = (value: string): string => createHash('sha256').update(value).digest('hex');

const getJwtSecret = (): string => {
  const configuredSecret = process.env.JWT_SECRET?.trim();

  if (configuredSecret) {
    return configuredSecret;
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET is required to issue or verify auth tokens');
  }

  if (!warnedAboutDevelopmentJwtSecret) {
    warnedAboutDevelopmentJwtSecret = true;
    console.warn(
      '[auth] JWT_SECRET is not configured; using a development-only fallback secret. Set JWT_SECRET before production.',
    );
  }

  return DEVELOPMENT_JWT_SECRET;
};

const jwtOptions = () => ({
  secret: getJwtSecret(),
  issuer: JWT_ISSUER,
  audience: JWT_AUDIENCE,
});

const jwtIssuerOptions = () => ({
  ...jwtOptions(),
  accessTokenTtlSeconds: ACCESS_TOKEN_TTL_SECONDS,
  refreshTokenTtlSeconds: REFRESH_TOKEN_TTL_SECONDS,
});

const expiresAtFromNow = (seconds: number): Date => new Date(Date.now() + seconds * 1000);

const toBranchIds = (values: readonly (string | null | undefined)[]): readonly BranchId[] =>
  Array.from(new Set(values.filter((value): value is string => Boolean(value && isUuid(value))))).map(
    (value) => value as BranchId,
  );

const sessionClaims = (session: AuthSessionRecord): Omit<AuthTokenClaims, 'tokenKind'> => ({
  tenantId: session.tenantId,
  userId: session.userId,
  roles: session.roles,
  branchIds: session.branchIds,
  sessionId: session.sessionId,
});

const upsertMemorySession = (session: AuthSessionRecord): AuthSessionRecord => {
  sessions.set(session.sessionId, session);
  return session;
};

const authenticateBootstrapUser = async (
  input: AuthenticateUserInput,
  bootstrapUser: BootstrapUser,
): Promise<AuthenticateUserResult> => {
  const passwordMatches = await verifyPassword(bootstrapUser.passwordHash, input.password);

  if (!passwordMatches) {
    throw new Error('Invalid tenant, email, or password');
  }

  const sessionId = createUuid();
  upsertMemorySession({
    sessionId,
    tenantId: bootstrapUser.tenantId,
    tenantSlug: bootstrapUser.tenantSlug,
    userId: bootstrapUser.userId,
    email: bootstrapUser.email,
    displayName: bootstrapUser.displayName,
    roleLabel: bootstrapUser.roleLabel,
    roles: bootstrapUser.roles,
    branchIds: bootstrapUser.branchIds,
    branchName: bootstrapUser.branchName,
    mfaSecret: bootstrapUser.totpSecret,
    source: 'bootstrap',
    status: 'pending_mfa',
    expiresAt: expiresAtFromNow(SESSION_TTL_SECONDS),
  });

  return {
    sessionId,
    mfaRequired: true,
    mfaSetup: {
      secret: bootstrapUser.totpSecret,
      otpauthUrl: bootstrapUser.totpSetupUrl,
      message: 'Offline bootstrap TOTP setup for local development only.',
    },
  };
};

const loadDatabaseRoles = async (
  tenantId: TenantId,
  userId: UserId,
): Promise<{ readonly roles: readonly string[]; readonly branchIds: readonly BranchId[] }> => {
  const rows = await db
    .select({
      roleCode: roles.code,
      scopeType: userRoles.scopeType,
      scopeId: userRoles.scopeId,
    })
    .from(userRoles)
    .innerJoin(roles, eq(userRoles.roleId, roles.id))
    .where(
      and(
        eq(userRoles.tenantId, tenantId),
        eq(userRoles.userId, userId),
        eq(userRoles.status, 'active'),
        eq(roles.status, 'active'),
        isNull(userRoles.deletedAt),
        isNull(roles.deletedAt),
      ),
    );

  return {
    roles: rows.map((row) => row.roleCode),
    branchIds: toBranchIds(rows.filter((row) => row.scopeType === 'branch').map((row) => row.scopeId)),
  };
};

const buildDatabaseSession = async (sessionId: string): Promise<AuthSessionRecord> => {
  const [session] = await db
    .select()
    .from(userSessions)
    .where(and(eq(userSessions.id, sessionId), isNull(userSessions.deletedAt)))
    .limit(1);

  if (!session) {
    throw new Error('Session not found');
  }

  if (session.status === 'revoked' || session.revokedAt) {
    throw new Error('Session has been revoked');
  }

  if (session.expiresAt <= new Date()) {
    throw new Error('Session has expired');
  }

  const [user] = await db
    .select()
    .from(users)
    .where(and(eq(users.id, session.userId), eq(users.tenantId, session.tenantId), isNull(users.deletedAt)))
    .limit(1);

  if (!user || user.status !== 'active') {
    throw new Error('User is not active');
  }

  const [tenant] = await db
    .select()
    .from(tenants)
    .where(and(eq(tenants.id, session.tenantId), eq(tenants.status, 'active'), isNull(tenants.deletedAt)))
    .limit(1);

  if (!tenant) {
    throw new Error('Tenant is not active');
  }

  const [mfaFactor] = await db
    .select()
    .from(mfaFactors)
    .where(
      and(
        eq(mfaFactors.tenantId, session.tenantId),
        eq(mfaFactors.userId, session.userId),
        eq(mfaFactors.factorType, 'totp'),
        isNull(mfaFactors.deletedAt),
      ),
    )
    .limit(1);

  if (!mfaFactor?.secretHash) {
    throw new Error('TOTP factor is not configured for this user');
  }

  const roleClaims = await loadDatabaseRoles(session.tenantId as TenantId, session.userId as UserId);
  const branchIds = toBranchIds([session.branchId, user.primaryBranchId, ...roleClaims.branchIds]);

  return upsertMemorySession({
    sessionId,
    tenantId: session.tenantId as TenantId,
    tenantSlug: tenant.slug,
    userId: session.userId as UserId,
    email: user.email,
    displayName: user.displayName,
    roleLabel: roleClaims.roles[0] ?? user.userType,
    roles: roleClaims.roles,
    branchIds,
    branchName: 'Konikkara HQ',
    mfaSecret: mfaFactor.secretHash,
    source: 'database',
    status: session.status === 'active' ? 'active' : 'pending_mfa',
    expiresAt: session.expiresAt,
  });
};

const authenticateDatabaseUser = async (input: AuthenticateUserInput): Promise<AuthenticateUserResult> => {
  const normalizedTenantSlug = normalizeTenantSlug(input.tenantSlug);
  const [tenant] = await db
    .select()
    .from(tenants)
    .where(and(eq(tenants.slug, normalizedTenantSlug), eq(tenants.status, 'active'), isNull(tenants.deletedAt)))
    .limit(1);

  if (!tenant) {
    throw new Error('Invalid tenant, email, or password');
  }

  const [user] = await db
    .select()
    .from(users)
    .where(
      and(
        eq(users.tenantId, tenant.id),
        eq(users.email, input.email.trim().toLowerCase()),
        eq(users.status, 'active'),
        isNull(users.deletedAt),
      ),
    )
    .limit(1);

  if (!user?.passwordHash) {
    throw new Error('Invalid tenant, email, or password');
  }

  const passwordMatches = await verifyPassword(user.passwordHash, input.password);

  if (!passwordMatches) {
    throw new Error('Invalid tenant, email, or password');
  }

  const [mfaFactor] = await db
    .select()
    .from(mfaFactors)
    .where(
      and(
        eq(mfaFactors.tenantId, tenant.id),
        eq(mfaFactors.userId, user.id),
        eq(mfaFactors.factorType, 'totp'),
        isNull(mfaFactors.deletedAt),
      ),
    )
    .limit(1);

  const sessionId = createUuid();
  await db.insert(userSessions).values({
    id: sessionId,
    tenantId: tenant.id,
    branchId: user.primaryBranchId ?? user.branchId ?? null,
    userId: user.id,
    sessionTokenHash: sha256(sessionId),
    authMethod: 'password_mfa',
    status: 'pending_mfa',
    issuedAt: new Date(),
    expiresAt: expiresAtFromNow(SESSION_TTL_SECONDS),
  });

  const roleClaims = await loadDatabaseRoles(tenant.id as TenantId, user.id as UserId);
  upsertMemorySession({
    sessionId,
    tenantId: tenant.id as TenantId,
    tenantSlug: tenant.slug,
    userId: user.id as UserId,
    email: user.email,
    displayName: user.displayName,
    roleLabel: roleClaims.roles[0] ?? user.userType,
    roles: roleClaims.roles,
    branchIds: toBranchIds([user.primaryBranchId, user.branchId, ...roleClaims.branchIds]),
    branchName: 'Konikkara HQ',
    mfaSecret: mfaFactor?.secretHash ?? '',
    source: 'database',
    status: 'pending_mfa',
    expiresAt: expiresAtFromNow(SESSION_TTL_SECONDS),
  });

  const result: AuthenticateUserResult = {
    sessionId,
    mfaRequired: true,
  };

  if (!mfaFactor?.secretHash) {
    return {
      ...result,
      mfaSetup: {
        message: 'TOTP factor is not configured for this user. Enroll MFA before completing sign-in.',
      },
    };
  }

  return result;
};

const loadSession = async (sessionId: string): Promise<AuthSessionRecord> => {
  const existing = sessions.get(sessionId);

  if (existing) {
    return existing;
  }

  if (isDatabaseConfigured()) {
    return buildDatabaseSession(sessionId);
  }

  throw new Error('Session not found');
};

const assertSessionUsable = (session: AuthSessionRecord): void => {
  if (session.status === 'revoked') {
    throw new Error('Session has been revoked');
  }

  if (session.expiresAt <= new Date()) {
    session.status = 'revoked';
    throw new Error('Session has expired');
  }
};

export const authenticateUser = async (input: AuthenticateUserInput): Promise<AuthenticateUserResult> => {
  if (isDatabaseConfigured()) {
    return authenticateDatabaseUser(input);
  }

  const bootstrapUser = findBootstrapUser(input.tenantSlug, input.email);

  if (!bootstrapUser) {
    throw new Error('Invalid tenant, email, or password');
  }

  return authenticateBootstrapUser(input, bootstrapUser);
};

/**
 * Returns the current authenticator code for a pending bootstrap (offline
 * demo) session so the sign-in demo does not require a physical
 * authenticator app. Never resolves for database-backed sessions, so this
 * is a no-op once real tenants are wired up (DATABASE_URL configured).
 */
export const getDemoAuthenticatorCode = (sessionId: string): string | null => {
  const session = sessions.get(sessionId);

  if (!session || session.source !== 'bootstrap' || session.status !== 'pending_mfa' || !session.mfaSecret) {
    return null;
  }

  return generateTotp(session.mfaSecret);
};

export const verifyMfa = async (input: VerifyMfaInput): Promise<VerifyMfaResult> => {
  const session = await loadSession(input.sessionId);
  assertSessionUsable(session);

  if (!session.mfaSecret) {
    throw new Error('TOTP factor is not configured for this user');
  }

  if (!verifyTotp(input.code, session.mfaSecret)) {
    throw new Error('Invalid authenticator code');
  }

  session.status = 'active';
  session.expiresAt = expiresAtFromNow(REFRESH_TOKEN_TTL_SECONDS);

  if (session.source === 'database') {
    await db
      .update(userSessions)
      .set({
        status: 'active',
        expiresAt: session.expiresAt,
      })
      .where(eq(userSessions.id, session.sessionId));
  }

  const issued = await issueTokenPair(sessionClaims(session), jwtIssuerOptions());

  return {
    ...issued,
    expiresIn: ACCESS_TOKEN_TTL_SECONDS,
    user: {
      id: session.userId,
      name: session.displayName,
      role: session.roleLabel,
      branch: session.branchName,
    },
  };
};

export const refresh = async (refreshToken: string): Promise<RefreshResult> => {
  const claims = await verifyToken(refreshToken, 'refresh', jwtOptions());

  if (claims.sessionId) {
    const session = await loadSession(claims.sessionId);
    assertSessionUsable(session);
  }

  const accessTokenExpiresAt = expiresAtFromNow(ACCESS_TOKEN_TTL_SECONDS);
  const accessToken = await signToken(
    {
      ...claims,
      tokenKind: 'access',
    },
    {
      ...jwtOptions(),
      accessTokenTtlSeconds: ACCESS_TOKEN_TTL_SECONDS,
      refreshTokenTtlSeconds: REFRESH_TOKEN_TTL_SECONDS,
    },
    accessTokenExpiresAt,
  );

  return {
    accessToken,
    accessTokenExpiresAt,
    expiresIn: ACCESS_TOKEN_TTL_SECONDS,
  };
};

export const logout = async (sessionId: string): Promise<void> => {
  const session = sessions.get(sessionId);

  if (session) {
    session.status = 'revoked';
  }

  if (isDatabaseConfigured() && isUuid(sessionId)) {
    await db
      .update(userSessions)
      .set({
        status: 'revoked',
        revokedAt: new Date(),
      })
      .where(eq(userSessions.id, sessionId));
  }
};

export const verifyAccessToken = (accessToken: string): Promise<AuthTokenClaims> =>
  verifyToken(accessToken, 'access', jwtOptions());
