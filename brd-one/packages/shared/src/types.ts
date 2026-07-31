import type { BranchId, TenantId, UserId } from "./ids.js";

export type Ok<T> = {
  readonly ok: true;
  readonly value: T;
};

export type Err<E = Error> = {
  readonly ok: false;
  readonly error: E;
};

export type Result<T, E = Error> = Ok<T> | Err<E>;

export const ok = <T>(value: T): Ok<T> => ({ ok: true, value });

export const err = <E = Error>(error: E): Err<E> => ({ ok: false, error });

export type SortDirection = "asc" | "desc";

export type PaginatedRequest = {
  readonly page: number;
  readonly pageSize: number;
  readonly sortBy?: string;
  readonly sortDirection?: SortDirection;
};

export type PaginatedResponse<T> = {
  readonly items: readonly T[];
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
  readonly hasNextPage: boolean;
  readonly hasPreviousPage: boolean;
};

export const createPaginatedResponse = <T>(
  items: readonly T[],
  request: PaginatedRequest,
  totalItems: number,
): PaginatedResponse<T> => {
  const totalPages = Math.max(1, Math.ceil(totalItems / request.pageSize));

  return {
    items,
    page: request.page,
    pageSize: request.pageSize,
    totalItems,
    totalPages,
    hasNextPage: request.page < totalPages,
    hasPreviousPage: request.page > 1,
  };
};

export type TenantContext = {
  readonly tenantId: TenantId;
  readonly branchId?: BranchId;
  readonly permittedBranchIds: readonly BranchId[];
};

export type RequestContext = TenantContext & {
  readonly requestId: string;
  readonly correlationId: string;
  readonly actorId?: UserId;
  readonly roles: readonly string[];
  readonly permissions: readonly string[];
  readonly locale?: string;
  readonly ipAddress?: string;
  readonly userAgent?: string;
};
