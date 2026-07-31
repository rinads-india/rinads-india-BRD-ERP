import type { EventBus } from "@brd-one/events";
import {
  createUuid,
  type AggregateId,
  type PaginatedResponse,
  type TenantContext,
  type Uuid,
} from "@brd-one/shared";
import type { z } from "zod";

import type {
  ActivityTimelineEntity,
  AuditEntity,
  DocumentEntity,
  ListQuery,
  NotificationEntity,
  OrganizationEntity,
  PlatformEntity,
  PlatformEntityKind,
  RoleEntity,
  SearchEntity,
  TenantEntity,
  UserEntity,
} from "../domain/models.js";
import type {
  ActivityTimelineRepository,
  AuditRepository,
  DocumentRepository,
  NotificationRepository,
  OrganizationRepository,
  PlatformRepository,
  RoleRepository,
  SearchRepository,
  TenantRepository,
  UserRepository,
} from "../domain/repositories.js";
import {
  activityTimelineCreateSchema,
  activityTimelineUpdateSchema,
  auditCreateSchema,
  auditUpdateSchema,
  documentCreateSchema,
  documentUpdateSchema,
  notificationCreateSchema,
  notificationUpdateSchema,
  organizationCreateSchema,
  organizationUpdateSchema,
  roleCreateSchema,
  roleUpdateSchema,
  searchCreateSchema,
  searchUpdateSchema,
  tenantCreateSchema,
  tenantUpdateSchema,
  userCreateSchema,
  userUpdateSchema,
  type ActivityTimelineCreateInput,
  type ActivityTimelineUpdateInput,
  type AuditCreateInput,
  type AuditUpdateInput,
  type DocumentCreateInput,
  type DocumentUpdateInput,
  type NotificationCreateInput,
  type NotificationUpdateInput,
  type OrganizationCreateInput,
  type OrganizationUpdateInput,
  type RoleCreateInput,
  type RoleUpdateInput,
  type SearchCreateInput,
  type SearchUpdateInput,
  type TenantCreateInput,
  type TenantUpdateInput,
  type UserCreateInput,
  type UserUpdateInput,
} from "./schemas.js";

type ServiceSchemas<TCreate, TUpdate> = {
  readonly create: z.ZodType<TCreate>;
  readonly update: z.ZodType<TUpdate>;
};

export class CrudApplicationService<TEntity extends PlatformEntity, TCreate, TUpdate> {
  private readonly entityKind: PlatformEntityKind;
  private readonly repository: PlatformRepository<TEntity, TCreate, TUpdate>;
  private readonly schemas: ServiceSchemas<TCreate, TUpdate>;
  private readonly eventBus: EventBus | undefined;

  constructor(
    entityKind: PlatformEntityKind,
    repository: PlatformRepository<TEntity, TCreate, TUpdate>,
    schemas: ServiceSchemas<TCreate, TUpdate>,
    eventBus?: EventBus,
  ) {
    this.entityKind = entityKind;
    this.repository = repository;
    this.schemas = schemas;
    this.eventBus = eventBus;
  }

  async create(context: TenantContext, input: TCreate): Promise<TEntity> {
    const parsed = this.schemas.create.parse(input);
    const entity = await this.repository.create(context, parsed);
    await this.emit(context, entity, `${this.entityKind}Created`, { input: parsed });
    return entity;
  }

  async update(context: TenantContext, id: Uuid, input: TUpdate): Promise<TEntity> {
    const parsed = this.schemas.update.parse(input);
    const entity = await this.repository.update(context, id, parsed);
    await this.emit(context, entity, `${this.entityKind}Updated`, { id, input: parsed });
    return entity;
  }

  list(context: TenantContext, query: ListQuery): Promise<PaginatedResponse<TEntity>> {
    return this.repository.list(context, normalizeListQuery(query));
  }

  private async emit(context: TenantContext, entity: TEntity, eventName: string, payload: Record<string, unknown>): Promise<void> {
    if (!this.eventBus) {
      return;
    }

    await this.eventBus.publish({
      eventId: createUuid(),
      eventName,
      aggregateType: this.entityKind,
      aggregateId: entity.id as AggregateId,
      tenantId: context.tenantId,
      branchId: context.branchId ?? null,
      occurredAt: new Date(),
      actorId: null,
      correlationId: createUuid(),
      causationId: null,
      payload: {
        entityId: entity.id,
        ...payload,
      },
      schemaVersion: 1,
    });
  }
}

