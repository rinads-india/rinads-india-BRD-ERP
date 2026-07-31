import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';
import {
  campaignTouchpoints,
  leadSourceChannels,
  leadSources,
  utmCampaigns,
} from './lead_sources.js';

export const leads = pgTable(
  'leads',
  {
    ...auditColumns(),
    leadNumber: varchar('lead_number', { length: 40 }).notNull(),
    sourceId: uuid('source_id').references(() => leadSources.id),
    sourceChannelId: uuid('source_channel_id').references(() => leadSourceChannels.id),
    campaignId: uuid('campaign_id').references(() => utmCampaigns.id),
    firstTouchpointId: uuid('first_touchpoint_id').references(() => campaignTouchpoints.id),
    primaryCustomerId: uuid('primary_customer_id'),
    fullName: varchar('full_name', { length: 180 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 20 }).notNull(),
    alternateMobileNumber: varchar('alternate_mobile_number', { length: 20 }),
    email: varchar('email', { length: 180 }),
    city: varchar('city', { length: 100 }),
    pincode: varchar('pincode', { length: 12 }),
    preferredLanguage: varchar('preferred_language', { length: 40 }).default('en-IN').notNull(),
    leadType: varchar('lead_type', { length: 40 }).default('retail').notNull(),
    buyingIntent: varchar('buying_intent', { length: 40 }).default('new_vehicle').notNull(),
    status: varchar('status', { length: 40 }).default('new').notNull(),
    stage: varchar('stage', { length: 40 }).default('unqualified').notNull(),
    priority: integer('priority').default(3).notNull(),
    temperature: varchar('temperature', { length: 20 }).default('warm').notNull(),
    assignedTo: uuid('assigned_to'),
    assignedTeamId: uuid('assigned_team_id'),
    receivedAt: timestamp('received_at', { withTimezone: true }).defaultNow().notNull(),
    firstContactedAt: timestamp('first_contacted_at', { withTimezone: true }),
    qualifiedAt: timestamp('qualified_at', { withTimezone: true }),
    nextFollowupAt: timestamp('next_followup_at', { withTimezone: true }),
    lostAt: timestamp('lost_at', { withTimezone: true }),
    lostReasonCode: varchar('lost_reason_code', { length: 80 }),
    consentToContact: boolean('consent_to_contact').default(true).notNull(),
    doNotCall: boolean('do_not_call').default(false).notNull(),
    duplicateGroupKey: varchar('duplicate_group_key', { length: 120 }),
    remarks: text('remarks'),
    enrichmentData: jsonb('enrichment_data').$type<Record<string, unknown>>(),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_leads_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.leadNumber,
    ),
    mobileIdx: index('crm_leads_mobile_idx').on(table.tenantId, table.branchId, table.mobileNumber),
    statusIdx: index('crm_leads_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    assignedIdx: index('crm_leads_assigned_idx').on(
      table.tenantId,
      table.branchId,
      table.assignedTo,
      table.nextFollowupAt,
    ),
    sourceIdx: index('crm_leads_source_idx').on(
      table.tenantId,
      table.branchId,
      table.sourceId,
      table.receivedAt,
    ),
    duplicateIdx: index('crm_leads_dup_idx').on(
      table.tenantId,
      table.branchId,
      table.duplicateGroupKey,
    ),
  }),
);

export const leadScores = pgTable(
  'lead_scores',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    scoreModel: varchar('score_model', { length: 80 }).notNull(),
    scoreValue: numeric('score_value', { precision: 6, scale: 2 }).notNull(),
    grade: varchar('grade', { length: 10 }).notNull(),
    propensityBucket: varchar('propensity_bucket', { length: 40 }).notNull(),
    factors: jsonb('factors').$type<Record<string, unknown>>().notNull(),
    calculatedAt: timestamp('calculated_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    isCurrent: boolean('is_current').default(true).notNull(),
  },
  (table) => ({
    leadIdx: index('crm_scores_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    currentIdx: index('crm_scores_current_idx').on(
      table.tenantId,
      table.branchId,
      table.leadId,
      table.isCurrent,
    ),
    modelIdx: index('crm_scores_model_idx').on(table.tenantId, table.branchId, table.scoreModel),
  }),
);

