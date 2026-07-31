import { sql } from 'drizzle-orm';
import {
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
const pct = (name: string) => numeric(name, { precision: 9, scale: 4 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const marketingBudgets = pgTable(
  'marketing_budgets',
  {
    ...auditColumns(),
    budgetCode: varchar('budget_code', { length: 64 }).notNull(),
    budgetName: varchar('budget_name', { length: 180 }).notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    brandCode: varchar('brand_code', { length: 32 }).default('MSIL').notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    departmentId: uuid('department_id'),
    ownerUserId: uuid('owner_user_id').notNull(),
    approvedAmount: money('approved_amount'),
    committedAmount: money('committed_amount'),
    spentAmount: money('spent_amount'),
    oemCoopEligibleAmount: money('oem_coop_eligible_amount'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_budgets_code_uq').on(table.tenantId, table.branchId, table.budgetCode),
    yearIdx: index('mkt_budgets_year_idx').on(table.tenantId, table.fiscalYear, table.status),
    ownerIdx: index('mkt_budgets_owner_idx').on(table.tenantId, table.ownerUserId),
  }),
);

export const budgetAllocations = pgTable(
  'budget_allocations',
  {
    ...auditColumns(),
    marketingBudgetId: uuid('marketing_budget_id').notNull().references(() => marketingBudgets.id),
    allocationCode: varchar('allocation_code', { length: 64 }).notNull(),
    allocationType: varchar('allocation_type', { length: 64 }).notNull(),
    campaignId: uuid('campaign_id'),
    eventId: uuid('event_id'),
    allocatedAmount: money('allocated_amount'),
    releasedAmount: money('released_amount'),
    consumedAmount: money('consumed_amount'),
    allocatedBy: uuid('allocated_by').notNull(),
    allocatedAt: timestamp('allocated_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('allocated').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_budget_allocations_code_uq').on(table.tenantId, table.branchId, table.allocationCode),
    budgetIdx: index('mkt_budget_allocations_budget_idx').on(table.tenantId, table.branchId, table.marketingBudgetId),
    campaignIdx: index('mkt_budget_allocations_campaign_idx').on(table.tenantId, table.campaignId),
  }),
);

export const vendorMarketingSpend = pgTable(
  'vendor_marketing_spend',
  {
    ...auditColumns(),
    spendCode: varchar('spend_code', { length: 64 }).notNull(),
    vendorId: uuid('vendor_id'),
    vendorName: varchar('vendor_name', { length: 160 }).notNull(),
    vendorCategory: varchar('vendor_category', { length: 80 }).notNull(),
    campaignId: uuid('campaign_id'),
    marketingEventId: uuid('marketing_event_id'),
    spendDate: date('spend_date').notNull(),
    purchaseOrderNumber: varchar('purchase_order_number', { length: 80 }),
    committedAmount: money('committed_amount'),
    invoicedAmount: money('invoiced_amount'),
    paidAmount: money('paid_amount'),
    status: varchar('status', { length: 32 }).default('committed').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_vendor_spend_code_uq').on(table.tenantId, table.branchId, table.spendCode),
    vendorIdx: index('mkt_vendor_spend_vendor_idx').on(table.tenantId, table.vendorId),
    dateIdx: index('mkt_vendor_spend_date_idx').on(table.tenantId, table.spendDate),
  }),
);

export const invoiceMarketingCosts = pgTable(
  'invoice_marketing_costs',
  {
    ...auditColumns(),
    vendorMarketingSpendId: uuid('vendor_marketing_spend_id').references(() => vendorMarketingSpend.id),
    invoiceNumber: varchar('invoice_number', { length: 80 }).notNull(),
    vendorName: varchar('vendor_name', { length: 160 }).notNull(),
    invoiceDate: date('invoice_date').notNull(),
    taxableAmount: money('taxable_amount'),
    cgstAmount: money('cgst_amount'),
    sgstAmount: money('sgst_amount'),
    igstAmount: money('igst_amount'),
    totalAmount: money('total_amount'),
    tdsAmount: money('tds_amount'),
    paymentDueDate: date('payment_due_date'),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('booked').notNull(),
  },
  (table) => ({
    invoiceUq: uniqueIndex('mkt_invoice_costs_number_uq').on(table.tenantId, table.branchId, table.vendorName, table.invoiceNumber),
    spendIdx: index('mkt_invoice_costs_spend_idx').on(table.tenantId, table.vendorMarketingSpendId),
    dueIdx: index('mkt_invoice_costs_due_idx').on(table.tenantId, table.paymentDueDate),
  }),
);

export const roiReports = pgTable(
  'roi_reports',
  {
    ...auditColumns(),
    reportCode: varchar('report_code', { length: 64 }).notNull(),
    reportName: varchar('report_name', { length: 180 }).notNull(),
    reportPeriodFrom: date('report_period_from').notNull(),
    reportPeriodTo: date('report_period_to').notNull(),
    attributionModelId: uuid('attribution_model_id'),
    totalSpend: money('total_spend'),
    attributedRevenue: money('attributed_revenue'),
    attributedGrossMargin: money('attributed_gross_margin'),
    totalLeads: integer('total_leads').default(0).notNull(),
    totalBookings: integer('total_bookings').default(0).notNull(),
    totalDeliveries: integer('total_deliveries').default(0).notNull(),
    roiPercent: pct('roi_percent'),
    generatedBy: uuid('generated_by').notNull(),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('generated').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_roi_reports_code_uq').on(table.tenantId, table.branchId, table.reportCode),
    periodIdx: index('mkt_roi_reports_period_idx').on(table.tenantId, table.reportPeriodFrom, table.reportPeriodTo),
    statusIdx: index('mkt_roi_reports_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const marketingBudgetRevisions = pgTable(
  'marketing_budget_revisions',
  {
    ...auditColumns(),
    marketingBudgetId: uuid('marketing_budget_id').notNull().references(() => marketingBudgets.id),
    revisionNumber: integer('revision_number').notNull(),
    revisionReason: varchar('revision_reason', { length: 160 }).notNull(),
    previousAmount: money('previous_amount'),
    revisedAmount: money('revised_amount'),
    requestedBy: uuid('requested_by').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    revisionUq: uniqueIndex('mkt_budget_revisions_number_uq').on(table.tenantId, table.branchId, table.marketingBudgetId, table.revisionNumber),
    budgetIdx: index('mkt_budget_revisions_budget_idx').on(table.tenantId, table.branchId, table.marketingBudgetId),
    statusIdx: index('mkt_budget_revisions_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const coopClaims = pgTable(
  'coop_claims',
  {
    ...auditColumns(),
    claimNumber: varchar('claim_number', { length: 64 }).notNull(),
    campaignId: uuid('campaign_id'),
    marketingBudgetId: uuid('marketing_budget_id').references(() => marketingBudgets.id),
    oemProgramCode: varchar('oem_program_code', { length: 80 }).notNull(),
    claimPeriodFrom: date('claim_period_from').notNull(),
    claimPeriodTo: date('claim_period_to').notNull(),
    eligibleSpendAmount: money('eligible_spend_amount'),
    claimAmount: money('claim_amount'),
    approvedAmount: money('approved_amount'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    settlementReference: varchar('settlement_reference', { length: 120 }),
    evidencePayload: jsonRecord('evidence_payload'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    claimUq: uniqueIndex('mkt_coop_claims_number_uq').on(table.tenantId, table.branchId, table.claimNumber),
    budgetIdx: index('mkt_coop_claims_budget_idx').on(table.tenantId, table.marketingBudgetId),
    periodIdx: index('mkt_coop_claims_period_idx').on(table.tenantId, table.claimPeriodFrom, table.claimPeriodTo),
  }),
);

export const vendorContracts = pgTable(
  'vendor_contracts',
  {
    ...auditColumns(),
    contractNumber: varchar('contract_number', { length: 64 }).notNull(),
    vendorId: uuid('vendor_id'),
    vendorName: varchar('vendor_name', { length: 160 }).notNull(),
    serviceCategory: varchar('service_category', { length: 80 }).notNull(),
    startsOn: date('starts_on').notNull(),
    endsOn: date('ends_on').notNull(),
    contractValue: money('contract_value'),
    monthlyRetainer: money('monthly_retainer'),
    paymentTerms: varchar('payment_terms', { length: 120 }).notNull(),
    documentId: uuid('document_id'),
    signedBy: uuid('signed_by'),
    signedAt: timestamp('signed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('mkt_vendor_contracts_number_uq').on(table.tenantId, table.branchId, table.contractNumber),
    vendorIdx: index('mkt_vendor_contracts_vendor_idx').on(table.tenantId, table.vendorId),
    periodIdx: index('mkt_vendor_contracts_period_idx').on(table.tenantId, table.startsOn, table.endsOn),
  }),
);
