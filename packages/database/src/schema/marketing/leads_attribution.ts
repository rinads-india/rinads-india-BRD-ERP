import { sql } from 'drizzle-orm';
import {
  boolean,
  date,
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

import { auditColumns, type JsonRecord } from '../_base.js';

const money = (name: string) => numeric(name, { precision: 14, scale: 2 }).default('0').notNull();
const ratio = (name: string) => numeric(name, { precision: 9, scale: 4 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const attributionModels = pgTable(
  'attribution_models',
  {
    ...auditColumns(),
    modelCode: varchar('model_code', { length: 64 }).notNull(),
    modelName: varchar('model_name', { length: 160 }).notNull(),
    modelType: varchar('model_type', { length: 48 }).notNull(),
    lookbackDays: integer('lookback_days').default(30).notNull(),
    conversionWindowDays: integer('conversion_window_days').default(90).notNull(),
    defaultWeight: ratio('default_weight'),
    channelWeights: jsonRecord('channel_weights'),
    isDefault: boolean('is_default').default(false).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_attr_models_code_uq').on(table.tenantId, table.branchId, table.modelCode),
    typeIdx: index('mkt_attr_models_type_idx').on(table.tenantId, table.modelType, table.status),
    defaultIdx: index('mkt_attr_models_default_idx').on(table.tenantId, table.branchId, table.isDefault),
  }),
);

export const attributionTouchpoints = pgTable(
  'attribution_touchpoints',
  {
    ...auditColumns(),
    leadId: uuid('lead_id').notNull(),
    campaignId: uuid('campaign_id'),
    attributionModelId: uuid('attribution_model_id').references(() => attributionModels.id),
    touchpointKey: varchar('touchpoint_key', { length: 120 }).notNull(),
    touchpointType: varchar('touchpoint_type', { length: 48 }).notNull(),
    channelType: varchar('channel_type', { length: 48 }).notNull(),
    sourceName: varchar('source_name', { length: 120 }),
    medium: varchar('medium', { length: 80 }),
    campaignCode: varchar('campaign_code', { length: 80 }),
    utmSource: varchar('utm_source', { length: 120 }),
    utmMedium: varchar('utm_medium', { length: 120 }),
    utmCampaign: varchar('utm_campaign', { length: 160 }),
    occurredAt: timestamp('occurred_at', { withTimezone: true }).notNull(),
    attributionWeight: ratio('attribution_weight'),
    rawPayload: jsonRecord('raw_payload'),
    status: varchar('status', { length: 32 }).default('captured').notNull(),
  },
  (table) => ({
    keyUq: uniqueIndex('mkt_attr_touchpoints_key_uq').on(table.tenantId, table.branchId, table.touchpointKey),
    leadIdx: index('mkt_attr_touchpoints_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    campaignIdx: index('mkt_attr_touchpoints_campaign_idx').on(table.tenantId, table.campaignId),
    occurredIdx: index('mkt_attr_touchpoints_occurred_idx').on(table.tenantId, table.occurredAt),
  }),
);

export const conversionEvents = pgTable(
  'conversion_events',
  {
    ...auditColumns(),
    conversionKey: varchar('conversion_key', { length: 120 }).notNull(),
    leadId: uuid('lead_id').notNull(),
    enquiryId: uuid('enquiry_id'),
    bookingId: uuid('booking_id'),
    campaignId: uuid('campaign_id'),
    conversionType: varchar('conversion_type', { length: 48 }).notNull(),
    conversionStage: varchar('conversion_stage', { length: 48 }).notNull(),
    conversionValue: money('conversion_value'),
    occurredAt: timestamp('occurred_at', { withTimezone: true }).notNull(),
    attributionTouchpointId: uuid('attribution_touchpoint_id').references(() => attributionTouchpoints.id),
    attributionWeight: ratio('attribution_weight'),
    status: varchar('status', { length: 32 }).default('valid').notNull(),
  },
  (table) => ({
    keyUq: uniqueIndex('mkt_conversion_events_key_uq').on(table.tenantId, table.branchId, table.conversionKey),
    leadIdx: index('mkt_conversion_events_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    bookingIdx: index('mkt_conversion_events_booking_idx').on(table.tenantId, table.bookingId),
    occurredIdx: index('mkt_conversion_events_occurred_idx').on(table.tenantId, table.occurredAt),
  }),
);

export const roiSnapshots = pgTable(
  'roi_snapshots',
  {
    ...auditColumns(),
    snapshotDate: date('snapshot_date').notNull(),
    campaignId: uuid('campaign_id').notNull(),
    attributionModelId: uuid('attribution_model_id').references(() => attributionModels.id),
    spendAmount: money('spend_amount'),
    attributedRevenue: money('attributed_revenue'),
    grossMarginAmount: money('gross_margin_amount'),
    leads: integer('leads').default(0).notNull(),
    bookings: integer('bookings').default(0).notNull(),
    deliveries: integer('deliveries').default(0).notNull(),
    costPerLead: money('cost_per_lead'),
    costPerBooking: money('cost_per_booking'),
    roiPercent: ratio('roi_percent'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    snapshotUq: uniqueIndex('mkt_roi_snapshots_date_uq').on(table.tenantId, table.branchId, table.campaignId, table.snapshotDate),
    campaignIdx: index('mkt_roi_snapshots_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    dateIdx: index('mkt_roi_snapshots_date_idx').on(table.tenantId, table.snapshotDate),
  }),
);

export const costPerLeadDaily = pgTable(
  'cost_per_lead_daily',
  {
    ...auditColumns(),
    metricDate: date('metric_date').notNull(),
    campaignId: uuid('campaign_id'),
    channelType: varchar('channel_type', { length: 48 }).notNull(),
    sourceName: varchar('source_name', { length: 120 }),
    spendAmount: money('spend_amount'),
    leadCount: integer('lead_count').default(0).notNull(),
    qualifiedLeadCount: integer('qualified_lead_count').default(0).notNull(),
    cplAmount: money('cpl_amount'),
    qualifiedCplAmount: money('qualified_cpl_amount'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_cpl_daily_metric_uq').on(table.tenantId, table.branchId, table.metricDate, table.channelType, table.campaignId),
    campaignIdx: index('mkt_cpl_daily_campaign_idx').on(table.tenantId, table.campaignId),
    dateIdx: index('mkt_cpl_daily_date_idx').on(table.tenantId, table.metricDate),
  }),
);

export const attributionRules = pgTable(
  'attribution_rules',
  {
    ...auditColumns(),
    attributionModelId: uuid('attribution_model_id').notNull().references(() => attributionModels.id),
    ruleCode: varchar('rule_code', { length: 64 }).notNull(),
    ruleName: varchar('rule_name', { length: 160 }).notNull(),
    rulePriority: integer('rule_priority').default(100).notNull(),
    matchField: varchar('match_field', { length: 80 }).notNull(),
    matchOperator: varchar('match_operator', { length: 32 }).notNull(),
    matchValue: varchar('match_value', { length: 240 }).notNull(),
    assignedWeight: ratio('assigned_weight'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_attr_rules_code_uq').on(table.tenantId, table.branchId, table.ruleCode),
    modelIdx: index('mkt_attr_rules_model_idx').on(table.tenantId, table.attributionModelId, table.status),
    priorityIdx: index('mkt_attr_rules_priority_idx').on(table.tenantId, table.rulePriority),
  }),
);

export const leadSourcePerformanceDaily = pgTable(
  'lead_source_performance_daily',
  {
    ...auditColumns(),
    metricDate: date('metric_date').notNull(),
    leadSourceId: uuid('lead_source_id'),
    leadSourceCode: varchar('lead_source_code', { length: 80 }).notNull(),
    campaignId: uuid('campaign_id'),
    leadsReceived: integer('leads_received').default(0).notNull(),
    leadsContacted: integer('leads_contacted').default(0).notNull(),
    enquiriesCreated: integer('enquiries_created').default(0).notNull(),
    bookingsCreated: integer('bookings_created').default(0).notNull(),
    avgFirstResponseMinutes: integer('avg_first_response_minutes').default(0).notNull(),
    spendAmount: money('spend_amount'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_lead_source_perf_metric_uq').on(table.tenantId, table.branchId, table.metricDate, table.leadSourceCode),
    sourceIdx: index('mkt_lead_source_perf_source_idx').on(table.tenantId, table.leadSourceCode),
    campaignIdx: index('mkt_lead_source_perf_campaign_idx').on(table.tenantId, table.campaignId),
  }),
);

export const channelFunnelDaily = pgTable(
  'channel_funnel_daily',
  {
    ...auditColumns(),
    metricDate: date('metric_date').notNull(),
    channelType: varchar('channel_type', { length: 48 }).notNull(),
    campaignId: uuid('campaign_id'),
    impressions: integer('impressions').default(0).notNull(),
    clicks: integer('clicks').default(0).notNull(),
    formStarts: integer('form_starts').default(0).notNull(),
    formSubmissions: integer('form_submissions').default(0).notNull(),
    leadsCreated: integer('leads_created').default(0).notNull(),
    qualifiedLeads: integer('qualified_leads').default(0).notNull(),
    bookings: integer('bookings').default(0).notNull(),
    dropoffReasons: jsonRecord('dropoff_reasons'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_channel_funnel_metric_uq').on(table.tenantId, table.branchId, table.metricDate, table.channelType, table.campaignId),
    channelIdx: index('mkt_channel_funnel_channel_idx').on(table.tenantId, table.channelType, table.metricDate),
    campaignIdx: index('mkt_channel_funnel_campaign_idx').on(table.tenantId, table.campaignId),
  }),
);

export const attributionDisputes = pgTable(
  'attribution_disputes',
  {
    ...auditColumns(),
    disputeNumber: varchar('dispute_number', { length: 64 }).notNull(),
    conversionEventId: uuid('conversion_event_id').notNull().references(() => conversionEvents.id),
    raisedBy: uuid('raised_by').notNull(),
    raisedAt: timestamp('raised_at', { withTimezone: true }).defaultNow().notNull(),
    disputeReason: varchar('dispute_reason', { length: 120 }).notNull(),
    requestedModelId: uuid('requested_model_id').references(() => attributionModels.id),
    resolution: varchar('resolution', { length: 80 }),
    resolvedBy: uuid('resolved_by'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('mkt_attr_disputes_number_uq').on(table.tenantId, table.branchId, table.disputeNumber),
    eventIdx: index('mkt_attr_disputes_event_idx').on(table.tenantId, table.conversionEventId),
    statusIdx: index('mkt_attr_disputes_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);