export const leadScoreHistory = pgTable(
  'lead_score_history',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    leadScoreId: uuid('lead_score_id').references(() => leadScores.id),
    previousScore: numeric('previous_score', { precision: 6, scale: 2 }),
    newScore: numeric('new_score', { precision: 6, scale: 2 }).notNull(),
    previousGrade: varchar('previous_grade', { length: 10 }),
    newGrade: varchar('new_grade', { length: 10 }).notNull(),
    changeReason: varchar('change_reason', { length: 160 }).notNull(),
    changedByType: varchar('changed_by_type', { length: 40 }).default('system').notNull(),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    modelVersion: varchar('model_version', { length: 60 }),
    contributingSignals: jsonb('contributing_signals').$type<Record<string, unknown>>(),
  },
  (table) => ({
    leadIdx: index('crm_score_hist_lead_idx').on(
      table.tenantId,
      table.branchId,
      table.leadId,
      table.changedAt,
    ),
    reasonIdx: index('crm_score_hist_reason_idx').on(
      table.tenantId,
      table.branchId,
      table.changeReason,
    ),
  }),
);

export const leadAssignments = pgTable(
  'lead_assignments',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    assignedTo: uuid('assigned_to').notNull(),
    assignedBy: uuid('assigned_by'),
    teamId: uuid('team_id'),
    assignmentType: varchar('assignment_type', { length: 40 }).default('manual').notNull(),
    assignmentReason: varchar('assignment_reason', { length: 180 }),
    assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    releaseReason: varchar('release_reason', { length: 160 }),
    slaDueAt: timestamp('sla_due_at', { withTimezone: true }),
    isCurrent: boolean('is_current').default(true).notNull(),
  },
  (table) => ({
    leadIdx: index('crm_assign_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    assigneeIdx: index('crm_assign_user_idx').on(
      table.tenantId,
      table.branchId,
      table.assignedTo,
      table.isCurrent,
    ),
    slaIdx: index('crm_assign_sla_idx').on(table.tenantId, table.branchId, table.slaDueAt),
  }),
);

export const leadAssignmentRules = pgTable(
  'lead_assignment_rules',
  {
    ...auditColumns(),
    ruleCode: varchar('rule_code', { length: 60 }).notNull(),
    ruleName: varchar('rule_name', { length: 160 }).notNull(),
    sourceId: uuid('source_id').references(() => leadSources.id),
    channelId: uuid('channel_id').references(() => leadSourceChannels.id),
    brandCode: varchar('brand_code', { length: 40 }),
    modelFamily: varchar('model_family', { length: 80 }),
    city: varchar('city', { length: 100 }),
    pincodePrefix: varchar('pincode_prefix', { length: 12 }),
    priority: integer('priority').default(100).notNull(),
    routingStrategy: varchar('routing_strategy', { length: 40 }).default('round_robin').notNull(),
    targetTeamId: uuid('target_team_id'),
    targetUserId: uuid('target_user_id'),
    maxOpenLeads: integer('max_open_leads'),
    effectiveFrom: timestamp('effective_from', { withTimezone: true }).defaultNow().notNull(),
    effectiveTo: timestamp('effective_to', { withTimezone: true }),
    isActive: boolean('is_active').default(true).notNull(),
    ruleDefinition: jsonb('rule_definition').$type<Record<string, unknown>>().notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_assign_rule_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.ruleCode,
    ),
    priorityIdx: index('crm_assign_rule_pri_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.priority,
    ),
    sourceIdx: index('crm_assign_rule_src_idx').on(
      table.tenantId,
      table.branchId,
      table.sourceId,
      table.channelId,
    ),
  }),
);

export const leadDuplicates = pgTable(
  'lead_duplicates',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    duplicateLeadId: uuid('duplicate_lead_id')
      .notNull()
      .references(() => leads.id),
    matchType: varchar('match_type', { length: 40 }).notNull(),
    matchScore: numeric('match_score', { precision: 5, scale: 2 }).notNull(),
    matchKeys: jsonb('match_keys').$type<string[]>().notNull(),
    detectedAt: timestamp('detected_at', { withTimezone: true }).defaultNow().notNull(),
    resolutionStatus: varchar('resolution_status', { length: 40 }).default('open').notNull(),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    resolvedBy: uuid('resolved_by'),
    resolutionNotes: text('resolution_notes'),
  },
  (table) => ({
    pairIdx: uniqueIndex('crm_dup_pair_uidx').on(
      table.tenantId,
      table.branchId,
      table.leadId,
      table.duplicateLeadId,
    ),
    statusIdx: index('crm_dup_status_idx').on(
      table.tenantId,
      table.branchId,
      table.resolutionStatus,
    ),
    scoreIdx: index('crm_dup_score_idx').on(table.tenantId, table.branchId, table.matchScore),
  }),
);

