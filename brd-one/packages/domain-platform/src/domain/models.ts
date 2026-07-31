import type { BranchId, PaginatedRequest, TenantId, Uuid } from "@brd-one/shared";

export type PlatformEntityKind =
  | "Tenant"
  | "Organization"
  | "User"
  | "Role"
  | "Audit"
  | "Notification"
  | "Document"
  | "ActivityTimeline"
  | "Search";

export type PlatformEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type ListQuery = PaginatedRequest & {
  readonly search?: string;
  readonly status?: string;
};

export type TenantEntity = PlatformEntity & {
  readonly code: string;
  readonly name: string;
  readonly countryCode: string;
  readonly status: string;
};

export type OrganizationEntity = PlatformEntity & {
  readonly code: string;
  readonly name: string;
  readonly organizationType: string;
  readonly parentOrganizationId: Uuid | null;
  readonly status: string;
};

export type UserEntity = PlatformEntity & {
  readonly email: string;
  readonly displayName: string;
  readonly roles: readonly string[];
  readonly branchIds: readonly BranchId[];
  readonly status: string;
};

export type RoleEntity = PlatformEntity & {
  readonly code: string;
  readonly name: string;
  readonly permissions: readonly string[];
  readonly status: string;
};

export type AuditEntity = PlatformEntity & {
  readonly action: string;
  readonly entityType: string;
  readonly entityId: Uuid | null;
  readonly actorUserId: Uuid | null;
  readonly outcome: string;
  readonly details: Record<string, unknown>;
};

export type NotificationEntity = PlatformEntity & {
  readonly channel: string;
  readonly recipient: string;
  readonly subject: string;
  readonly body: string;
  readonly status: string;
};

export type DocumentEntity = PlatformEntity & {
  readonly fileName: string;
  readonly mimeType: string;
  readonly objectKey: string;
  readonly sizeBytes: number;
  readonly status: string;
};

export type ActivityTimelineEntity = PlatformEntity & {
  readonly subjectType: string;
  readonly subjectId: Uuid;
  readonly activityType: string;
  readonly message: string;
  readonly metadata: Record<string, unknown>;
};

export type SearchEntity = PlatformEntity & {
  readonly indexName: string;
  readonly documentId: string;
  readonly title: string;
  readonly body: string;
  readonly metadata: Record<string, unknown>;
};
