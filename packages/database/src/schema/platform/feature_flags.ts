import { index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const featureFlags = pgTable(
  "feature_flags",
  {
    ...auditColumns(),
    key: varchar("key", { length: 160 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    description: varchar("description", { length: 500 }),
    domain: varchar("domain", { length: 80 }).notNull(),
    flagType: varchar("flag_type", { length: 40 }).notNull().default("boolean"),
    defaultValue: jsonb("default_value").$type<JsonRecord>().notNull().default({}),
    rolloutStrategy: jsonb("rollout_strategy").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    endsAt: timestamp("ends_at", { withTimezone: true }),
  },
  (table) => ({
    keyUnique: uniqueIndex("feature_flags_tenant_key_uidx").on(table.tenantId, table.key),
    tenantIdx: index("feature_flags_tenant_id_idx").on(table.tenantId),
    branchIdx: index("feature_flags_branch_id_idx").on(table.branchId),
    domainIdx: index("feature_flags_domain_idx").on(table.domain),
    statusIdx: index("feature_flags_status_idx").on(table.status),
    deletedAtIdx: index("feature_flags_deleted_at_idx").on(table.deletedAt),
  }),
);

export const featureFlagOverrides = pgTable(
  "feature_flag_overrides",
  {
    ...auditColumns(),
    featureFlagId: uuid("feature_flag_id").notNull(),
    scopeType: varchar("scope_type", { length: 60 }).notNull(),
    scopeId: uuid("scope_id"),
    overrideValue: jsonb("override_value").$type<JsonRecord>().notNull().default({}),
    reason: varchar("reason", { length: 500 }),
    priority: integer("priority").notNull().default(100),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    endsAt: timestamp("ends_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    overrideUnique: uniqueIndex("feature_flag_overrides_flag_scope_uidx").on(table.featureFlagId, table.scopeType, table.scopeId),
    tenantIdx: index("feature_flag_overrides_tenant_id_idx").on(table.tenantId),
    branchIdx: index("feature_flag_overrides_branch_id_idx").on(table.branchId),
    flagIdx: index("feature_flag_overrides_flag_id_idx").on(table.featureFlagId),
    scopeIdx: index("feature_flag_overrides_scope_idx").on(table.scopeType, table.scopeId),
    statusIdx: index("feature_flag_overrides_status_idx").on(table.status),
    deletedAtIdx: index("feature_flag_overrides_deleted_at_idx").on(table.deletedAt),
  }),
);

export const featureFlagEvaluations = pgTable(
  "feature_flag_evaluations",
  {
    ...auditColumns(),
    featureFlagId: uuid("feature_flag_id").notNull(),
    flagKey: varchar("flag_key", { length: 160 }).notNull(),
    subjectType: varchar("subject_type", { length: 60 }).notNull(),
    subjectId: uuid("subject_id"),
    evaluatedValue: jsonb("evaluated_value").$type<JsonRecord>().notNull().default({}),
    matchedRule: varchar("matched_rule", { length: 160 }),
    evaluationContext: jsonb("evaluation_context").$type<JsonRecord>().notNull().default({}),
    evaluatedAt: timestamp("evaluated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    tenantIdx: index("feature_flag_evaluations_tenant_id_idx").on(table.tenantId),
    branchIdx: index("feature_flag_evaluations_branch_id_idx").on(table.branchId),
    flagIdx: index("feature_flag_evaluations_flag_id_idx").on(table.featureFlagId),
    keyIdx: index("feature_flag_evaluations_flag_key_idx").on(table.flagKey),
    subjectIdx: index("feature_flag_evaluations_subject_idx").on(table.subjectType, table.subjectId),
    evaluatedAtIdx: index("feature_flag_evaluations_evaluated_at_idx").on(table.evaluatedAt),
    deletedAtIdx: index("feature_flag_evaluations_deleted_at_idx").on(table.deletedAt),
  }),
);
