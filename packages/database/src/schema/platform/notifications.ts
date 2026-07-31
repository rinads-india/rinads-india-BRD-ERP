import { boolean, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const notificationTemplates = pgTable(
  "notification_templates",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    channelType: varchar("channel_type", { length: 60 }).notNull(),
    locale: varchar("locale", { length: 20 }).notNull().default("en-IN"),
    subjectTemplate: varchar("subject_template", { length: 500 }),
    bodyTemplate: varchar("body_template", { length: 5000 }).notNull(),
    variablesSchema: jsonb("variables_schema").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
  },
  (table) => ({
    codeUnique: uniqueIndex("notification_templates_tenant_code_channel_locale_uidx").on(table.tenantId, table.code, table.channelType, table.locale),
    tenantIdx: index("notification_templates_tenant_id_idx").on(table.tenantId),
    branchIdx: index("notification_templates_branch_id_idx").on(table.branchId),
    channelIdx: index("notification_templates_channel_type_idx").on(table.channelType),
    statusIdx: index("notification_templates_status_idx").on(table.status),
    deletedAtIdx: index("notification_templates_deleted_at_idx").on(table.deletedAt),
  }),
);

export const notificationChannels = pgTable(
  "notification_channels",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    channelType: varchar("channel_type", { length: 60 }).notNull(),
    provider: varchar("provider", { length: 80 }).notNull(),
    senderIdentity: varchar("sender_identity", { length: 240 }),
    config: jsonb("config").$type<JsonRecord>().notNull().default({}),
    rateLimitPerMinute: integer("rate_limit_per_minute"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("notification_channels_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("notification_channels_tenant_id_idx").on(table.tenantId),
    branchIdx: index("notification_channels_branch_id_idx").on(table.branchId),
    channelIdx: index("notification_channels_channel_type_idx").on(table.channelType),
    statusIdx: index("notification_channels_status_idx").on(table.status),
    deletedAtIdx: index("notification_channels_deleted_at_idx").on(table.deletedAt),
  }),
);

export const notifications = pgTable(
  "notifications",
  {
    ...auditColumns(),
    templateId: uuid("template_id"),
    recipientUserId: uuid("recipient_user_id"),
    recipientType: varchar("recipient_type", { length: 60 }).notNull().default("user"),
    recipientAddress: varchar("recipient_address", { length: 240 }),
    title: varchar("title", { length: 240 }).notNull(),
    body: varchar("body", { length: 5000 }).notNull(),
    channelType: varchar("channel_type", { length: 60 }).notNull(),
    priority: varchar("priority", { length: 40 }).notNull().default("normal"),
    status: varchar("status", { length: 40 }).notNull().default("queued"),
    entityType: varchar("entity_type", { length: 120 }),
    entityId: uuid("entity_id"),
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    readAt: timestamp("read_at", { withTimezone: true }),
    payload: jsonb("payload").$type<JsonRecord>().notNull().default({}),
  },
  (table) => ({
    tenantIdx: index("notifications_tenant_id_idx").on(table.tenantId),
    branchIdx: index("notifications_branch_id_idx").on(table.branchId),
    templateIdx: index("notifications_template_id_idx").on(table.templateId),
    recipientIdx: index("notifications_recipient_user_id_idx").on(table.recipientUserId),
    entityIdx: index("notifications_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("notifications_status_idx").on(table.status),
    scheduledAtIdx: index("notifications_scheduled_at_idx").on(table.scheduledAt),
    deletedAtIdx: index("notifications_deleted_at_idx").on(table.deletedAt),
  }),
);

export const notificationDeliveries = pgTable(
  "notification_deliveries",
  {
    ...auditColumns(),
    notificationId: uuid("notification_id").notNull(),
    channelId: uuid("channel_id"),
    providerMessageId: varchar("provider_message_id", { length: 180 }),
    deliveryStatus: varchar("delivery_status", { length: 40 }).notNull().default("pending"),
    attemptNumber: integer("attempt_number").notNull().default(1),
    providerResponse: jsonb("provider_response").$type<JsonRecord>().notNull().default({}),
    errorCode: varchar("error_code", { length: 80 }),
    errorMessage: varchar("error_message", { length: 1000 }),
    attemptedAt: timestamp("attempted_at", { withTimezone: true }).notNull().defaultNow(),
    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
  },
  (table) => ({
    providerMessageUnique: uniqueIndex("notification_deliveries_provider_message_uidx").on(table.providerMessageId),
    tenantIdx: index("notification_deliveries_tenant_id_idx").on(table.tenantId),
    branchIdx: index("notification_deliveries_branch_id_idx").on(table.branchId),
    notificationIdx: index("notification_deliveries_notification_id_idx").on(table.notificationId),
    statusIdx: index("notification_deliveries_status_idx").on(table.deliveryStatus),
    attemptedAtIdx: index("notification_deliveries_attempted_at_idx").on(table.attemptedAt),
    deletedAtIdx: index("notification_deliveries_deleted_at_idx").on(table.deletedAt),
  }),
);

export const notificationPreferences = pgTable(
  "notification_preferences",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    notificationType: varchar("notification_type", { length: 120 }).notNull(),
    channelType: varchar("channel_type", { length: 60 }).notNull(),
    enabled: boolean("enabled").notNull().default(true),
    quietHours: jsonb("quiet_hours").$type<JsonRecord>().notNull().default({}),
    locale: varchar("locale", { length: 20 }).notNull().default("en-IN"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    preferenceUnique: uniqueIndex("notification_preferences_user_type_channel_uidx").on(table.userId, table.notificationType, table.channelType),
    tenantIdx: index("notification_preferences_tenant_id_idx").on(table.tenantId),
    branchIdx: index("notification_preferences_branch_id_idx").on(table.branchId),
    userIdx: index("notification_preferences_user_id_idx").on(table.userId),
    statusIdx: index("notification_preferences_status_idx").on(table.status),
    deletedAtIdx: index("notification_preferences_deleted_at_idx").on(table.deletedAt),
  }),
);

export const pushTokens = pgTable(
  "push_tokens",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    deviceId: uuid("device_id"),
    provider: varchar("provider", { length: 60 }).notNull(),
    tokenHash: varchar("token_hash", { length: 255 }).notNull(),
    platform: varchar("platform", { length: 60 }).notNull(),
    appVersion: varchar("app_version", { length: 40 }),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    tokenUnique: uniqueIndex("push_tokens_token_hash_uidx").on(table.tokenHash),
    tenantIdx: index("push_tokens_tenant_id_idx").on(table.tenantId),
    branchIdx: index("push_tokens_branch_id_idx").on(table.branchId),
    userIdx: index("push_tokens_user_id_idx").on(table.userId),
    deviceIdx: index("push_tokens_device_id_idx").on(table.deviceId),
    statusIdx: index("push_tokens_status_idx").on(table.status),
    deletedAtIdx: index("push_tokens_deleted_at_idx").on(table.deletedAt),
  }),
);
