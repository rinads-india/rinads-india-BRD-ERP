import type { BranchId, RequestContext, TenantId, UserId } from "@brd-one/shared";

export type SessionStatus = "active" | "revoked" | "expired";

export type AuthSession = {
  readonly sessionId: string;
  readonly tenantId: TenantId;
  readonly userId: UserId;
  readonly branchIds: readonly BranchId[];
  readonly refreshTokenHash: string;
  readonly status: SessionStatus;
  readonly issuedAt: Date;
  readonly expiresAt: Date;
  readonly revokedAt?: Date;
  readonly ipAddress?: string;
  readonly userAgent?: string;
  readonly deviceId?: string;
};

export type CreateSessionInput = {
  readonly tenantId: TenantId;
  readonly userId: UserId;
  readonly branchIds: readonly BranchId[];
  readonly refreshTokenHash: string;
  readonly expiresAt: Date;
  readonly ipAddress?: string;
  readonly userAgent?: string;
  readonly deviceId?: string;
};

export type RotateSessionInput = {
  readonly sessionId: string;
  readonly refreshTokenHash: string;
  readonly expiresAt: Date;
};

export type RevokeSessionInput = {
  readonly sessionId: string;
  readonly reason: "logout" | "rotation" | "compromise" | "admin" | "expired";
};

export interface SessionService {
  createSession(context: RequestContext, input: CreateSessionInput): Promise<AuthSession>;
  rotateSession(context: RequestContext, input: RotateSessionInput): Promise<AuthSession>;
  revokeSession(context: RequestContext, input: RevokeSessionInput): Promise<AuthSession>;
  getActiveSession(context: RequestContext, sessionId: string): Promise<AuthSession | null>;
}
