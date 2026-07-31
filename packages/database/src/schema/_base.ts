import { sql } from 'drizzle-orm';
import { integer, jsonb, timestamp, uuid } from 'drizzle-orm/pg-core';

export type JsonRecord = Record<string, unknown>;

export function tenantColumns() {
  return {
    tenantId: uuid('tenant_id').notNull(),
    branchId: uuid('branch_id'),
  };
}

export function softDeleteColumns() {
  return {
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  };
}

export function auditColumns() {
  return {
    id: uuid('id').defaultRandom().primaryKey(),
    ...tenantColumns(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    ...softDeleteColumns(),
    createdBy: uuid('created_by'),
    updatedBy: uuid('updated_by'),
    version: integer('version').default(1).notNull(),
    metadata: jsonb('metadata')
      .$type<JsonRecord>()
      .default(sql`'{}'::jsonb`)
      .notNull(),
  };
}
