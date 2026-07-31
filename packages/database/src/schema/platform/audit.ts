import { index, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const auditLogs = pgTable(
  "audit_logs",
  {
    ...auditColumns(),
    actorUserId: uuid("actor_user_id"),
    action: varchar("action", { length: 120 }).notNull(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id"),
    entityBusinessKey: varchar("entity_business_key", { length: 180 }),
    source: varchar("source", { length: 80 }).notNull().default("application"),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: varchar("user_agent", { length: 500 }),
    correlationId: uuid("correlation_id"),
    outcome: varchar("outcome", { length: 40 }).notNull().default("success"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    tenantIdx: index("audit_logs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("audit_logs_branch_id_idx").on(table.branchId),
    actorIdx: index("audit_logs_actor_user_id_idx").on(table.actorUserId),
    entityIdx: index("audit_logs_entity_idx").on(table.entityType, table.entityId),
    actionIdx: index("audit_logs_action_idx").on(table.action),
    occurredAtIdx: index("audit_logs_occurred_at_idx").on(table.occurredAt),
    deletedAtIdx: index("audit_logs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const auditLogChanges = pgTable(
  "audit_log_changes",
  {
    ...auditColumns(),
    auditLogId: uuid("audit_log_id").notNull(),
    fieldPath: varchar("field_path", { length: 240 }).notNull(),
    fieldLabel: varchar("field_label", { length: 180 }),
    oldValue: jsonb("old_value").$type<JsonRecord>().notNull().default({}),
    newValue: jsonb("new_value").$type<JsonRecord>().notNull().default({}),
    changeType: varchar("change_type", { length: 40 }).notNull().default("updated"),
    sensitivity: varchar("sensitivity", { length: 40 }).notNull().default("normal"),
  },
  (table) => ({
    changeUnique: uniqueIndex("audit_log_changes_log_field_uidx").on(table.auditLogId, table.fieldPath),
    tenantIdx: index("audit_log_changes_tenant_id_idx").on(table.tenantId),
    branchIdx: index("audit_log_changes_branch_id_idx").on(table.branchId),
    auditLogIdx: index("audit_log_changes_audit_log_id_idx").on(table.auditLogId),
    fieldPathIdx: index("audit_log_changes_field_path_idx").on(table.fieldPath),
    deletedAtIdx: index("audit_log_changes_deleted_at_idx").on(table.deletedAt),
  }),
);

export const dataAccessLogs = pgTable(
  "data_access_logs",
  {
    ...auditColumns(),
    actorUserId: uuid("actor_user_id"),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id"),
    accessType: varchar("access_type", { length: 60 }).notNull(),
    purpose: varchar("purpose", { length: 160 }),
    lawfulBasis: varchar("lawful_basis", { length: 120 }),
    fieldsAccessed: jsonb("fields_accessed").$type<string[]>().notNull().default([]),
    ipAddress: varchar("ip_address", { length: 45 }),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    tenantIdx: index("data_access_logs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("data_access_logs_branch_id_idx").on(table.branchId),
    actorIdx: index("data_access_logs_actor_user_id_idx").on(table.actorUserId),
    entityIdx: index("data_access_logs_entity_idx").on(table.entityType, table.entityId),
    accessTypeIdx: index("data_access_logs_access_type_idx").on(table.accessType),
    occurredAtIdx: index("data_access_logs_occurred_at_idx").on(table.occurredAt),
    deletedAtIdx: index("data_access_logs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const securityEvents = pgTable(
  "security_events",
  {
    ...auditColumns(),
    actorUserId: uuid("actor_user_id"),
    eventType: varchar("event_type", { length: 120 }).notNull(),
    severity: varchar("severity", { length: 40 }).notNull().default("medium"),
    source: varchar("source", { length: 80 }).notNull().default("application"),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: varchar("user_agent", { length: 500 }),
    riskScore: varchar("risk_score", { length: 20 }).notNull().default("0"),
    details: jsonb("details").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("open"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  },
  (table) => ({
    tenantIdx: index("security_events_tenant_id_idx").on(table.tenantId),
    branchIdx: index("security_events_branch_id_idx").on(table.branchId),
    actorIdx: index("security_events_actor_user_id_idx").on(table.actorUserId),
    typeIdx: index("security_events_event_type_idx").on(table.eventType),
    severityIdx: index("security_events_severity_idx").on(table.severity),
    statusIdx: index("security_events_status_idx").on(table.status),
    occurredAtIdx: index("security_events_occurred_at_idx").on(table.occurredAt),
    deletedAtIdx: index("security_events_deleted_at_idx").on(table.deletedAt),
  }),
);
