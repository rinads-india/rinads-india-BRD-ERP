import { boolean, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const abacPolicies = pgTable(
  "abac_policies",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    domain: varchar("domain", { length: 80 }).notNull(),
    resourceType: varchar("resource_type", { length: 100 }).notNull(),
    action: varchar("action", { length: 80 }).notNull(),
    effect: varchar("effect", { length: 20 }).notNull().default("allow"),
    priority: integer("priority").notNull().default(100),
    expression: jsonb("expression").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("abac_policies_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("abac_policies_tenant_id_idx").on(table.tenantId),
    branchIdx: index("abac_policies_branch_id_idx").on(table.branchId),
    resourceActionIdx: index("abac_policies_resource_action_idx").on(table.resourceType, table.action),
    statusIdx: index("abac_policies_status_idx").on(table.status),
    deletedAtIdx: index("abac_policies_deleted_at_idx").on(table.deletedAt),
  }),
);

export const abacAttributes = pgTable(
  "abac_attributes",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    attributeType: varchar("attribute_type", { length: 60 }).notNull(),
    sourceType: varchar("source_type", { length: 60 }).notNull(),
    sourcePath: varchar("source_path", { length: 240 }).notNull(),
    dataType: varchar("data_type", { length: 40 }).notNull(),
    isSensitive: boolean("is_sensitive").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("abac_attributes_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("abac_attributes_tenant_id_idx").on(table.tenantId),
    branchIdx: index("abac_attributes_branch_id_idx").on(table.branchId),
    typeIdx: index("abac_attributes_attribute_type_idx").on(table.attributeType),
    statusIdx: index("abac_attributes_status_idx").on(table.status),
    deletedAtIdx: index("abac_attributes_deleted_at_idx").on(table.deletedAt),
  }),
);

export const abacPolicyBindings = pgTable(
  "abac_policy_bindings",
  {
    ...auditColumns(),
    policyId: uuid("policy_id").notNull(),
    principalType: varchar("principal_type", { length: 60 }).notNull(),
    principalId: uuid("principal_id"),
    scopeType: varchar("scope_type", { length: 60 }).notNull().default("tenant"),
    scopeId: uuid("scope_id"),
    condition: jsonb("condition").$type<JsonRecord>().notNull().default({}),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    endsAt: timestamp("ends_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    bindingUnique: uniqueIndex("abac_policy_bindings_policy_principal_scope_uidx").on(table.policyId, table.principalType, table.principalId, table.scopeType, table.scopeId),
    tenantIdx: index("abac_policy_bindings_tenant_id_idx").on(table.tenantId),
    branchIdx: index("abac_policy_bindings_branch_id_idx").on(table.branchId),
    policyIdx: index("abac_policy_bindings_policy_id_idx").on(table.policyId),
    principalIdx: index("abac_policy_bindings_principal_idx").on(table.principalType, table.principalId),
    statusIdx: index("abac_policy_bindings_status_idx").on(table.status),
    deletedAtIdx: index("abac_policy_bindings_deleted_at_idx").on(table.deletedAt),
  }),
);

export const resourceAttributes = pgTable(
  "resource_attributes",
  {
    ...auditColumns(),
    resourceType: varchar("resource_type", { length: 100 }).notNull(),
    resourceId: uuid("resource_id").notNull(),
    attributeCode: varchar("attribute_code", { length: 120 }).notNull(),
    attributeValue: jsonb("attribute_value").$type<JsonRecord>().notNull().default({}),
    source: varchar("source", { length: 80 }).notNull().default("system"),
    capturedAt: timestamp("captured_at", { withTimezone: true }).notNull().defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
  },
  (table) => ({
    attributeUnique: uniqueIndex("resource_attributes_resource_attribute_uidx").on(table.tenantId, table.resourceType, table.resourceId, table.attributeCode),
    tenantIdx: index("resource_attributes_tenant_id_idx").on(table.tenantId),
    branchIdx: index("resource_attributes_branch_id_idx").on(table.branchId),
    resourceIdx: index("resource_attributes_resource_idx").on(table.resourceType, table.resourceId),
    attributeIdx: index("resource_attributes_attribute_code_idx").on(table.attributeCode),
    deletedAtIdx: index("resource_attributes_deleted_at_idx").on(table.deletedAt),
  }),
);
