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

import { auditColumns } from '../_base.js';

export const paymentLinks = pgTable(
  'payment_links',
  {
    ...auditColumns(),
    linkNumber: varchar('link_number', { length: 80 }).notNull(),
    provider: varchar('provider', { length: 60 }).notNull(),
    gatewayAccountId: uuid('gateway_account_id'),
    customerId: uuid('customer_id'),
    referenceType: varchar('reference_type', { length: 60 }).notNull(),
    referenceId: uuid('reference_id').notNull(),
    amount: numeric('amount', { precision: 14, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('INR').notNull(),
    description: text('description'),
    shortUrl: text('short_url'),
    providerLinkId: varchar('provider_link_id', { length: 160 }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('created').notNull(),
    linkMetadata: jsonb('link_metadata').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('finance_pay_link_no_uidx').on(table.tenantId, table.linkNumber),
    providerIdx: index('finance_pay_link_provider_idx').on(table.tenantId, table.provider, table.providerLinkId),
    refIdx: index('finance_pay_link_ref_idx').on(table.tenantId, table.referenceType, table.referenceId),
    statusIdx: index('finance_pay_link_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const paymentGatewayTransactions = pgTable(
  'payment_gateway_transactions',
  {
    ...auditColumns(),
    transactionNumber: varchar('transaction_number', { length: 80 }).notNull(),
    paymentLinkId: uuid('payment_link_id').references(() => paymentLinks.id),
    provider: varchar('provider', { length: 60 }).notNull(),
    providerPaymentId: varchar('provider_payment_id', { length: 160 }).notNull(),
    providerOrderId: varchar('provider_order_id', { length: 160 }),
    customerId: uuid('customer_id'),
    amount: numeric('amount', { precision: 14, scale: 2 }).notNull(),
    feeAmount: numeric('fee_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    netAmount: numeric('net_amount', { precision: 14, scale: 2 }).notNull(),
    paymentMethod: varchar('payment_method', { length: 60 }),
    bankReference: varchar('bank_reference', { length: 120 }),
    capturedAt: timestamp('captured_at', { withTimezone: true }),
    settledAt: timestamp('settled_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('authorized').notNull(),
    gatewayPayload: jsonb('gateway_payload').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('finance_pg_txn_no_uidx').on(table.tenantId, table.transactionNumber),
    providerIdx: uniqueIndex('finance_pg_txn_provider_uidx').on(table.tenantId, table.provider, table.providerPaymentId),
    linkIdx: index('finance_pg_txn_link_idx').on(table.tenantId, table.paymentLinkId),
    settlementIdx: index('finance_pg_txn_settle_idx').on(table.tenantId, table.status, table.settledAt),
  }),
);

export const refunds = pgTable(
  'refunds',
  {
    ...auditColumns(),
    refundNumber: varchar('refund_number', { length: 80 }).notNull(),
    paymentGatewayTransactionId: uuid('payment_gateway_transaction_id').references(
      () => paymentGatewayTransactions.id,
    ),
    providerRefundId: varchar('provider_refund_id', { length: 160 }),
    customerId: uuid('customer_id'),
    referenceType: varchar('reference_type', { length: 60 }),
    referenceId: uuid('reference_id'),
    refundReason: varchar('refund_reason', { length: 120 }).notNull(),
    requestedAmount: numeric('requested_amount', { precision: 14, scale: 2 }).notNull(),
    approvedAmount: numeric('approved_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    processedAmount: numeric('processed_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    requestedBy: uuid('requested_by'),
    approvedBy: uuid('approved_by'),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('requested').notNull(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('finance_refund_no_uidx').on(table.tenantId, table.refundNumber),
    txnIdx: index('finance_refund_txn_idx').on(table.tenantId, table.paymentGatewayTransactionId),
    refIdx: index('finance_refund_ref_idx').on(table.tenantId, table.referenceType, table.referenceId),
    statusIdx: index('finance_refund_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const bankReconciliations = pgTable(
  'bank_reconciliations',
  {
    ...auditColumns(),
    reconciliationNumber: varchar('reconciliation_number', { length: 80 }).notNull(),
    bankAccountId: uuid('bank_account_id').notNull(),
    statementNumber: varchar('statement_number', { length: 120 }),
    statementStartDate: date('statement_start_date').notNull(),
    statementEndDate: date('statement_end_date').notNull(),
    openingBalance: numeric('opening_balance', { precision: 16, scale: 2 }).notNull(),
    closingBalance: numeric('closing_balance', { precision: 16, scale: 2 }).notNull(),
    matchedAmount: numeric('matched_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    unmatchedAmount: numeric('unmatched_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    importedAt: timestamp('imported_at', { withTimezone: true }).defaultNow().notNull(),
    reconciledBy: uuid('reconciled_by'),
    reconciledAt: timestamp('reconciled_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('imported').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('finance_bank_rec_no_uidx').on(table.tenantId, table.reconciliationNumber),
    accountIdx: index('finance_bank_rec_account_idx').on(table.tenantId, table.bankAccountId, table.statementEndDate),
    statusIdx: index('finance_bank_rec_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const bankReconciliationLines = pgTable(
  'bank_reconciliation_lines',
  {
    ...auditColumns(),
    bankReconciliationId: uuid('bank_reconciliation_id')
      .notNull()
      .references(() => bankReconciliations.id),
    lineNumber: integer('line_number').notNull(),
    transactionDate: date('transaction_date').notNull(),
    valueDate: date('value_date'),
    description: text('description').notNull(),
    bankReference: varchar('bank_reference', { length: 160 }),
    debitAmount: numeric('debit_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    creditAmount: numeric('credit_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    runningBalance: numeric('running_balance', { precision: 16, scale: 2 }),
    matchedReferenceType: varchar('matched_reference_type', { length: 60 }),
    matchedReferenceId: uuid('matched_reference_id'),
    matchedAt: timestamp('matched_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('unmatched').notNull(),
  },
  (table) => ({
    recIdx: index('finance_bank_rec_line_rec_idx').on(table.tenantId, table.bankReconciliationId),
    bankRefIdx: index('finance_bank_rec_line_ref_idx').on(table.tenantId, table.bankReference),
    matchIdx: index('finance_bank_rec_line_match_idx').on(table.tenantId, table.matchedReferenceType, table.matchedReferenceId),
    statusIdx: index('finance_bank_rec_line_status_idx').on(table.tenantId, table.status),
  }),
);

export const chargebacks = pgTable(
  'chargebacks',
  {
    ...auditColumns(),
    chargebackNumber: varchar('chargeback_number', { length: 80 }).notNull(),
    paymentGatewayTransactionId: uuid('payment_gateway_transaction_id').references(
      () => paymentGatewayTransactions.id,
    ),
    providerDisputeId: varchar('provider_dispute_id', { length: 160 }),
    customerId: uuid('customer_id'),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    disputedAmount: numeric('disputed_amount', { precision: 14, scale: 2 }).notNull(),
    feeAmount: numeric('fee_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    receivedAt: timestamp('received_at', { withTimezone: true }).notNull(),
    responseDueAt: timestamp('response_due_at', { withTimezone: true }),
    evidenceSubmittedAt: timestamp('evidence_submitted_at', { withTimezone: true }),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    outcome: varchar('outcome', { length: 40 }),
    status: varchar('status', { length: 40 }).default('open').notNull(),
    evidence: jsonb('evidence').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('finance_chargeback_no_uidx').on(table.tenantId, table.chargebackNumber),
    txnIdx: index('finance_chargeback_txn_idx').on(table.tenantId, table.paymentGatewayTransactionId),
    dueIdx: index('finance_chargeback_due_idx').on(table.tenantId, table.status, table.responseDueAt),
    statusIdx: index('finance_chargeback_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);
