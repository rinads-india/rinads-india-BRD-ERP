import { boolean, index, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const activityTimeline = pgTable(
  "activity_timeline",
  {
    ...auditColumns(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    actorUserId: uuid("actor_user_id"),
    activityType: varchar("activity_type", { length: 120 }).notNull(),
    title: varchar("title", { length: 240 }).notNull(),
    description: varchar("description", { length: 1000 }),
    importance: varchar("importance", { length: 40 }).notNull().default("normal"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
    payload: jsonb("payload").$type<JsonRecord>().notNull().default({}),
    visibility: varchar("visibility", { length: 40 }).notNull().default("internal"),
  },
  (table) => ({
    tenantIdx: index("activity_timeline_tenant_id_idx").on(table.tenantId),
    branchIdx: index("activity_timeline_branch_id_idx").on(table.branchId),
    entityIdx: index("activity_timeline_entity_idx").on(table.entityType, table.entityId),
    actorIdx: index("activity_timeline_actor_user_id_idx").on(table.actorUserId),
    typeIdx: index("activity_timeline_activity_type_idx").on(table.activityType),
    occurredAtIdx: index("activity_timeline_occurred_at_idx").on(table.occurredAt),
    deletedAtIdx: index("activity_timeline_deleted_at_idx").on(table.deletedAt),
  }),
);

export const comments = pgTable(
  "comments",
  {
    ...auditColumns(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    authorUserId: uuid("author_user_id").notNull(),
    parentCommentId: uuid("parent_comment_id"),
    body: varchar("body", { length: 5000 }).notNull(),
    bodyFormat: varchar("body_format", { length: 40 }).notNull().default("plain"),
    visibility: varchar("visibility", { length: 40 }).notNull().default("internal"),
    isPinned: boolean("is_pinned").notNull().default(false),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    tenantIdx: index("comments_tenant_id_idx").on(table.tenantId),
    branchIdx: index("comments_branch_id_idx").on(table.branchId),
    entityIdx: index("comments_entity_idx").on(table.entityType, table.entityId),
    authorIdx: index("comments_author_user_id_idx").on(table.authorUserId),
    parentIdx: index("comments_parent_comment_id_idx").on(table.parentCommentId),
    statusIdx: index("comments_status_idx").on(table.status),
    deletedAtIdx: index("comments_deleted_at_idx").on(table.deletedAt),
  }),
);

export const commentMentions = pgTable(
  "comment_mentions",
  {
    ...auditColumns(),
    commentId: uuid("comment_id").notNull(),
    mentionedUserId: uuid("mentioned_user_id").notNull(),
    mentionedByUserId: uuid("mentioned_by_user_id").notNull(),
    notificationId: uuid("notification_id"),
    readAt: timestamp("read_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("unread"),
  },
  (table) => ({
    mentionUnique: uniqueIndex("comment_mentions_comment_user_uidx").on(table.commentId, table.mentionedUserId),
    tenantIdx: index("comment_mentions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("comment_mentions_branch_id_idx").on(table.branchId),
    commentIdx: index("comment_mentions_comment_id_idx").on(table.commentId),
    userIdx: index("comment_mentions_mentioned_user_id_idx").on(table.mentionedUserId),
    statusIdx: index("comment_mentions_status_idx").on(table.status),
    deletedAtIdx: index("comment_mentions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const attachments = pgTable(
  "attachments",
  {
    ...auditColumns(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    storageObjectId: uuid("storage_object_id").notNull(),
    fileName: varchar("file_name", { length: 240 }).notNull(),
    mimeType: varchar("mime_type", { length: 120 }).notNull(),
    attachmentType: varchar("attachment_type", { length: 80 }).notNull().default("general"),
    uploadedByUserId: uuid("uploaded_by_user_id"),
    caption: varchar("caption", { length: 500 }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    tenantIdx: index("attachments_tenant_id_idx").on(table.tenantId),
    branchIdx: index("attachments_branch_id_idx").on(table.branchId),
    entityIdx: index("attachments_entity_idx").on(table.entityType, table.entityId),
    storageIdx: index("attachments_storage_object_id_idx").on(table.storageObjectId),
    typeIdx: index("attachments_attachment_type_idx").on(table.attachmentType),
    statusIdx: index("attachments_status_idx").on(table.status),
    deletedAtIdx: index("attachments_deleted_at_idx").on(table.deletedAt),
  }),
);

export const tags = pgTable(
  "tags",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    color: varchar("color", { length: 20 }),
    domain: varchar("domain", { length: 80 }),
    description: varchar("description", { length: 500 }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("tags_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("tags_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tags_branch_id_idx").on(table.branchId),
    domainIdx: index("tags_domain_idx").on(table.domain),
    statusIdx: index("tags_status_idx").on(table.status),
    deletedAtIdx: index("tags_deleted_at_idx").on(table.deletedAt),
  }),
);

export const entityTags = pgTable(
  "entity_tags",
  {
    ...auditColumns(),
    tagId: uuid("tag_id").notNull(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    appliedByUserId: uuid("applied_by_user_id"),
    appliedAt: timestamp("applied_at", { withTimezone: true }).notNull().defaultNow(),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    tagEntityUnique: uniqueIndex("entity_tags_tag_entity_uidx").on(table.tagId, table.entityType, table.entityId),
    tenantIdx: index("entity_tags_tenant_id_idx").on(table.tenantId),
    branchIdx: index("entity_tags_branch_id_idx").on(table.branchId),
    tagIdx: index("entity_tags_tag_id_idx").on(table.tagId),
    entityIdx: index("entity_tags_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("entity_tags_status_idx").on(table.status),
    deletedAtIdx: index("entity_tags_deleted_at_idx").on(table.deletedAt),
  }),
);