export const leadMergeHistory = pgTable(
  'lead_merge_history',
  {
    ...auditColumns(),
    survivingLeadId: uuid('surviving_lead_id')
      .notNull()
      .references(() => leads.id),
    mergedLeadId: uuid('merged_lead_id')
      .notNull()
      .references(() => leads.id),
    mergeReason: varchar('merge_reason', { length: 160 }).notNull(),
    mergedBy: uuid('merged_by').notNull(),
    mergedAt: timestamp('merged_at', { withTimezone: true }).defaultNow().notNull(),
    fieldResolution: jsonb('field_resolution').$type<Record<string, unknown>>().notNull(),
    movedEntities: jsonb('moved_entities').$type<Record<string, unknown>>().notNull(),
    reversalAvailableUntil: timestamp('reversal_available_until', { withTimezone: true }),
  },
  (table) => ({
    survivingIdx: index('crm_merge_surv_idx').on(
      table.tenantId,
      table.branchId,
      table.survivingLeadId,
    ),
    mergedIdx: index('crm_merge_old_idx').on(table.tenantId, table.branchId, table.mergedLeadId),
    timeIdx: index('crm_merge_time_idx').on(table.tenantId, table.branchId, table.mergedAt),
  }),
);

export const leadStatusHistory = pgTable(
  'lead_status_history',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    fromStatus: varchar('from_status', { length: 40 }),
    toStatus: varchar('to_status', { length: 40 }).notNull(),
    fromStage: varchar('from_stage', { length: 40 }),
    toStage: varchar('to_stage', { length: 40 }),
    changedBy: uuid('changed_by'),
    changedByType: varchar('changed_by_type', { length: 40 }).default('user').notNull(),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 80 }),
    remarks: text('remarks'),
    nextAction: varchar('next_action', { length: 120 }),
  },
  (table) => ({
    leadIdx: index('crm_lead_status_lead_idx').on(
      table.tenantId,
      table.branchId,
      table.leadId,
      table.changedAt,
    ),
    statusIdx: index('crm_lead_status_to_idx').on(table.tenantId, table.branchId, table.toStatus),
  }),
);

export const leadTags = pgTable(
  'lead_tags',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    tagCode: varchar('tag_code', { length: 80 }).notNull(),
    tagName: varchar('tag_name', { length: 120 }).notNull(),
    tagCategory: varchar('tag_category', { length: 60 }).default('general').notNull(),
    appliedBy: uuid('applied_by'),
    appliedAt: timestamp('applied_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
  },
  (table) => ({
    leadTagIdx: uniqueIndex('crm_lead_tags_uidx').on(
      table.tenantId,
      table.branchId,
      table.leadId,
      table.tagCode,
    ),
    categoryIdx: index('crm_lead_tags_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.tagCategory,
    ),
  }),
);

export const leadInterests = pgTable(
  'lead_interests',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantId: uuid('variant_id'),
    fuelType: varchar('fuel_type', { length: 40 }),
    transmission: varchar('transmission', { length: 40 }),
    colorPreference: varchar('color_preference', { length: 80 }),
    purchaseTimeline: varchar('purchase_timeline', { length: 40 }),
    expectedBudget: numeric('expected_budget', { precision: 14, scale: 2 }),
    financeRequired: boolean('finance_required').default(false).notNull(),
    exchangeRequired: boolean('exchange_required').default(false).notNull(),
    testDriveRequired: boolean('test_drive_required').default(false).notNull(),
    preferenceRank: integer('preference_rank').default(1).notNull(),
    notes: text('notes'),
  },
  (table) => ({
    leadIdx: index('crm_interest_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    modelIdx: index('crm_interest_model_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.modelCode,
    ),
  }),
);
