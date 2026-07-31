import { index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const scheduledJobs = pgTable(
  "scheduled_jobs",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    jobType: varchar("job_type", { length: 80 }).notNull(),
    handlerName: varchar("handler_name", { length: 180 }).notNull(),
    cronExpression: varchar("cron_expression", { length: 120 }),
    timezone: varchar("timezone", { length: 80 }).notNull().default("Asia/Kolkata"),
    payload: jsonb("payload").$type<JsonRecord>().notNull().default({}),
    retryPolicy: jsonb("retry_policy").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    nextRunAt: timestamp("next_run_at", { withTimezone: true }),
    lastRunAt: timestamp("last_run_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("scheduled_jobs_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("scheduled_jobs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("scheduled_jobs_branch_id_idx").on(table.branchId),
    typeIdx: index("scheduled_jobs_job_type_idx").on(table.jobType),
    statusIdx: index("scheduled_jobs_status_idx").on(table.status),
    nextRunAtIdx: index("scheduled_jobs_next_run_at_idx").on(table.nextRunAt),
    deletedAtIdx: index("scheduled_jobs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const jobRuns = pgTable(
  "job_runs",
  {
    ...auditColumns(),
    scheduledJobId: uuid("scheduled_job_id").notNull(),
    runKey: varchar("run_key", { length: 180 }).notNull(),
    status: varchar("status", { length: 40 }).notNull().default("queued"),
    attemptNumber: integer("attempt_number").notNull().default(1),
    startedAt: timestamp("started_at", { withTimezone: true }),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    durationMs: integer("duration_ms"),
    result: jsonb("result").$type<JsonRecord>().notNull().default({}),
    errorMessage: varchar("error_message", { length: 1000 }),
  },
  (table) => ({
    runKeyUnique: uniqueIndex("job_runs_job_run_key_uidx").on(table.scheduledJobId, table.runKey),
    tenantIdx: index("job_runs_tenant_id_idx").on(table.tenantId),
    branchIdx: index("job_runs_branch_id_idx").on(table.branchId),
    jobIdx: index("job_runs_scheduled_job_id_idx").on(table.scheduledJobId),
    statusIdx: index("job_runs_status_idx").on(table.status),
    startedAtIdx: index("job_runs_started_at_idx").on(table.startedAt),
    deletedAtIdx: index("job_runs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const jobLocks = pgTable(
  "job_locks",
  {
    ...auditColumns(),
    lockKey: varchar("lock_key", { length: 180 }).notNull(),
    ownerId: varchar("owner_id", { length: 180 }).notNull(),
    lockedUntil: timestamp("locked_until", { withTimezone: true }).notNull(),
    acquiredAt: timestamp("acquired_at", { withTimezone: true }).notNull().defaultNow(),
    heartbeatAt: timestamp("heartbeat_at", { withTimezone: true }),
    fencingToken: integer("fencing_token").notNull().default(1),
    status: varchar("status", { length: 40 }).notNull().default("held"),
  },
  (table) => ({
    lockKeyUnique: uniqueIndex("job_locks_tenant_lock_key_uidx").on(table.tenantId, table.lockKey),
    tenantIdx: index("job_locks_tenant_id_idx").on(table.tenantId),
    branchIdx: index("job_locks_branch_id_idx").on(table.branchId),
    lockedUntilIdx: index("job_locks_locked_until_idx").on(table.lockedUntil),
    statusIdx: index("job_locks_status_idx").on(table.status),
    deletedAtIdx: index("job_locks_deleted_at_idx").on(table.deletedAt),
  }),
);

export const cronDefinitions = pgTable(
  "cron_definitions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    cronExpression: varchar("cron_expression", { length: 120 }).notNull(),
    timezone: varchar("timezone", { length: 80 }).notNull().default("Asia/Kolkata"),
    description: varchar("description", { length: 500 }),
    businessCalendarCode: varchar("business_calendar_code", { length: 80 }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("cron_definitions_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("cron_definitions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("cron_definitions_branch_id_idx").on(table.branchId),
    statusIdx: index("cron_definitions_status_idx").on(table.status),
    deletedAtIdx: index("cron_definitions_deleted_at_idx").on(table.deletedAt),
  }),
);
