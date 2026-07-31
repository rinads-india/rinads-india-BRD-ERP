import { boolean, index, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const systemConfigs = pgTable(
  "system_configs",
  {
    ...auditColumns(),
    category: varchar("category", { length: 80 }).notNull(),
    key: varchar("key", { length: 160 }).notNull(),
    value: jsonb("value").$type<JsonRecord>().notNull().default({}),
    valueType: varchar("value_type", { length: 40 }).notNull().default("json"),
    description: varchar("description", { length: 500 }),
    isSecret: boolean("is_secret").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    effectiveFrom: timestamp("effective_from", { withTimezone: true }),
  },
  (table) => ({
    keyUnique: uniqueIndex("system_configs_category_key_uidx").on(table.category, table.key),
    tenantIdx: index("system_configs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("system_configs_branch_id_idx").on(table.branchId),
    categoryIdx: index("system_configs_category_idx").on(table.category),
    statusIdx: index("system_configs_status_idx").on(table.status),
    deletedAtIdx: index("system_configs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const tenantConfigs = pgTable(
  "tenant_configs",
  {
    ...auditColumns(),
    category: varchar("category", { length: 80 }).notNull(),
    key: varchar("key", { length: 160 }).notNull(),
    value: jsonb("value").$type<JsonRecord>().notNull().default({}),
    valueType: varchar("value_type", { length: 40 }).notNull().default("json"),
    source: varchar("source", { length: 80 }).notNull().default("admin"),
    isLocked: boolean("is_locked").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    effectiveFrom: timestamp("effective_from", { withTimezone: true }),
  },
  (table) => ({
    keyUnique: uniqueIndex("tenant_configs_tenant_category_key_uidx").on(table.tenantId, table.category, table.key),
    tenantIdx: index("tenant_configs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tenant_configs_branch_id_idx").on(table.branchId),
    categoryIdx: index("tenant_configs_category_idx").on(table.category),
    statusIdx: index("tenant_configs_status_idx").on(table.status),
    deletedAtIdx: index("tenant_configs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const branchConfigs = pgTable(
  "branch_configs",
  {
    ...auditColumns(),
    branchRefId: uuid("branch_ref_id").notNull(),
    category: varchar("category", { length: 80 }).notNull(),
    key: varchar("key", { length: 160 }).notNull(),
    value: jsonb("value").$type<JsonRecord>().notNull().default({}),
    valueType: varchar("value_type", { length: 40 }).notNull().default("json"),
    source: varchar("source", { length: 80 }).notNull().default("branch_admin"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    effectiveFrom: timestamp("effective_from", { withTimezone: true }),
  },
  (table) => ({
    keyUnique: uniqueIndex("branch_configs_tenant_branch_category_key_uidx").on(table.tenantId, table.branchRefId, table.category, table.key),
    tenantIdx: index("branch_configs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("branch_configs_branch_id_idx").on(table.branchId),
    branchRefIdx: index("branch_configs_branch_ref_id_idx").on(table.branchRefId),
    categoryIdx: index("branch_configs_category_idx").on(table.category),
    statusIdx: index("branch_configs_status_idx").on(table.status),
    deletedAtIdx: index("branch_configs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const configHistory = pgTable(
  "config_history",
  {
    ...auditColumns(),
    configScope: varchar("config_scope", { length: 60 }).notNull(),
    configRecordId: uuid("config_record_id").notNull(),
    category: varchar("category", { length: 80 }).notNull(),
    key: varchar("key", { length: 160 }).notNull(),
    oldValue: jsonb("old_value").$type<JsonRecord>().notNull().default({}),
    newValue: jsonb("new_value").$type<JsonRecord>().notNull().default({}),
    changeReason: varchar("change_reason", { length: 500 }),
    changedAt: timestamp("changed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    tenantIdx: index("config_history_tenant_id_idx").on(table.tenantId),
    branchIdx: index("config_history_branch_id_idx").on(table.branchId),
    recordIdx: index("config_history_record_idx").on(table.configScope, table.configRecordId),
    categoryKeyIdx: index("config_history_category_key_idx").on(table.category, table.key),
    changedAtIdx: index("config_history_changed_at_idx").on(table.changedAt),
    deletedAtIdx: index("config_history_deleted_at_idx").on(table.deletedAt),
  }),
);
