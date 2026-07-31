import type { PaginatedResponse, TenantContext, Uuid } from "@brd-one/shared";

import type {
  ActivityTimelineEntity,
  AuditEntity,
  DocumentEntity,
  ListQuery,
  NotificationEntity,
  OrganizationEntity,
  RoleEntity,
  SearchEntity,
  TenantEntity,
  UserEntity,
} from "./models.js";

export interface PlatformRepository<TEntity, TCreate, TUpdate> {
  create(context: TenantContext, input: TCreate): Promise<TEntity>;
  update(context: TenantContext, id: Uuid, input: TUpdate): Promise<TEntity>;
  list(context: TenantContext, query: ListQuery): Promise<PaginatedResponse<TEntity>>;
}

export interface TenantRepository extends PlatformRepository<TenantEntity, unknown, unknown> {}
export interface OrganizationRepository extends PlatformRepository<OrganizationEntity, unknown, unknown> {}
export interface UserRepository extends PlatformRepository<UserEntity, unknown, unknown> {}
export interface RoleRepository extends PlatformRepository<RoleEntity, unknown, unknown> {}
export interface AuditRepository extends PlatformRepository<AuditEntity, unknown, unknown> {}
export interface NotificationRepository extends PlatformRepository<NotificationEntity, unknown, unknown> {}
export interface DocumentRepository extends PlatformRepository<DocumentEntity, unknown, unknown> {}
export interface ActivityTimelineRepository extends PlatformRepository<ActivityTimelineEntity, unknown, unknown> {}
export interface SearchRepository extends PlatformRepository<SearchEntity, unknown, unknown> {}
