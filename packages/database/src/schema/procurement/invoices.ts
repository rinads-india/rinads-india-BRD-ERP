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

import { goodsReceiptNotes, grnLines } from './grn.js';
import { poLines, purchaseOrders } from './orders.js';
import { vendors } from './vendors.js';
import { amount, procurementTable, quantity, rate } from './_helpers.js';

export const vendorBills = procurementTable(
  'vendor_bills',
  'pr_vbill',
  {
    billNumber: varchar('bill_number', { length: 80 }).notNull(),
    vendorInvoiceNumber: varchar('vendor_invoice_number', { length: 120 }).notNull(),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    poId: uuid('po_id').references(() => purchaseOrders.id),
    grnId: uuid('grn_id').references(() => goodsReceiptNotes.id),
    billDate: date('bill_date').notNull(),
    receivedDate: date('received_date').notNull(),
    dueDate: date('due_date'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    subtotalAmount: amount('subtotal_amount'),
    taxAmount: amount('tax_amount'),
    freightAmount: amount('freight_amount'),
    roundingAmount: amount('rounding_amount'),
    totalAmount: amount('total_amount'),
    matchedAmount: amount('matched_amount'),
    payableAmount: amount('payable_amount'),
    postedAt: timestamp('posted_at', { withTimezone: true }),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_vbill_no_uq').on(table.tenantId, table.billNumber),
    vendorInvoiceUq: uniqueIndex('pr_vbill_vendor_inv_uq').on(
      table.tenantId,
      table.vendorId,
      table.vendorInvoiceNumber,
    ),
  }),
);

export const vendorBillLines = procurementTable(
  'vendor_bill_lines',
  'pr_vbill_line',
  {
    vendorBillId: uuid('vendor_bill_id')
      .notNull()
      .references(() => vendorBills.id),
    poLineId: uuid('po_line_id').references(() => poLines.id),
    grnLineId: uuid('grn_line_id').references(() => grnLines.id),
    lineNumber: integer('line_number').notNull(),
    itemDescription: text('item_description').notNull(),
    uomCode: varchar('uom_code', { length: 24 }).notNull(),
    billedQuantity: quantity('billed_quantity'),
    unitPrice: amount('unit_price'),
    discountAmount: amount('discount_amount'),
    taxableAmount: amount('taxable_amount'),
    taxAmount: amount('tax_amount'),
    lineTotal: amount('line_total'),
  },
  (table) => ({
    lineUq: uniqueIndex('pr_vbill_line_uq').on(
      table.tenantId,
      table.vendorBillId,
      table.lineNumber,
    ),
  }),
);

export const vendorBillTaxLines = procurementTable('vendor_bill_tax_lines', 'pr_vbill_tax', {
  vendorBillId: uuid('vendor_bill_id')
    .notNull()
    .references(() => vendorBills.id),
  vendorBillLineId: uuid('vendor_bill_line_id').references(() => vendorBillLines.id),
  taxType: varchar('tax_type', { length: 48 }).notNull(),
  hsnSacCode: varchar('hsn_sac_code', { length: 16 }),
  taxableAmount: amount('taxable_amount'),
  taxRate: rate('tax_rate'),
  taxAmount: amount('tax_amount'),
  inputCreditEligible: boolean('input_credit_eligible').default(true).notNull(),
});

export const vendorBillMatches = procurementTable('vendor_bill_matches', 'pr_vbill_match', {
  vendorBillId: uuid('vendor_bill_id')
    .notNull()
    .references(() => vendorBills.id),
  vendorBillLineId: uuid('vendor_bill_line_id')
    .notNull()
    .references(() => vendorBillLines.id),
  poLineId: uuid('po_line_id').references(() => poLines.id),
  grnLineId: uuid('grn_line_id').references(() => grnLines.id),
  matchType: varchar('match_type', { length: 48 }).default('three_way').notNull(),
  quantityVariance: quantity('quantity_variance'),
  priceVarianceAmount: amount('price_variance_amount'),
  taxVarianceAmount: amount('tax_variance_amount'),
  matchedBy: uuid('matched_by'),
  matchedAt: timestamp('matched_at', { withTimezone: true }),
  exceptionReason: text('exception_reason'),
});

