import {
  boolean,
  date,
  integer,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { vendorBills, vendorCreditNotes, vendorDebitNotes } from './invoices.js';
import { vendors } from './vendors.js';
import { amount, jsonRecord, procurementTable, rate } from './_helpers.js';

export const vendorPaymentBatches = procurementTable(
  'vendor_payment_batches',
  'pr_pay_batch',
  {
    batchNumber: varchar('batch_number', { length: 80 }).notNull(),
    batchDate: date('batch_date').notNull(),
    paymentMode: varchar('payment_mode', { length: 48 }).notNull(),
    bankAccountId: uuid('bank_account_id'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    totalPayments: integer('total_payments').default(0).notNull(),
    totalAmount: amount('total_amount'),
    preparedBy: uuid('prepared_by').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    executedAt: timestamp('executed_at', { withTimezone: true }),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_pay_batch_no_uq').on(table.tenantId, table.batchNumber),
  }),
);

export const vendorPayments = procurementTable(
  'vendor_payments',
  'pr_pay',
  {
    paymentNumber: varchar('payment_number', { length: 80 }).notNull(),
    batchId: uuid('batch_id').references(() => vendorPaymentBatches.id),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    paymentDate: date('payment_date').notNull(),
    paymentMode: varchar('payment_mode', { length: 48 }).notNull(),
    bankReference: varchar('bank_reference', { length: 120 }),
    grossAmount: amount('gross_amount'),
    deductionAmount: amount('deduction_amount'),
    netAmount: amount('net_amount'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    executedBy: uuid('executed_by'),
    executedAt: timestamp('executed_at', { withTimezone: true }),
    failureReason: text('failure_reason'),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_pay_no_uq').on(table.tenantId, table.paymentNumber),
  }),
);

export const vendorPaymentAllocations = procurementTable(
  'vendor_payment_allocations',
  'pr_pay_alloc',
  {
    paymentId: uuid('payment_id')
      .notNull()
      .references(() => vendorPayments.id),
    vendorBillId: uuid('vendor_bill_id').references(() => vendorBills.id),
    vendorDebitNoteId: uuid('vendor_debit_note_id').references(() => vendorDebitNotes.id),
    vendorCreditNoteId: uuid('vendor_credit_note_id').references(() => vendorCreditNotes.id),
    allocationType: varchar('allocation_type', { length: 48 }).default('bill').notNull(),
    allocationAmount: amount('allocation_amount'),
    discountTakenAmount: amount('discount_taken_amount'),
    allocatedAt: timestamp('allocated_at', { withTimezone: true }).defaultNow().notNull(),
  },
);

export const vendorAdvances = procurementTable(
  'vendor_advances',
  'pr_adv',
  {
    advanceNumber: varchar('advance_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    poId: uuid('po_id'),
    requestDate: date('request_date').notNull(),
    advanceAmount: amount('advance_amount'),
    adjustedAmount: amount('adjusted_amount'),
    balanceAmount: amount('balance_amount'),
    purpose: text('purpose').notNull(),
    requestedBy: uuid('requested_by').notNull(),
    approvedBy: uuid('approved_by'),
    paidAt: timestamp('paid_at', { withTimezone: true }),
  },
  (table) => ({
    advanceUq: uniqueIndex('pr_adv_no_uq').on(table.tenantId, table.advanceNumber),
  }),
);

export const vendorAdvanceAdjustments = procurementTable(
  'vendor_advance_adjustments',
  'pr_adv_adj',
  {
    advanceId: uuid('advance_id')
      .notNull()
      .references(() => vendorAdvances.id),
    vendorBillId: uuid('vendor_bill_id')
      .notNull()
      .references(() => vendorBills.id),
    adjustmentNumber: varchar('adjustment_number', { length: 80 }).notNull(),
    adjustmentDate: date('adjustment_date').notNull(),
    adjustmentAmount: amount('adjustment_amount'),
    adjustedBy: uuid('adjusted_by').notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    adjustmentUq: uniqueIndex('pr_adv_adj_no_uq').on(table.tenantId, table.adjustmentNumber),
  }),
);

export const tdsDeductions = procurementTable('tds_deductions', 'pr_tds', {
  vendorBillId: uuid('vendor_bill_id').references(() => vendorBills.id),
  paymentId: uuid('payment_id').references(() => vendorPayments.id),
  vendorId: uuid('vendor_id')
    .notNull()
    .references(() => vendors.id),
  sectionCode: varchar('section_code', { length: 24 }).notNull(),
  certificateNumber: varchar('certificate_number', { length: 80 }),
  baseAmount: amount('base_amount'),
  deductionRate: rate('deduction_rate'),
  deductionAmount: amount('deduction_amount'),
  challanNumber: varchar('challan_number', { length: 80 }),
  deductedOn: date('deducted_on').notNull(),
  depositedOn: date('deposited_on'),
});

export const paymentAdvices = procurementTable(
  'payment_advices',
  'pr_pay_adv',
  {
    adviceNumber: varchar('advice_number', { length: 80 }).notNull(),
    paymentId: uuid('payment_id')
      .notNull()
      .references(() => vendorPayments.id),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    sentToEmail: varchar('sent_to_email', { length: 160 }),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    deliveryStatus: varchar('delivery_status', { length: 32 }).default('pending').notNull(),
    advicePayload: jsonRecord('advice_payload'),
  },
  (table) => ({
    adviceUq: uniqueIndex('pr_pay_adv_no_uq').on(table.tenantId, table.adviceNumber),
  }),
);

export const vendorPaymentInstruments = procurementTable(
  'vendor_payment_instruments',
  'pr_pay_inst',
  {
    paymentId: uuid('payment_id')
      .notNull()
      .references(() => vendorPayments.id),
    instrumentType: varchar('instrument_type', { length: 48 }).notNull(),
    instrumentNumber: varchar('instrument_number', { length: 120 }).notNull(),
    instrumentDate: date('instrument_date').notNull(),
    clearingDate: date('clearing_date'),
    amount: amount('amount'),
    issuingBankName: varchar('issuing_bank_name', { length: 160 }),
    isCancelled: boolean('is_cancelled').default(false).notNull(),
  },
);

export const vendorPaymentReconciliations = procurementTable(
  'vendor_payment_reconciliations',
  'pr_pay_recon',
  {
    paymentId: uuid('payment_id')
      .notNull()
      .references(() => vendorPayments.id),
    reconciliationNumber: varchar('reconciliation_number', { length: 80 }).notNull(),
    bankStatementLineId: uuid('bank_statement_line_id'),
    reconciledAmount: amount('reconciled_amount'),
    varianceAmount: amount('variance_amount'),
    reconciledBy: uuid('reconciled_by').notNull(),
    reconciledAt: timestamp('reconciled_at', { withTimezone: true }).defaultNow().notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    reconUq: uniqueIndex('pr_pay_recon_no_uq').on(table.tenantId, table.reconciliationNumber),
  }),
);

export const vendorRefunds = procurementTable(
  'vendor_refunds',
  'pr_refund',
  {
    refundNumber: varchar('refund_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    advanceId: uuid('advance_id').references(() => vendorAdvances.id),
    refundDate: date('refund_date').notNull(),
    refundMode: varchar('refund_mode', { length: 48 }).notNull(),
    refundReference: varchar('refund_reference', { length: 120 }),
    refundAmount: amount('refund_amount'),
    receivedBy: uuid('received_by').notNull(),
    receivedAt: timestamp('received_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    refundUq: uniqueIndex('pr_refund_no_uq').on(table.tenantId, table.refundNumber),
  }),
);
