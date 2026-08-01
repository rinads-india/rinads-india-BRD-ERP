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
const rate = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const quantity = (name: string) =>
  numeric(name, { precision: 12, scale: 3 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name)
    .$type<JsonRecord>()
    .default(sql`'{}'::jsonb`)
    .notNull();

export const loyaltyPointsAdjustments = pgTable(
  'loyalty_points_adjustments',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Points Adjustments')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_points_adjustments_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_points_adjustments_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_points_adjustments_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_points_adjustments_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_points_adjustments_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyFraudCases = pgTable(
  'loyalty_fraud_cases',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 }).default('Loyalty Fraud Cases').notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_fraud_cases_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_fraud_cases_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_fraud_cases_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_fraud_cases_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_fraud_cases_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyFraudCaseEvents = pgTable(
  'loyalty_fraud_case_events',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Fraud Case Events')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_fraud_case_events_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_fraud_case_events_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_fraud_case_events_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_fraud_case_events_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_fraud_case_events_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyStatementRuns = pgTable(
  'loyalty_statement_runs',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Statement Runs')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_statement_runs_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_statement_runs_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_statement_runs_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_statement_runs_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_statement_runs_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyMemberStatements = pgTable(
  'loyalty_member_statements',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Member Statements')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_member_statements_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_member_statements_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_member_statements_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_member_statements_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_member_statements_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyPartnerInvoices = pgTable(
  'loyalty_partner_invoices',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Partner Invoices')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_partner_invoices_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_partner_invoices_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_partner_invoices_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_partner_invoices_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_partner_invoices_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyPartnerInvoiceLines = pgTable(
  'loyalty_partner_invoice_lines',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Partner Invoice Lines')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_partner_invoice_lines_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_partner_invoice_lines_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_partner_invoice_lines_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_partner_invoice_lines_owner_idx').on(
      table.tenantId,
      table.ownerUserId,
    ),
    effectiveIdx: index('loyalty_partner_invoice_lines_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const loyaltyDataQualityIssues = pgTable(
  'loyalty_data_quality_issues',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Loyalty Data Quality Issues')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    memberId: uuid('member_id'),
    partnerMerchantId: uuid('partner_merchant_id'),
    transactionType: varchar('transaction_type', { length: 64 }).notNull(),
    pointsDelta: quantity('points_delta'),
    rupeeValue: money('rupee_value'),
    reconciliationStatus: varchar('reconciliation_status', { length: 32 })
      .default('open')
      .notNull(),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ledgerPayload: jsonRecord('ledger_payload'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('loyalty_data_quality_issues_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('loyalty_data_quality_issues_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('loyalty_data_quality_issues_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('loyalty_data_quality_issues_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('loyalty_data_quality_issues_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);
