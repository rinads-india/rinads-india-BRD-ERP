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
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';
import { customers } from './customers.js';
import { enquiries } from './enquiries.js';
import { leads } from './leads.js';

export const communicationThreads = pgTable(
  'communication_threads',
  {
    ...auditColumns(),
    threadNumber: varchar('thread_number', { length: 40 }).notNull(),
    leadId: uuid('lead_id').references(() => leads.id),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    customerId: uuid('customer_id').references(() => customers.id),
    subject: varchar('subject', { length: 240 }),
    channel: varchar('channel', { length: 40 }).notNull(),
    direction: varchar('direction', { length: 20 }).notNull(),
    status: varchar('status', { length: 40 }).default('open').notNull(),
    ownerUserId: uuid('owner_user_id'),
    participantCustomerContact: varchar('participant_customer_contact', { length: 180 }),
    participantDealerContact: varchar('participant_dealer_contact', { length: 180 }),
    startedAt: timestamp('started_at', { withTimezone: true }).defaultNow().notNull(),
    lastMessageAt: timestamp('last_message_at', { withTimezone: true }),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    tags: jsonb('tags').$type<string[]>(),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_comm_thread_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.threadNumber,
    ),
    customerIdx: index('crm_comm_thread_cust_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    leadIdx: index('crm_comm_thread_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    ownerIdx: index('crm_comm_thread_owner_idx').on(
      table.tenantId,
      table.branchId,
      table.ownerUserId,
      table.status,
    ),
    lastMessageIdx: index('crm_comm_thread_last_idx').on(
      table.tenantId,
      table.branchId,
      table.lastMessageAt,
    ),
  }),
);

export const communicationMessages = pgTable(
  'communication_messages',
  {
    ...auditColumns(),
    threadId: uuid('thread_id')
      .notNull()
      .references(() => communicationThreads.id),
    messageNumber: varchar('message_number', { length: 40 }).notNull(),
    channel: varchar('channel', { length: 40 }).notNull(),
    direction: varchar('direction', { length: 20 }).notNull(),
    senderType: varchar('sender_type', { length: 40 }).notNull(),
    senderAddress: varchar('sender_address', { length: 180 }),
    recipientAddress: varchar('recipient_address', { length: 180 }).notNull(),
    subject: varchar('subject', { length: 240 }),
    bodyText: text('body_text'),
    bodyHtml: text('body_html'),
    providerName: varchar('provider_name', { length: 80 }),
    providerMessageId: varchar('provider_message_id', { length: 180 }),
    deliveryStatus: varchar('delivery_status', { length: 40 }).default('queued').notNull(),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    readAt: timestamp('read_at', { withTimezone: true }),
    failedAt: timestamp('failed_at', { withTimezone: true }),
    failureReason: text('failure_reason'),
    attachments: jsonb('attachments').$type<Record<string, unknown>[]>(),
  },
  (table) => ({
    messageIdx: uniqueIndex('crm_comm_msg_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.messageNumber,
    ),
    threadIdx: index('crm_comm_msg_thread_idx').on(
      table.tenantId,
      table.branchId,
      table.threadId,
      table.sentAt,
    ),
    providerIdx: index('crm_comm_msg_provider_idx').on(
      table.tenantId,
      table.branchId,
      table.providerName,
      table.providerMessageId,
    ),
    statusIdx: index('crm_comm_msg_status_idx').on(
      table.tenantId,
      table.branchId,
      table.deliveryStatus,
    ),
  }),
);

export const callLogs = pgTable(
  'call_logs',
  {
    ...auditColumns(),
    threadId: uuid('thread_id').references(() => communicationThreads.id),
    messageId: uuid('message_id').references(() => communicationMessages.id),
    leadId: uuid('lead_id').references(() => leads.id),
    customerId: uuid('customer_id').references(() => customers.id),
    callProvider: varchar('call_provider', { length: 80 }),
    providerCallId: varchar('provider_call_id', { length: 180 }),
    direction: varchar('direction', { length: 20 }).notNull(),
    fromNumber: varchar('from_number', { length: 30 }).notNull(),
    toNumber: varchar('to_number', { length: 30 }).notNull(),
    agentUserId: uuid('agent_user_id'),
    startedAt: timestamp('started_at', { withTimezone: true }).notNull(),
    answeredAt: timestamp('answered_at', { withTimezone: true }),
    endedAt: timestamp('ended_at', { withTimezone: true }),
    durationSeconds: integer('duration_seconds').default(0).notNull(),
    recordingUrl: text('recording_url'),
    transcriptUrl: text('transcript_url'),
    disposition: varchar('disposition', { length: 80 }),
    qualityScore: integer('quality_score'),
    notes: text('notes'),
  },
  (table) => ({
    providerIdx: index('crm_call_provider_idx').on(
      table.tenantId,
      table.branchId,
      table.callProvider,
      table.providerCallId,
    ),
    customerIdx: index('crm_call_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.startedAt,
    ),
    agentIdx: index('crm_call_agent_idx').on(
      table.tenantId,
      table.branchId,
      table.agentUserId,
      table.startedAt,
    ),
  }),
);

