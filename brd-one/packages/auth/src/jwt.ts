import { jwtVerify, SignJWT, type JWTPayload } from "jose";
import { z } from "zod";

import { branchIdSchema, tenantIdSchema, userIdSchema, type BranchId, type TenantId, type UserId } from "@brd-one/shared";

export type TokenKind = "access" | "refresh";

export type AuthTokenClaims = {
  readonly tokenKind: TokenKind;
  readonly tenantId: TenantId;
  readonly userId: UserId;
  readonly roles: readonly string[];
  readonly branchIds: readonly BranchId[];
  readonly sessionId?: string;
};

export type IssuedTokenPair = {
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly accessTokenExpiresAt: Date;
  readonly refreshTokenExpiresAt: Date;
};

export type JwtIssuerOptions = {
  readonly secret: string | Uint8Array;
  readonly issuer: string;
  readonly audience: string;
  readonly accessTokenTtlSeconds: number;
  readonly refreshTokenTtlSeconds: number;
};

export type IssueTokenPairInput = Omit<AuthTokenClaims, "tokenKind">;

const tokenPayloadSchema = z.object({
  token_kind: z.enum(["access", "refresh"]),
  tenant_id: tenantIdSchema,
  user_id: userIdSchema,
  roles: z.array(z.string().min(1)),
  branch_ids: z.array(branchIdSchema),
  session_id: z.string().min(1).optional(),
});

export const encodeJwtSecret = (secret: string | Uint8Array): Uint8Array =>
  typeof secret === "string" ? new TextEncoder().encode(secret) : secret;

export const issueTokenPair = async (input: IssueTokenPairInput, options: JwtIssuerOptions): Promise<IssuedTokenPair> => {
  const accessTokenExpiresAt = new Date(Date.now() + options.accessTokenTtlSeconds * 1000);
  const refreshTokenExpiresAt = new Date(Date.now() + options.refreshTokenTtlSeconds * 1000);

  const [accessToken, refreshToken] = await Promise.all([
    signToken({ ...input, tokenKind: "access" }, options, accessTokenExpiresAt),
    signToken({ ...input, tokenKind: "refresh" }, options, refreshTokenExpiresAt),
  ]);

  return {
    accessToken,
    refreshToken,
    accessTokenExpiresAt,
    refreshTokenExpiresAt,
  };
};

export const signToken = async (
  claims: AuthTokenClaims,
  options: JwtIssuerOptions,
  expiresAt: Date,
): Promise<string> => {
  const payload: JWTPayload = {
    token_kind: claims.tokenKind,
    tenant_id: claims.tenantId,
    user_id: claims.userId,
    roles: [...claims.roles],
    branch_ids: [...claims.branchIds],
    session_id: claims.sessionId,
  };

  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(options.issuer)
    .setAudience(options.audience)
    .setExpirationTime(expiresAt)
    .sign(encodeJwtSecret(options.secret));
};

export const verifyToken = async (
  token: string,
  expectedKind: TokenKind,
  options: Pick<JwtIssuerOptions, "secret" | "issuer" | "audience">,
): Promise<AuthTokenClaims> => {
  const verified = await jwtVerify(token, encodeJwtSecret(options.secret), {
    issuer: options.issuer,
    audience: options.audience,
  });
  const payload = tokenPayloadSchema.parse(verified.payload);

  if (payload.token_kind !== expectedKind) {
    throw new Error(`Expected ${expectedKind} token but received ${payload.token_kind} token`);
  }

  const claims: AuthTokenClaims = {
    tokenKind: payload.token_kind,
    tenantId: payload.tenant_id,
    userId: payload.user_id,
    roles: payload.roles,
    branchIds: payload.branch_ids,
  };
  if (payload.session_id) {
    return { ...claims, sessionId: payload.session_id };
  }

  return claims;
};
