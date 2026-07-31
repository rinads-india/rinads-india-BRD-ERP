import { sql } from 'drizzle-orm';
import { index, jsonb, numeric, pgTable, varchar } from 'drizzle-orm/pg-core';

import { auditColumns, type JsonRecord } from '../_base.js';

type IndexBuilder = (table: Record<string, any>) => Record<string, any>;
type AuditColumns = ReturnType<typeof auditColumns>;

export const procurementTable = <TColumns extends Record<string, any>>(
  name: string,
  prefix: string,
  columns: TColumns,
  indexes?: IndexBuilder,
): any => {
  const auditedColumns = auditColumns();
  const statusColumn = varchar('status', { length: 32 }).default('active').notNull();
  const allColumns: AuditColumns & TColumns & { status: typeof statusColumn } = {
    ...auditedColumns,
    ...columns,
    status: statusColumn,
  };

  return pgTable(name, allColumns, (table) => ({
    tenantIdx: index(`${prefix}_tenant_idx`).on(table.tenantId, table.branchId),
    statusIdx: index(`${prefix}_status_idx`).on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index(`${prefix}_deleted_idx`).on(table.deletedAt),
    ...(indexes?.(table) ?? {}),
  }));
};

export const amount = (name: string) =>
  numeric(name, { precision: 14, scale: 2 }).default('0').notNull();

export const quantity = (name: string) =>
  numeric(name, { precision: 14, scale: 3 }).default('0').notNull();

export const rate = (name: string) =>
  numeric(name, { precision: 7, scale: 4 }).default('0').notNull();

export const jsonRecord = (name: string) =>
  jsonb(name)
    .$type<JsonRecord>()
    .default(sql`'{}'::jsonb`)
    .notNull();
