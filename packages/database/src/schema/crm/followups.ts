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

export const followupTemplates = pgTable(
  'followup_templates',
  {
    ...auditColumns(),
    templateCode: varchar('template_code', { length: 80 }).notNull(),
    templateName: varchar('template_name', { length: 160 }).notNull(),
    entityType: varchar('entity_type', { length: 40 }).notNull(),
    channel: varchar('channel', { length: 40 }).notNull(),
    triggerEvent: varchar('trigger_event', { length: 80 }).notNull(),
    delayMinutes: integer('delay_minutes').default(0).notNull(),
    priority: integer('priority').default(3).notNull(),
    subjectTemplate: varchar('subject_template', { length: 240 }),
    bodyTemplate: text('body_template').notNull(),
    variables: jsonb('variables').$type<string[]>(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_fu_tpl_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.templateCode,
    ),
    triggerIdx: index('crm_fu_tpl_trigger_idx').on(
      table.tenantId,
      table.branchId,
      table.entityType,
      table.triggerEvent,
    ),
    activeIdx: index('crm_fu_tpl_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.deletedAt,
    ),
  }),
);

export const followups = pgTable(
  'followups',
  {
    ...auditColumns(),
    followupNumber: varchar('followup_number', { length: 40 }).notNull(),
    leadId: uuid('lead_id').references(() => leads.id),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    customerId: uuid('customer_id').references(() => customers.id),
    templateId: uuid('template_id').references(() => followupTemplates.id),
    assignedTo: uuid('assigned_to').notNull(),
    assignedTeamId: uuid('assigned_team_id'),
    followupType: varchar('followup_type', { length: 40 }).notNull(),
    channel: varchar('channel', { length: 40 }).notNull(),
    priority: integer('priority').default(3).notNull(),
    status: varchar('status', { length: 40 }).default('scheduled').notNull(),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    dueAt: timestamp('due_at', { withTimezone: true }).notNull(),
    outcomeCode: varchar('outcome_code', { length: 80 }),
    nextFollowupAt: timestamp('next_followup_at', { withTimezone: true }),
    escalationLevel: integer('escalation_level').default(0).notNull(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_fu_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.followupNumber,
    ),
    leadIdx: index('crm_fu_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    enquiryIdx: index('crm_fu_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    assigneeIdx: index('crm_fu_assignee_idx').on(
      table.tenantId,
      table.branchId,
      table.assignedTo,
      table.status,
      table.dueAt,
    ),
    dueIdx: index('crm_fu_due_idx').on(table.tenantId, table.branchId, table.dueAt, table.status),
  }),
);

export const followupOutcomes = pgTable(
  'followup_outcomes',
  {
    ...auditColumns(),
    followupId: uuid('followup_id')
      .notNull()
      .references(() => followups.id),
    outcomeCode: varchar('outcome_code', { length: 80 }).notNull(),
    outcomeCategory: varchar('outcome_category', { length: 60 }).notNull(),
    disposition: varchar('disposition', { length: 80 }).notNull(),
    customerSentiment: varchar('customer_sentiment', { length: 40 }),
    contactSuccessful: boolean('contact_successful').default(false).notNull(),
    nextAction: varchar('next_action', { length: 120 }),
    nextActionAt: timestamp('next_action_at', { withTimezone: true }),
    recordedBy: uuid('recorded_by').notNull(),
    recordedAt: timestamp('recorded_at', { withTimezone: true }).defaultNow().notNull(),
    notes: text('notes'),
    structuredOutcome: jsonb('structured_outcome').$type<Record<string, unknown>>(),
  },
  (table) => ({
    followupIdx: index('crm_fu_out_followup_idx').on(
      table.tenantId,
      table.branchId,
      table.followupId,
    ),
    outcomeIdx: index('crm_fu_out_code_idx').on(
      table.tenantId,
      table.branchId,
      table.outcomeCategory,
      table.outcomeCode,
    ),
    nextActionIdx: index('crm_fu_out_next_idx').on(
      table.tenantId,
      table.branchId,
      table.nextActionAt,
    ),
  }),
);

export const followupSchedules = pgTable(
  'followup_schedules',
  {
    ...auditColumns(),
    scheduleCode: varchar('schedule_code', { length: 80 }).notNull(),
    entityType: varchar('entity_type', { length: 40 }).notNull(),
    entityId: uuid('entity_id').notNull(),
    templateId: uuid('template_id').references(() => followupTemplates.id),
    cadenceType: varchar('cadence_type', { length: 40 }).notNull(),
    startAt: timestamp('start_at', { withTimezone: true }).notNull(),
    endAt: timestamp('end_at', { withTimezone: true }),
    intervalMinutes: integer('interval_minutes'),
    maxOccurrences: integer('max_occurrences'),
    occurrencesCreated: integer('occurrences_created').default(0).notNull(),
    lastGeneratedAt: timestamp('last_generated_at', { withTimezone: true }),
    nextGenerateAt: timestamp('next_generate_at', { withTimezone: true }),
    ownerUserId: uuid('owner_user_id'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    scheduleRules: jsonb('schedule_rules').$type<Record<string, unknown>>(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_fu_sched_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.scheduleCode,
    ),
    entityIdx: index('crm_fu_sched_entity_idx').on(
      table.tenantId,
      table.branchId,
      table.entityType,
      table.entityId,
    ),
    nextIdx: index('crm_fu_sched_next_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.nextGenerateAt,
    ),
  }),
);
