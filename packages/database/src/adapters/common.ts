import { and, eq, isNull, type AnyColumn, type SQL } from "drizzle-orm";
import type { BranchId, TenantContext, TenantId, Uuid } from "@brd-one/shared";

export class UnsupportedRepositoryOperationError extends Error {
  constructor(repositoryName: string, operationName: string, reason: string) {
    super(`${repositoryName}.${operationName} is not supported by the Drizzle adapter: ${reason}`);
    this.name = "UnsupportedRepositoryOperationError";
  }
}

export type PersistedEntity = {
  readonly id: string;
  readonly tenantId: string;
  readonly branchId: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type DomainEntityView = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly status: string;
  readonly code: string | null;
  readonly attributes: Record<string, unknown>;
};

type TenantScopedTable = {
  readonly tenantId: AnyColumn;
  readonly branchId: AnyColumn;
  readonly deletedAt: AnyColumn;
};

export function tenantScopedConditions(
  table: TenantScopedTable,
  context: TenantContext,
): SQL[] {
  const conditions = [
    eq(table.tenantId, context.tenantId),
    isNull(table.deletedAt),
  ];

  if (context.branchId) {
    conditions.push(eq(table.branchId, context.branchId));
  }

  return conditions;
}

export function tenantScopedWhere(table: TenantScopedTable, context: TenantContext): SQL | undefined {
  return and(...tenantScopedConditions(table, context));
}

export function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function asNullableDateOnly(value: Date | null | undefined): string | null {
  return value ? value.toISOString().slice(0, 10) : null;
}

export function asDateOnly(value: Date = new Date()): string {
  return value.toISOString().slice(0, 10);
}

export function paiseToDecimalRupees(paise: bigint | number | string | undefined): string {
  const normalized = typeof paise === "bigint" ? paise : BigInt(paise ?? 0);
  const sign = normalized < 0n ? "-" : "";
  const absolute = normalized < 0n ? -normalized : normalized;
  const rupees = absolute / 100n;
  const cents = absolute % 100n;

  return `${sign}${rupees.toString()}.${cents.toString().padStart(2, "0")}`;
}

export function makeBusinessNumber(prefix: string): string {
  const now = new Date();
  const datePart = now.toISOString().slice(2, 10).replaceAll("-", "");
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();

  return `${prefix}-${datePart}-${randomPart}`;
}

export function toDomainEntity<T extends DomainEntityView>(
  row: PersistedEntity,
  status: string,
  code: string | null,
  attributes: Record<string, unknown>,
): T {
  return {
    id: row.id as Uuid,
    tenantId: row.tenantId as TenantId,
    branchId: row.branchId as BranchId | null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    status,
    code,
    attributes,
  } as T;
}

export function requireRow<T>(row: T | undefined, description: string): T {
  if (!row) {
    throw new Error(`${description} was not found`);
  }

  return row;
}
