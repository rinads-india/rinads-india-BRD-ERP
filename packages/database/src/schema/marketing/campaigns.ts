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
const percent = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const campaigns = pgTable(
  'campaigns',
  {
    ...auditColumns(),
    campaignCode: varchar('campaign_code', { length: 64 }).notNull(),
    campaignName: varchar('campaign_name', { length: 180 }).notNull(),
    campaignType: varchar('campaign_type', { length: 48 }).notNull(),
    objective: varchar('objective', { length: 80 }).notNull(),
    brandCode: varchar('brand_code', { length: 32 }).default('MSIL').notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    modelFamily: varchar('model_family', { length: 80 }),
    targetSegment: varchar('target_segment', { length: 80 }).notNull(),
    ownerUserId: uuid('owner_user_id').notNull(),
    costCenterCode: varchar('cost_center_code', { length: 64 }).default('MARKETING').notNull(),
    startsOn: date('starts_on').notNull(),
    endsOn: date('ends_on').notNull(),
    plannedBudget: money('planned_budget'),
    expectedLeads: integer('expected_leads').default(0).notNull(),
    expectedBookings: integer('expected_bookings').default(0).notNull(),
    creativeBrief: text('creative_brief'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaigns_code_uq').on(table.tenantId, table.branchId, table.campaignCode),
    tenantIdx: index('mkt_campaigns_tenant_idx').on(table.tenantId, table.branchId),
    ownerIdx: index('mkt_campaigns_owner_idx').on(table.tenantId, table.ownerUserId),
    periodIdx: index('mkt_campaigns_period_idx').on(table.tenantId, table.startsOn, table.endsOn),
    statusIdx: index('mkt_campaigns_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const campaignBudgets = pgTable(
  'campaign_budgets',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    budgetCode: varchar('budget_code', { length: 64 }).notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    budgetHead: varchar('budget_head', { length: 80 }).notNull(),
    approvedAmount: money('approved_amount'),
    committedAmount: money('committed_amount'),
    spentAmount: money('spent_amount'),
    accrualAmount: money('accrual_amount'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('proposed').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaign_budgets_code_uq').on(table.tenantId, table.branchId, table.budgetCode),
    campaignIdx: index('mkt_campaign_budgets_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    headIdx: index('mkt_campaign_budgets_head_idx').on(table.tenantId, table.fiscalYear, table.budgetHead),
    statusIdx: index('mkt_campaign_budgets_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const campaignChannels = pgTable(
  'campaign_channels',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    channelType: varchar('channel_type', { length: 48 }).notNull(),
    channelName: varchar('channel_name', { length: 120 }).notNull(),
    providerName: varchar('provider_name', { length: 120 }),
    plannedSpend: money('planned_spend'),
    actualSpend: money('actual_spend'),
    plannedLeads: integer('planned_leads').default(0).notNull(),
    actualLeads: integer('actual_leads').default(0).notNull(),
    launchAt: timestamp('launch_at', { withTimezone: true }),
    pausedAt: timestamp('paused_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    campaignIdx: index('mkt_campaign_channels_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    channelIdx: index('mkt_campaign_channels_channel_idx').on(table.tenantId, table.channelType, table.status),
    launchIdx: index('mkt_campaign_channels_launch_idx').on(table.tenantId, table.launchAt),
  }),
);

export const campaignAssets = pgTable(
  'campaign_assets',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    assetCode: varchar('asset_code', { length: 64 }).notNull(),
    assetName: varchar('asset_name', { length: 180 }).notNull(),
    assetType: varchar('asset_type', { length: 48 }).notNull(),
    languageCode: varchar('language_code', { length: 12 }).default('en-IN').notNull(),
    storageObjectId: uuid('storage_object_id'),
    publicUrl: text('public_url'),
    checksumSha256: varchar('checksum_sha256', { length: 96 }),
    validFrom: date('valid_from'),
    validTo: date('valid_to'),
    isOemApproved: boolean('is_oem_approved').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaign_assets_code_uq').on(table.tenantId, table.branchId, table.assetCode),
    campaignIdx: index('mkt_campaign_assets_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    typeIdx: index('mkt_campaign_assets_type_idx').on(table.tenantId, table.assetType, table.status),
  }),
);

export const campaignApprovals = pgTable(
  'campaign_approvals',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    approvalLevel: varchar('approval_level', { length: 64 }).notNull(),
    approverRole: varchar('approver_role', { length: 80 }).notNull(),
    approverUserId: uuid('approver_user_id'),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
    decisionRemarks: text('decision_remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    campaignIdx: index('mkt_campaign_approvals_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    approverIdx: index('mkt_campaign_approvals_approver_idx').on(table.tenantId, table.approverUserId, table.status),
    requestedIdx: index('mkt_campaign_approvals_requested_idx').on(table.tenantId, table.requestedAt),
  }),
);

export const campaignStatusHistory = pgTable(
  'campaign_status_history',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    changedBy: uuid('changed_by').notNull(),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 64 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    campaignIdx: index('mkt_campaign_status_hist_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    changedIdx: index('mkt_campaign_status_hist_changed_idx').on(table.tenantId, table.changedAt),
  }),
);

export const campaignKpis = pgTable(
  'campaign_kpis',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    kpiDate: date('kpi_date').notNull(),
    impressions: integer('impressions').default(0).notNull(),
    clicks: integer('clicks').default(0).notNull(),
    leads: integer('leads').default(0).notNull(),
    qualifiedLeads: integer('qualified_leads').default(0).notNull(),
    enquiries: integer('enquiries').default(0).notNull(),
    testDrives: integer('test_drives').default(0).notNull(),
    bookings: integer('bookings').default(0).notNull(),
    retailDeliveries: integer('retail_deliveries').default(0).notNull(),
    spendAmount: money('spend_amount'),
    revenueAttributed: money('revenue_attributed'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    dateUq: uniqueIndex('mkt_campaign_kpis_date_uq').on(table.tenantId, table.branchId, table.campaignId, table.kpiDate),
    campaignIdx: index('mkt_campaign_kpis_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    dateIdx: index('mkt_campaign_kpis_date_idx').on(table.tenantId, table.kpiDate),
  }),
);

export const campaignSegments = pgTable(
  'campaign_segments',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    segmentCode: varchar('segment_code', { length: 64 }).notNull(),
    segmentName: varchar('segment_name', { length: 160 }).notNull(),
    segmentType: varchar('segment_type', { length: 48 }).notNull(),
    city: varchar('city', { length: 80 }),
    stateCode: varchar('state_code', { length: 8 }).default('KL').notNull(),
    vehicleModelInterest: varchar('vehicle_model_interest', { length: 80 }),
    minBudgetAmount: money('min_budget_amount'),
    maxBudgetAmount: money('max_budget_amount'),
    criteria: jsonRecord('criteria'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaign_segments_code_uq').on(table.tenantId, table.branchId, table.segmentCode),
    campaignIdx: index('mkt_campaign_segments_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    typeIdx: index('mkt_campaign_segments_type_idx').on(table.tenantId, table.segmentType, table.status),
  }),
);

export const campaignAudiences = pgTable(
  'campaign_audiences',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    campaignSegmentId: uuid('campaign_segment_id').references(() => campaignSegments.id),
    audienceCode: varchar('audience_code', { length: 64 }).notNull(),
    sourceSystem: varchar('source_system', { length: 64 }).notNull(),
    customerCount: integer('customer_count').default(0).notNull(),
    consentedCount: integer('consented_count').default(0).notNull(),
    suppressionCount: integer('suppression_count').default(0).notNull(),
    refreshFrequency: varchar('refresh_frequency', { length: 32 }).default('manual').notNull(),
    lastRefreshedAt: timestamp('last_refreshed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('ready').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaign_audiences_code_uq').on(table.tenantId, table.branchId, table.audienceCode),
    campaignIdx: index('mkt_campaign_audiences_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    segmentIdx: index('mkt_campaign_audiences_segment_idx').on(table.tenantId, table.campaignSegmentId),
  }),
);

export const campaignOfferRules = pgTable(
  'campaign_offer_rules',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    ruleCode: varchar('rule_code', { length: 64 }).notNull(),
    offerType: varchar('offer_type', { length: 48 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }),
    variantCode: varchar('variant_code', { length: 80 }),
    minBookingAmount: money('min_booking_amount'),
    benefitAmount: money('benefit_amount'),
    benefitPercent: percent('benefit_percent'),
    validFrom: date('valid_from').notNull(),
    validTo: date('valid_to').notNull(),
    approvalReference: varchar('approval_reference', { length: 120 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaign_offer_rules_code_uq').on(table.tenantId, table.branchId, table.ruleCode),
    campaignIdx: index('mkt_campaign_offer_rules_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    modelIdx: index('mkt_campaign_offer_rules_model_idx').on(table.tenantId, table.modelCode, table.status),
  }),
);

export const campaignTasks = pgTable(
  'campaign_tasks',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    taskCode: varchar('task_code', { length: 64 }).notNull(),
    taskName: varchar('task_name', { length: 180 }).notNull(),
    taskType: varchar('task_type', { length: 48 }).notNull(),
    assignedTo: uuid('assigned_to').notNull(),
    dueAt: timestamp('due_at', { withTimezone: true }).notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    priority: integer('priority').default(3).notNull(),
    checklist: jsonRecord('checklist'),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_campaign_tasks_code_uq').on(table.tenantId, table.branchId, table.taskCode),
    campaignIdx: index('mkt_campaign_tasks_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    assigneeIdx: index('mkt_campaign_tasks_assignee_idx').on(table.tenantId, table.assignedTo, table.status),
    dueIdx: index('mkt_campaign_tasks_due_idx').on(table.tenantId, table.dueAt),
  }),
);

export const campaignExpenses = pgTable(
  'campaign_expenses',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').notNull().references(() => campaigns.id),
    expenseNumber: varchar('expense_number', { length: 64 }).notNull(),
    vendorId: uuid('vendor_id'),
    vendorName: varchar('vendor_name', { length: 160 }).notNull(),
    expenseType: varchar('expense_type', { length: 64 }).notNull(),
    expenseDate: date('expense_date').notNull(),
    invoiceNumber: varchar('invoice_number', { length: 80 }),
    taxableAmount: money('taxable_amount'),
    gstAmount: money('gst_amount'),
    totalAmount: money('total_amount'),
    paymentStatus: varchar('payment_status', { length: 32 }).default('unpaid').notNull(),
    status: varchar('status', { length: 32 }).default('booked').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('mkt_campaign_expenses_number_uq').on(table.tenantId, table.branchId, table.expenseNumber),
    campaignIdx: index('mkt_campaign_expenses_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    vendorIdx: index('mkt_campaign_expenses_vendor_idx').on(table.tenantId, table.vendorId),
    dateIdx: index('mkt_campaign_expenses_date_idx').on(table.tenantId, table.expenseDate),
  }),
);