export const vendorBillApprovals = procurementTable(
  'vendor_bill_approvals',
  'pr_vbill_appr',
  {
    vendorBillId: uuid('vendor_bill_id')
      .notNull()
      .references(() => vendorBills.id),
    approvalLevel: integer('approval_level').notNull(),
    approverUserId: uuid('approver_user_id').notNull(),
    approvalRole: varchar('approval_role', { length: 80 }).notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decisionAt: timestamp('decision_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    approvalUq: uniqueIndex('pr_vbill_appr_uq').on(
      table.tenantId,
      table.vendorBillId,
      table.approvalLevel,
    ),
  }),
);

export const vendorDebitNotes = procurementTable(
  'vendor_debit_notes',
  'pr_vdebit',
  {
    debitNoteNumber: varchar('debit_note_number', { length: 80 }).notNull(),
    vendorBillId: uuid('vendor_bill_id').references(() => vendorBills.id),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    noteDate: date('note_date').notNull(),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    taxableAmount: amount('taxable_amount'),
    taxAmount: amount('tax_amount'),
    totalAmount: amount('total_amount'),
    postedAt: timestamp('posted_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    debitUq: uniqueIndex('pr_vdebit_no_uq').on(table.tenantId, table.debitNoteNumber),
  }),
);

export const vendorCreditNotes = procurementTable(
  'vendor_credit_notes',
  'pr_vcredit',
  {
    creditNoteNumber: varchar('credit_note_number', { length: 80 }).notNull(),
    vendorBillId: uuid('vendor_bill_id').references(() => vendorBills.id),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    noteDate: date('note_date').notNull(),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    taxableAmount: amount('taxable_amount'),
    taxAmount: amount('tax_amount'),
    totalAmount: amount('total_amount'),
    appliedAmount: amount('applied_amount'),
    postedAt: timestamp('posted_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    creditUq: uniqueIndex('pr_vcredit_no_uq').on(table.tenantId, table.creditNoteNumber),
  }),
);

export const vendorBillExpenseDistributions = procurementTable(
  'vendor_bill_expense_distributions',
  'pr_vbill_dist',
  {
    vendorBillLineId: uuid('vendor_bill_line_id')
      .notNull()
      .references(() => vendorBillLines.id),
    distributionNumber: integer('distribution_number').notNull(),
    ledgerAccountCode: varchar('ledger_account_code', { length: 80 }).notNull(),
    costCenterCode: varchar('cost_center_code', { length: 80 }),
    projectCode: varchar('project_code', { length: 80 }),
    allocationPercent: rate('allocation_percent'),
    allocationAmount: amount('allocation_amount'),
  },
  (table) => ({
    distributionUq: uniqueIndex('pr_vbill_dist_uq').on(
      table.tenantId,
      table.vendorBillLineId,
      table.distributionNumber,
    ),
  }),
);

export const vendorBillWithholdingLines = procurementTable(
  'vendor_bill_withholding_lines',
  'pr_vbill_wh',
  {
    vendorBillId: uuid('vendor_bill_id')
      .notNull()
      .references(() => vendorBills.id),
    withholdingType: varchar('withholding_type', { length: 48 }).notNull(),
    sectionCode: varchar('section_code', { length: 24 }).notNull(),
    baseAmount: amount('base_amount'),
    withholdingRate: rate('withholding_rate'),
    withholdingAmount: amount('withholding_amount'),
    certificateNumber: varchar('certificate_number', { length: 80 }),
    depositedAt: timestamp('deposited_at', { withTimezone: true }),
  },
);

export const vendorBillDisputes = procurementTable(
  'vendor_bill_disputes',
  'pr_vbill_disp',
  {
    vendorBillId: uuid('vendor_bill_id')
      .notNull()
      .references(() => vendorBills.id),
    disputeNumber: varchar('dispute_number', { length: 80 }).notNull(),
    disputeType: varchar('dispute_type', { length: 48 }).notNull(),
    disputedAmount: amount('disputed_amount'),
    raisedBy: uuid('raised_by').notNull(),
    raisedAt: timestamp('raised_at', { withTimezone: true }).defaultNow().notNull(),
    resolutionAmount: amount('resolution_amount'),
    resolvedBy: uuid('resolved_by'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    disputeUq: uniqueIndex('pr_vbill_disp_uq').on(table.tenantId, table.disputeNumber),
  }),
);