export const whatsappMessages = pgTable(
  'whatsapp_messages',
  {
    ...auditColumns(),
    messageId: uuid('message_id')
      .notNull()
      .references(() => communicationMessages.id),
    phoneNumber: varchar('phone_number', { length: 30 }).notNull(),
    businessNumber: varchar('business_number', { length: 30 }).notNull(),
    templateName: varchar('template_name', { length: 120 }),
    templateLanguage: varchar('template_language', { length: 20 }).default('en_IN'),
    conversationId: varchar('conversation_id', { length: 180 }),
    providerMessageId: varchar('provider_message_id', { length: 180 }),
    messageType: varchar('message_type', { length: 40 }).notNull(),
    interactivePayload: jsonb('interactive_payload').$type<Record<string, unknown>>(),
    optInChecked: boolean('opt_in_checked').default(false).notNull(),
    status: varchar('status', { length: 40 }).default('queued').notNull(),
  },
  (table) => ({
    messageIdx: uniqueIndex('crm_wa_msg_uidx').on(table.tenantId, table.branchId, table.messageId),
    phoneIdx: index('crm_wa_phone_idx').on(table.tenantId, table.branchId, table.phoneNumber),
    providerIdx: index('crm_wa_provider_idx').on(
      table.tenantId,
      table.branchId,
      table.providerMessageId,
    ),
  }),
);

export const emailMessages = pgTable(
  'email_messages',
  {
    ...auditColumns(),
    messageId: uuid('message_id')
      .notNull()
      .references(() => communicationMessages.id),
    fromEmail: varchar('from_email', { length: 180 }).notNull(),
    toEmails: jsonb('to_emails').$type<string[]>().notNull(),
    ccEmails: jsonb('cc_emails').$type<string[]>(),
    bccEmails: jsonb('bcc_emails').$type<string[]>(),
    replyToEmail: varchar('reply_to_email', { length: 180 }),
    templateCode: varchar('template_code', { length: 120 }),
    providerEmailId: varchar('provider_email_id', { length: 180 }),
    bounceType: varchar('bounce_type', { length: 60 }),
    openedAt: timestamp('opened_at', { withTimezone: true }),
    clickedAt: timestamp('clicked_at', { withTimezone: true }),
    unsubscribeRequested: boolean('unsubscribe_requested').default(false).notNull(),
  },
  (table) => ({
    messageIdx: uniqueIndex('crm_email_msg_uidx').on(
      table.tenantId,
      table.branchId,
      table.messageId,
    ),
    providerIdx: index('crm_email_provider_idx').on(
      table.tenantId,
      table.branchId,
      table.providerEmailId,
    ),
    fromIdx: index('crm_email_from_idx').on(table.tenantId, table.branchId, table.fromEmail),
  }),
);

export const smsMessages = pgTable(
  'sms_messages',
  {
    ...auditColumns(),
    messageId: uuid('message_id')
      .notNull()
      .references(() => communicationMessages.id),
    senderId: varchar('sender_id', { length: 20 }),
    phoneNumber: varchar('phone_number', { length: 30 }).notNull(),
    templateId: varchar('template_id', { length: 120 }),
    dltEntityId: varchar('dlt_entity_id', { length: 120 }),
    dltTemplateId: varchar('dlt_template_id', { length: 120 }),
    providerSmsId: varchar('provider_sms_id', { length: 180 }),
    segmentCount: integer('segment_count').default(1).notNull(),
    unicodeMessage: boolean('unicode_message').default(false).notNull(),
    status: varchar('status', { length: 40 }).default('queued').notNull(),
  },
  (table) => ({
    messageIdx: uniqueIndex('crm_sms_msg_uidx').on(table.tenantId, table.branchId, table.messageId),
    phoneIdx: index('crm_sms_phone_idx').on(table.tenantId, table.branchId, table.phoneNumber),
    providerIdx: index('crm_sms_provider_idx').on(
      table.tenantId,
      table.branchId,
      table.providerSmsId,
    ),
  }),
);
