import { index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const apiKeys = pgTable(
  "api_keys",
  {
    ...auditColumns(),
    keyPrefix: varchar("key_prefix", { length: 40 }).notNull(),
    keyHash: varchar("key_hash", { length: 255 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    ownerUserId: uuid("owner_user_id"),
    integrationName: varchar("integration_name", { length: 160 }),
    scopes: jsonb("scopes").$type<string[]>().notNull().default([]),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    keyHashUnique: uniqueIndex("api_keys_key_hash_uidx").on(table.keyHash),
    tenantIdx: index("api_keys_tenant_id_idx").on(table.tenantId),
    branchIdx: index("api_keys_branch_id_idx").on(table.branchId),
    ownerIdx: index("api_keys_owner_user_id_idx").on(table.ownerUserId),
    prefixIdx: index("api_keys_key_prefix_idx").on(table.keyPrefix),
    statusIdx: index("api_keys_status_idx").on(table.status),
    deletedAtIdx: index("api_keys_deleted_at_idx").on(table.deletedAt),
  }),
);

export const apiRateLimits = pgTable(
  "api_rate_limits",
  {
    ...auditColumns(),
    principalType: varchar("principal_type", { length: 60 }).notNull(),
    principalId: uuid("principal_id"),
    routePattern: varchar("route_pattern", { length: 240 }).notNull(),
    limitPerMinute: integer("limit_per_minute").notNull(),
    burstLimit: integer("burst_limit").notNull(),
    windowSeconds: integer("window_seconds").notNull().default(60),
    enforcementMode: varchar("enforcement_mode", { length: 40 }).notNull().default("block"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    limitUnique: uniqueIndex("api_rate_limits_principal_route_uidx").on(table.tenantId, table.principalType, table.principalId, table.routePattern),
    tenantIdx: index("api_rate_limits_tenant_id_idx").on(table.tenantId),
    branchIdx: index("api_rate_limits_branch_id_idx").on(table.branchId),
    principalIdx: index("api_rate_limits_principal_idx").on(table.principalType, table.principalId),
    routeIdx: index("api_rate_limits_route_pattern_idx").on(table.routePattern),
    statusIdx: index("api_rate_limits_status_idx").on(table.status),
    deletedAtIdx: index("api_rate_limits_deleted_at_idx").on(table.deletedAt),
  }),
);

export const apiIdempotencyKeys = pgTable(
  "api_idempotency_keys",
  {
    ...auditColumns(),
    idempotencyKeyHash: varchar("idempotency_key_hash", { length: 255 }).notNull(),
    apiKeyId: uuid("api_key_id"),
    userId: uuid("user_id"),
    method: varchar("method", { length: 12 }).notNull(),
    route: varchar("route", { length: 300 }).notNull(),
    requestHash: varchar("request_hash", { length: 128 }).notNull(),
    responseStatus: integer("response_status"),
    responseBody: jsonb("response_body").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("processing"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (table) => ({
    keyUnique: uniqueIndex("api_idempotency_keys_hash_uidx").on(table.idempotencyKeyHash),
    tenantIdx: index("api_idempotency_keys_tenant_id_idx").on(table.tenantId),
    branchIdx: index("api_idempotency_keys_branch_id_idx").on(table.branchId),
    apiKeyIdx: index("api_idempotency_keys_api_key_id_idx").on(table.apiKeyId),
    userIdx: index("api_idempotency_keys_user_id_idx").on(table.userId),
    statusIdx: index("api_idempotency_keys_status_idx").on(table.status),
    expiresAtIdx: index("api_idempotency_keys_expires_at_idx").on(table.expiresAt),
    deletedAtIdx: index("api_idempotency_keys_deleted_at_idx").on(table.deletedAt),
  }),
);

export const apiRequestLogs = pgTable(
  "api_request_logs",
  {
    ...auditColumns(),
    requestId: uuid("request_id").notNull().defaultRandom(),
    apiKeyId: uuid("api_key_id"),
    userId: uuid("user_id"),
    method: varchar("method", { length: 12 }).notNull(),
    route: varchar("route", { length: 300 }).notNull(),
    statusCode: integer("status_code").notNull(),
    durationMs: integer("duration_ms").notNull(),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: varchar("user_agent", { length: 500 }),
    requestBodyHash: varchar("request_body_hash", { length: 128 }),
    responseBodyHash: varchar("response_body_hash", { length: 128 }),
    errorCode: varchar("error_code", { length: 120 }),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    requestUnique: uniqueIndex("api_request_logs_request_id_uidx").on(table.requestId),
    tenantIdx: index("api_request_logs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("api_request_logs_branch_id_idx").on(table.branchId),
    apiKeyIdx: index("api_request_logs_api_key_id_idx").on(table.apiKeyId),
    userIdx: index("api_request_logs_user_id_idx").on(table.userId),
    routeIdx: index("api_request_logs_route_idx").on(table.route),
    statusIdx: index("api_request_logs_status_code_idx").on(table.statusCode),
    occurredAtIdx: index("api_request_logs_occurred_at_idx").on(table.occurredAt),
    deletedAtIdx: index("api_request_logs_deleted_at_idx").on(table.deletedAt),
  }),
);
