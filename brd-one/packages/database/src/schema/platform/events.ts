import { bigint, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const domainEvents = pgTable(
  "domain_events",
  {
    ...auditColumns(),
    eventId: uuid("event_id").notNull().defaultRandom(),
    aggregateType: varchar("aggregate_type", { length: 120 }).notNull(),
    aggregateId: uuid("aggregate_id").notNull(),
    eventType: varchar("event_type", { length: 160 }).notNull(),
    eventVersion: integer("event_version").notNull().default(1),
    sequenceNumber: bigint("sequence_number", { mode: "number" }).notNull(),
    payload: jsonb("payload").$type<JsonRecord>().notNull().default({}),
    headers: jsonb("headers").$type<JsonRecord>().notNull().default({}),
    correlationId: uuid("correlation_id"),
    causationId: uuid("causation_id"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    eventUnique: uniqueIndex("domain_events_event_id_uidx").on(table.eventId),
    sequenceUnique: uniqueIndex("domain_events_aggregate_sequence_uidx").on(table.aggregateType, table.aggregateId, table.sequenceNumber),
    tenantIdx: index("domain_events_tenant_id_idx").on(table.tenantId),
    branchIdx: index("domain_events_branch_id_idx").on(table.branchId),
    aggregateIdx: index("domain_events_aggregate_idx").on(table.aggregateType, table.aggregateId),
    eventTypeIdx: index("domain_events_event_type_idx").on(table.eventType),
    occurredAtIdx: index("domain_events_occurred_at_idx").on(table.occurredAt),
    deletedAtIdx: index("domain_events_deleted_at_idx").on(table.deletedAt),
  }),
);

export const eventOutbox = pgTable(
  "event_outbox",
  {
    ...auditColumns(),
    domainEventId: uuid("domain_event_id").notNull(),
    topic: varchar("topic", { length: 160 }).notNull(),
    partitionKey: varchar("partition_key", { length: 160 }),
    payload: jsonb("payload").$type<JsonRecord>().notNull().default({}),
    headers: jsonb("headers").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("pending"),
    attempts: integer("attempts").notNull().default(0),
    nextAttemptAt: timestamp("next_attempt_at", { withTimezone: true }),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    errorMessage: varchar("error_message", { length: 1000 }),
  },
  (table) => ({
    eventUnique: uniqueIndex("event_outbox_domain_event_uidx").on(table.domainEventId),
    tenantIdx: index("event_outbox_tenant_id_idx").on(table.tenantId),
    branchIdx: index("event_outbox_branch_id_idx").on(table.branchId),
    topicIdx: index("event_outbox_topic_idx").on(table.topic),
    statusIdx: index("event_outbox_status_idx").on(table.status),
    nextAttemptIdx: index("event_outbox_next_attempt_at_idx").on(table.nextAttemptAt),
    deletedAtIdx: index("event_outbox_deleted_at_idx").on(table.deletedAt),
  }),
);

export const eventInbox = pgTable(
  "event_inbox",
  {
    ...auditColumns(),
    messageId: varchar("message_id", { length: 180 }).notNull(),
    source: varchar("source", { length: 120 }).notNull(),
    topic: varchar("topic", { length: 160 }).notNull(),
    eventType: varchar("event_type", { length: 160 }).notNull(),
    payloadHash: varchar("payload_hash", { length: 128 }).notNull(),
    status: varchar("status", { length: 40 }).notNull().default("received"),
    processedAt: timestamp("processed_at", { withTimezone: true }),
    failedAt: timestamp("failed_at", { withTimezone: true }),
    errorMessage: varchar("error_message", { length: 1000 }),
  },
  (table) => ({
    messageUnique: uniqueIndex("event_inbox_source_message_uidx").on(table.source, table.messageId),
    tenantIdx: index("event_inbox_tenant_id_idx").on(table.tenantId),
    branchIdx: index("event_inbox_branch_id_idx").on(table.branchId),
    topicIdx: index("event_inbox_topic_idx").on(table.topic),
    statusIdx: index("event_inbox_status_idx").on(table.status),
    processedAtIdx: index("event_inbox_processed_at_idx").on(table.processedAt),
    deletedAtIdx: index("event_inbox_deleted_at_idx").on(table.deletedAt),
  }),
);

export const eventSubscriptions = pgTable(
  "event_subscriptions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    eventPattern: varchar("event_pattern", { length: 240 }).notNull(),
    destinationType: varchar("destination_type", { length: 80 }).notNull(),
    destinationConfig: jsonb("destination_config").$type<JsonRecord>().notNull().default({}),
    filterExpression: jsonb("filter_expression").$type<JsonRecord>().notNull().default({}),
    retryPolicy: jsonb("retry_policy").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("event_subscriptions_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("event_subscriptions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("event_subscriptions_branch_id_idx").on(table.branchId),
    patternIdx: index("event_subscriptions_event_pattern_idx").on(table.eventPattern),
    statusIdx: index("event_subscriptions_status_idx").on(table.status),
    deletedAtIdx: index("event_subscriptions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const eventDeadLetters = pgTable(
  "event_dead_letters",
  {
    ...auditColumns(),
    sourceTable: varchar("source_table", { length: 80 }).notNull(),
    sourceRecordId: uuid("source_record_id").notNull(),
    topic: varchar("topic", { length: 160 }).notNull(),
    eventType: varchar("event_type", { length: 160 }).notNull(),
    payload: jsonb("payload").$type<JsonRecord>().notNull().default({}),
    failureReason: varchar("failure_reason", { length: 1000 }).notNull(),
    attempts: integer("attempts").notNull().default(0),
    status: varchar("status", { length: 40 }).notNull().default("open"),
    replayedAt: timestamp("replayed_at", { withTimezone: true }),
  },
  (table) => ({
    tenantIdx: index("event_dead_letters_tenant_id_idx").on(table.tenantId),
    branchIdx: index("event_dead_letters_branch_id_idx").on(table.branchId),
    sourceIdx: index("event_dead_letters_source_idx").on(table.sourceTable, table.sourceRecordId),
    topicIdx: index("event_dead_letters_topic_idx").on(table.topic),
    statusIdx: index("event_dead_letters_status_idx").on(table.status),
    deletedAtIdx: index("event_dead_letters_deleted_at_idx").on(table.deletedAt),
  }),
);
