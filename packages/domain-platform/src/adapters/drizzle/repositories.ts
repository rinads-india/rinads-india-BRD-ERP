import {
  NotFoundError,
  createPaginatedResponse,
  type PaginatedResponse,
  type TenantContext,
  type Uuid,
} from "@brd-one/shared";

import type { ListQuery, PlatformEntity } from "../../domain/models.js";
import type { PlatformRepository } from "../../domain/repositories.js";

export type SqlTableName =
  | "tenants"
  | "companies"
  | "users"
  | "roles"
  | "audit_logs"
  | "notifications"
  | "documents"
  | "activity_timeline"
  | "search_documents";

export type SqlListResult<TEntity> = {
  readonly rows: readonly TEntity[];
  readonly total: number;
};

export interface DrizzleLikePlatformDatabase {
  insertReturning<TEntity>(tableName: SqlTableName, values: Record<string, unknown>): Promise<TEntity>;
  updateReturning<TEntity>(
    tableName: SqlTableName,
    id: Uuid,
    tenantId: string,
    values: Record<string, unknown>,
  ): Promise<TEntity | null>;
  list<TEntity>(
    tableName: SqlTableName,
    filter: {
      readonly tenantId: string;
      readonly branchId: string | null;
      readonly search?: string;
      readonly status?: string;
      readonly limit: number;
      readonly offset: number;
      readonly sortBy?: string;
      readonly sortDirection?: "asc" | "desc";
    },
  ): Promise<SqlListResult<TEntity>>;
}

export class DrizzlePlatformRepository<TEntity extends PlatformEntity, TCreate extends Record<string, unknown>, TUpdate extends Record<string, unknown>>
  implements PlatformRepository<TEntity, TCreate, TUpdate>
{
  private readonly db: DrizzleLikePlatformDatabase;
  private readonly tableName: SqlTableName;

  constructor(db: DrizzleLikePlatformDatabase, tableName: SqlTableName) {
    this.db = db;
    this.tableName = tableName;
  }

  create(context: TenantContext, input: TCreate): Promise<TEntity> {
    return this.db.insertReturning<TEntity>(this.tableName, {
      ...input,
      tenantId: context.tenantId,
      branchId: context.branchId ?? null,
    });
  }

  async update(context: TenantContext, id: Uuid, input: TUpdate): Promise<TEntity> {
    const entity = await this.db.updateReturning<TEntity>(this.tableName, id, context.tenantId, {
      ...input,
      updatedAt: new Date(),
    });
    if (!entity) {
      throw new NotFoundError(`Record not found in ${this.tableName}: ${id}`);
    }
    return entity;
  }

  async list(context: TenantContext, query: ListQuery): Promise<PaginatedResponse<TEntity>> {
    const limit = query.pageSize;
    const offset = (query.page - 1) * query.pageSize;
    let filter: Parameters<DrizzleLikePlatformDatabase["list"]>[1] = {
      tenantId: String(context.tenantId),
      branchId: context.branchId ?? null,
      limit,
      offset,
    };
    if (query.search !== undefined) {
      filter = { ...filter, search: query.search };
    }
    if (query.status !== undefined) {
      filter = { ...filter, status: query.status };
    }
    if (query.sortBy !== undefined) {
      filter = { ...filter, sortBy: query.sortBy };
    }
    if (query.sortDirection !== undefined) {
      filter = { ...filter, sortDirection: query.sortDirection };
    }

    const result = await this.db.list<TEntity>(this.tableName, filter);

    return createPaginatedResponse(result.rows, query, result.total);
  }
}

export const createDrizzlePlatformRepository = <
  TEntity extends PlatformEntity,
  TCreate extends Record<string, unknown>,
  TUpdate extends Record<string, unknown>,
>(
  db: DrizzleLikePlatformDatabase,
  tableName: SqlTableName,
): DrizzlePlatformRepository<TEntity, TCreate, TUpdate> => new DrizzlePlatformRepository(db, tableName);