const normalizeListQuery = (query: ListQuery): ListQuery => ({
  ...query,
  page: Math.max(1, query.page),
  pageSize: Math.min(200, Math.max(1, query.pageSize)),
});

export class TenantService extends CrudApplicationService<TenantEntity, TenantCreateInput, TenantUpdateInput> {
  constructor(repository: TenantRepository, eventBus?: EventBus) {
    super("Tenant", repository as PlatformRepository<TenantEntity, TenantCreateInput, TenantUpdateInput>, {
      create: tenantCreateSchema,
      update: tenantUpdateSchema,
    }, eventBus);
  }
}

export class OrganizationService extends CrudApplicationService<OrganizationEntity, OrganizationCreateInput, OrganizationUpdateInput> {
  constructor(repository: OrganizationRepository, eventBus?: EventBus) {
    super("Organization", repository as PlatformRepository<OrganizationEntity, OrganizationCreateInput, OrganizationUpdateInput>, {
      create: organizationCreateSchema,
      update: organizationUpdateSchema,
    }, eventBus);
  }
}

export class UserService extends CrudApplicationService<UserEntity, UserCreateInput, UserUpdateInput> {
  constructor(repository: UserRepository, eventBus?: EventBus) {
    super("User", repository as PlatformRepository<UserEntity, UserCreateInput, UserUpdateInput>, {
      create: userCreateSchema,
      update: userUpdateSchema,
    }, eventBus);
  }
}

export class RoleService extends CrudApplicationService<RoleEntity, RoleCreateInput, RoleUpdateInput> {
  constructor(repository: RoleRepository, eventBus?: EventBus) {
    super("Role", repository as PlatformRepository<RoleEntity, RoleCreateInput, RoleUpdateInput>, {
      create: roleCreateSchema,
      update: roleUpdateSchema,
    }, eventBus);
  }
}

export class AuditService extends CrudApplicationService<AuditEntity, AuditCreateInput, AuditUpdateInput> {
  constructor(repository: AuditRepository, eventBus?: EventBus) {
    super("Audit", repository as PlatformRepository<AuditEntity, AuditCreateInput, AuditUpdateInput>, {
      create: auditCreateSchema,
      update: auditUpdateSchema,
    }, eventBus);
  }
}

export class NotificationService extends CrudApplicationService<NotificationEntity, NotificationCreateInput, NotificationUpdateInput> {
  constructor(repository: NotificationRepository, eventBus?: EventBus) {
    super("Notification", repository as PlatformRepository<NotificationEntity, NotificationCreateInput, NotificationUpdateInput>, {
      create: notificationCreateSchema,
      update: notificationUpdateSchema,
    }, eventBus);
  }
}

export class DocumentService extends CrudApplicationService<DocumentEntity, DocumentCreateInput, DocumentUpdateInput> {
  constructor(repository: DocumentRepository, eventBus?: EventBus) {
    super("Document", repository as PlatformRepository<DocumentEntity, DocumentCreateInput, DocumentUpdateInput>, {
      create: documentCreateSchema,
      update: documentUpdateSchema,
    }, eventBus);
  }
}

export class ActivityTimelineService extends CrudApplicationService<
  ActivityTimelineEntity,
  ActivityTimelineCreateInput,
  ActivityTimelineUpdateInput
> {
  constructor(repository: ActivityTimelineRepository, eventBus?: EventBus) {
    super("ActivityTimeline", repository as PlatformRepository<ActivityTimelineEntity, ActivityTimelineCreateInput, ActivityTimelineUpdateInput>, {
      create: activityTimelineCreateSchema,
      update: activityTimelineUpdateSchema,
    }, eventBus);
  }
}

export class SearchService extends CrudApplicationService<SearchEntity, SearchCreateInput, SearchUpdateInput> {
  constructor(repository: SearchRepository, eventBus?: EventBus) {
    super("Search", repository as PlatformRepository<SearchEntity, SearchCreateInput, SearchUpdateInput>, {
      create: searchCreateSchema,
      update: searchUpdateSchema,
    }, eventBus);
  }
}
