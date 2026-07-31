import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const reportDefinitions = pgTable(
  "report_definitions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 80 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    description: text("description"),
    moduleCode: varchar("module_code", { length: 80 }).notNull(),
    reportType: varchar("report_type", { length: 60 }).notNull().default("tabular"),
    ownerUserId: uuid("owner_user_id"),
    queryDefinition: jsonb("query_definition").$type<JsonRecord>().notNull().default({}),
    parameterSchema: jsonb("parameter_schema").$type<JsonRecord>().notNull().default({}),
    defaultFormat: varchar("default_format", { length: 40 }).notNull().default("xlsx"),
    cacheTtlSeconds: integer("cache_ttl_seconds").notNull().default(0),
    isSystem: boolean("is_system").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("report_definitions_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("report_definitions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("report_definitions_branch_id_idx").on(table.branchId),
    moduleIdx: index("report_definitions_module_idx").on(table.moduleCode),
    ownerIdx: index("report_definitions_owner_idx").on(table.ownerUserId),
    statusIdx: index("report_definitions_status_idx").on(table.status),
    deletedAtIdx: index("report_definitions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const reportDefinitionVersions = pgTable(
  "report_definition_versions",
  {
    ...auditColumns(),
    reportDefinitionId: uuid("report_definition_id")
      .notNull()
      .references(() => reportDefinitions.id),
    versionNumber: integer("version_number").notNull(),
    queryDefinition: jsonb("query_definition").$type<JsonRecord>().notNull().default({}),
    parameterSchema: jsonb("parameter_schema").$type<JsonRecord>().notNull().default({}),
    changeSummary: text("change_summary"),
    publishedBy: uuid("published_by"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
  },
  (table) => ({
    versionUnique: uniqueIndex("report_def_versions_uidx").on(
      table.tenantId,
      table.reportDefinitionId,
      table.versionNumber,
    ),
    reportIdx: index("report_def_versions_report_idx").on(table.tenantId, table.reportDefinitionId),
    statusIdx: index("report_def_versions_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("report_def_versions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const reportRuns = pgTable(
  "report_runs",
  {
    ...auditColumns(),
    reportDefinitionId: uuid("report_definition_id")
      .notNull()
      .references(() => reportDefinitions.id),
    reportScheduleId: uuid("report_schedule_id"),
    runNumber: varchar("run_number", { length: 80 }).notNull(),
    requestedBy: uuid("requested_by"),
    parameters: jsonb("parameters").$type<JsonRecord>().notNull().default({}),
    outputFormat: varchar("output_format", { length: 40 }).notNull().default("xlsx"),
    rowCount: integer("row_count").notNull().default(0),
    startedAt: timestamp("started_at", { withTimezone: true }).defaultNow().notNull(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    errorMessage: text("error_message"),
    status: varchar("status", { length: 40 }).notNull().default("queued"),
  },
  (table) => ({
    runUnique: uniqueIndex("report_runs_tenant_number_uidx").on(table.tenantId, table.runNumber),
    reportIdx: index("report_runs_report_idx").on(table.tenantId, table.reportDefinitionId),
    scheduleIdx: index("report_runs_schedule_idx").on(table.tenantId, table.reportScheduleId),
    requesterIdx: index("report_runs_requested_by_idx").on(table.tenantId, table.requestedBy),
    statusIdx: index("report_runs_status_idx").on(table.tenantId, table.status, table.startedAt),
    deletedAtIdx: index("report_runs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const reportSchedules = pgTable(
  "report_schedules",
  {
    ...auditColumns(),
    reportDefinitionId: uuid("report_definition_id")
      .notNull()
      .references(() => reportDefinitions.id),
    name: varchar("name", { length: 160 }).notNull(),
    cronExpression: varchar("cron_expression", { length: 120 }).notNull(),
    timezone: varchar("timezone", { length: 80 }).notNull().default("Asia/Kolkata"),
    parameters: jsonb("parameters").$type<JsonRecord>().notNull().default({}),
    deliveryChannels: jsonb("delivery_channels").$type<string[]>().notNull().default([]),
    recipients: jsonb("recipients").$type<JsonRecord>().notNull().default({}),
    nextRunAt: timestamp("next_run_at", { withTimezone: true }),
    lastRunAt: timestamp("last_run_at", { withTimezone: true }),
    pausedAt: timestamp("paused_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    nameUnique: uniqueIndex("report_schedules_name_uidx").on(
      table.tenantId,
      table.reportDefinitionId,
      table.name,
    ),
    reportIdx: index("report_schedules_report_idx").on(table.tenantId, table.reportDefinitionId),
    nextRunIdx: index("report_schedules_next_run_idx").on(table.tenantId, table.status, table.nextRunAt),
    statusIdx: index("report_schedules_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("report_schedules_deleted_at_idx").on(table.deletedAt),
  }),
);

export const scheduledReportDeliveries = pgTable(
  "scheduled_report_deliveries",
  {
    ...auditColumns(),
    reportScheduleId: uuid("report_schedule_id")
      .notNull()
      .references(() => reportSchedules.id),
    reportRunId: uuid("report_run_id").references(() => reportRuns.id),
    channel: varchar("channel", { length: 40 }).notNull(),
    recipient: varchar("recipient", { length: 240 }).notNull(),
    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
    retryCount: integer("retry_count").notNull().default(0),
    providerMessageId: varchar("provider_message_id", { length: 160 }),
    errorMessage: text("error_message"),
    status: varchar("status", { length: 40 }).notNull().default("queued"),
  },
  (table) => ({
    scheduleIdx: index("sched_report_delivery_schedule_idx").on(table.tenantId, table.reportScheduleId),
    runIdx: index("sched_report_delivery_run_idx").on(table.tenantId, table.reportRunId),
    channelIdx: index("sched_report_delivery_channel_idx").on(table.tenantId, table.channel),
    statusIdx: index("sched_report_delivery_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("sched_report_delivery_deleted_at_idx").on(table.deletedAt),
  }),
);

export const dashboardDefinitions = pgTable(
  "dashboard_definitions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 80 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    description: text("description"),
    moduleCode: varchar("module_code", { length: 80 }).notNull(),
    layout: jsonb("layout").$type<JsonRecord>().notNull().default({}),
    defaultFilters: jsonb("default_filters").$type<JsonRecord>().notNull().default({}),
    ownerUserId: uuid("owner_user_id"),
    isSystem: boolean("is_system").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("dashboard_definitions_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("dashboard_definitions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("dashboard_definitions_branch_id_idx").on(table.branchId),
    moduleIdx: index("dashboard_definitions_module_idx").on(table.moduleCode),
    ownerIdx: index("dashboard_definitions_owner_idx").on(table.ownerUserId),
    statusIdx: index("dashboard_definitions_status_idx").on(table.status),
    deletedAtIdx: index("dashboard_definitions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const dashboardWidgets = pgTable(
  "dashboard_widgets",
  {
    ...auditColumns(),
    dashboardDefinitionId: uuid("dashboard_definition_id")
      .notNull()
      .references(() => dashboardDefinitions.id),
    widgetKey: varchar("widget_key", { length: 80 }).notNull(),
    title: varchar("title", { length: 180 }).notNull(),
    widgetType: varchar("widget_type", { length: 60 }).notNull(),
    dataSourceType: varchar("data_source_type", { length: 60 }).notNull().default("report"),
    reportDefinitionId: uuid("report_definition_id").references(() => reportDefinitions.id),
    queryDefinition: jsonb("query_definition").$type<JsonRecord>().notNull().default({}),
    visualizationConfig: jsonb("visualization_config").$type<JsonRecord>().notNull().default({}),
    refreshIntervalSeconds: integer("refresh_interval_seconds").notNull().default(0),
    displayOrder: integer("display_order").notNull().default(0),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    widgetUnique: uniqueIndex("dashboard_widgets_key_uidx").on(
      table.tenantId,
      table.dashboardDefinitionId,
      table.widgetKey,
    ),
    dashboardIdx: index("dashboard_widgets_dashboard_idx").on(table.tenantId, table.dashboardDefinitionId),
    reportIdx: index("dashboard_widgets_report_idx").on(table.tenantId, table.reportDefinitionId),
    statusIdx: index("dashboard_widgets_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("dashboard_widgets_deleted_at_idx").on(table.deletedAt),
  }),
);

export const savedFilters = pgTable(
  "saved_filters",
  {
    ...auditColumns(),
    subjectType: varchar("subject_type", { length: 60 }).notNull(),
    subjectCode: varchar("subject_code", { length: 120 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    ownerUserId: uuid("owner_user_id").notNull(),
    filterDefinition: jsonb("filter_definition").$type<JsonRecord>().notNull().default({}),
    sortDefinition: jsonb("sort_definition").$type<JsonRecord>().notNull().default({}),
    isDefault: boolean("is_default").notNull().default(false),
    visibility: varchar("visibility", { length: 40 }).notNull().default("private"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    nameUnique: uniqueIndex("saved_filters_name_uidx").on(
      table.tenantId,
      table.ownerUserId,
      table.subjectType,
      table.name,
    ),
    subjectIdx: index("saved_filters_subject_idx").on(table.tenantId, table.subjectType, table.subjectCode),
    ownerIdx: index("saved_filters_owner_idx").on(table.tenantId, table.ownerUserId),
    statusIdx: index("saved_filters_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("saved_filters_deleted_at_idx").on(table.deletedAt),
  }),
);

export const exportJobs = pgTable(
  "export_jobs",
  {
    ...auditColumns(),
    exportNumber: varchar("export_number", { length: 80 }).notNull(),
    sourceType: varchar("source_type", { length: 60 }).notNull(),
    sourceId: uuid("source_id"),
    requestedBy: uuid("requested_by").notNull(),
    requestedFormat: varchar("requested_format", { length: 40 }).notNull(),
    parameters: jsonb("parameters").$type<JsonRecord>().notNull().default({}),
    rowCount: integer("row_count").notNull().default(0),
    fileUrl: text("file_url"),
    fileExpiresAt: timestamp("file_expires_at", { withTimezone: true }),
    startedAt: timestamp("started_at", { withTimezone: true }),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("queued"),
    errorMessage: text("error_message"),
  },
  (table) => ({
    numberUnique: uniqueIndex("export_jobs_number_uidx").on(table.tenantId, table.exportNumber),
    sourceIdx: index("export_jobs_source_idx").on(table.tenantId, table.sourceType, table.sourceId),
    requesterIdx: index("export_jobs_requested_by_idx").on(table.tenantId, table.requestedBy),
    statusIdx: index("export_jobs_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("export_jobs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const exportJobFiles = pgTable(
  "export_job_files",
  {
    ...auditColumns(),
    exportJobId: uuid("export_job_id")
      .notNull()
      .references(() => exportJobs.id),
    fileName: varchar("file_name", { length: 240 }).notNull(),
    fileUrl: text("file_url").notNull(),
    mimeType: varchar("mime_type", { length: 120 }).notNull(),
    fileSizeBytes: integer("file_size_bytes"),
    checksum: varchar("checksum", { length: 160 }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("available"),
  },
  (table) => ({
    jobIdx: index("export_job_files_job_idx").on(table.tenantId, table.exportJobId),
    statusIdx: index("export_job_files_status_idx").on(table.tenantId, table.status),
    expiresAtIdx: index("export_job_files_expires_at_idx").on(table.tenantId, table.expiresAt),
    deletedAtIdx: index("export_job_files_deleted_at_idx").on(table.deletedAt),
  }),
);

export const reportAccessGrants = pgTable(
  "report_access_grants",
  {
    ...auditColumns(),
    subjectType: varchar("subject_type", { length: 40 }).notNull(),
    subjectId: uuid("subject_id").notNull(),
    resourceType: varchar("resource_type", { length: 40 }).notNull(),
    resourceId: uuid("resource_id").notNull(),
    grantLevel: varchar("grant_level", { length: 40 }).notNull().default("view"),
    grantedBy: uuid("granted_by"),
    grantedAt: timestamp("granted_at", { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    grantUnique: uniqueIndex("report_access_grants_uidx").on(
      table.tenantId,
      table.subjectType,
      table.subjectId,
      table.resourceType,
      table.resourceId,
      table.grantLevel,
    ),
    subjectIdx: index("report_access_grants_subject_idx").on(table.tenantId, table.subjectType, table.subjectId),
    resourceIdx: index("report_access_grants_resource_idx").on(table.tenantId, table.resourceType, table.resourceId),
    statusIdx: index("report_access_grants_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("report_access_grants_deleted_at_idx").on(table.deletedAt),
  }),
);
