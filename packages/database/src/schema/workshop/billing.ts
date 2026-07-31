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
import { jobCards, jobCardLines } from './job_cards.js';
import { workshopPartsIssues } from './parts.js';

export const workshopEstimates = pgTable(
  'workshop_estimates',
  {
    ...auditColumns(),
    estimateNumber: varchar('estimate_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    customerId: uuid('customer_id'),
    estimateType: varchar('estimate_type', { length: 48 }).default('initial').notNull(),
    validUntil: timestamp('valid_until', { withTimezone: true }),
    preparedBy: uuid('prepared_by').notNull(),
    preparedAt: timestamp('prepared_at', { withTimezone: true }).defaultNow().notNull(),
    subtotalAmount: numeric('subtotal_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    customerApprovedAt: timestamp('customer_approved_at', { withTimezone: true }),
    approvalReference: varchar('approval_reference', { length: 120 }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_est_no_uq').on(table.tenantId, table.branchId, table.estimateNumber),
    jobCardIdx: index('wrk_est_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    preparedIdx: index('wrk_est_prepared_idx').on(table.tenantId, table.branchId, table.preparedAt),
    statusIdx: index('wrk_est_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_est_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopEstimateLines = pgTable(
  'workshop_estimate_lines',
  {
    ...auditColumns(),
    workshopEstimateId: uuid('workshop_estimate_id')
      .notNull()
      .references(() => workshopEstimates.id),
    jobCardLineId: uuid('job_card_line_id').references(() => jobCardLines.id),
    lineNumber: integer('line_number').notNull(),
    lineType: varchar('line_type', { length: 40 }).notNull(),
    itemCode: varchar('item_code', { length: 80 }),
    description: text('description').notNull(),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }).notNull(),
    quantity: numeric('quantity', { precision: 14, scale: 3 }).default('1').notNull(),
    unitPrice: numeric('unit_price', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    lineTotal: numeric('line_total', { precision: 14, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    lineUq: uniqueIndex('wrk_est_line_no_uq').on(
      table.tenantId,
      table.branchId,
      table.workshopEstimateId,
      table.lineNumber,
    ),
    estimateIdx: index('wrk_est_line_est_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopEstimateId,
    ),
    jobLineIdx: index('wrk_est_line_jobline_idx').on(
      table.tenantId,
      table.branchId,
      table.jobCardLineId,
    ),
    statusIdx: index('wrk_est_line_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_est_line_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopInvoices = pgTable(
  'workshop_invoices',
  {
    ...auditColumns(),
    invoiceNumber: varchar('invoice_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    workshopEstimateId: uuid('workshop_estimate_id').references(() => workshopEstimates.id),
    customerId: uuid('customer_id'),
    invoiceType: varchar('invoice_type', { length: 48 }).default('retail').notNull(),
    invoiceDate: date('invoice_date').notNull(),
    placeOfSupplyStateCode: varchar('place_of_supply_state_code', { length: 2 })
      .default('32')
      .notNull(),
    customerGstin: varchar('customer_gstin', { length: 15 }),
    subtotalAmount: numeric('subtotal_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    cgstAmount: numeric('cgst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    sgstAmount: numeric('sgst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    igstAmount: numeric('igst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    roundOffAmount: numeric('round_off_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    amountPaid: numeric('amount_paid', { precision: 14, scale: 2 }).default('0').notNull(),
    amountDue: numeric('amount_due', { precision: 14, scale: 2 }).default('0').notNull(),
    generatedBy: uuid('generated_by'),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('generated').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_inv_no_uq').on(table.tenantId, table.branchId, table.invoiceNumber),
    jobCardIdx: index('wrk_inv_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    dateIdx: index('wrk_inv_date_idx').on(table.tenantId, table.branchId, table.invoiceDate),
    statusIdx: index('wrk_inv_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_inv_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopInvoiceLines = pgTable(
  'workshop_invoice_lines',
  {
    ...auditColumns(),
    workshopInvoiceId: uuid('workshop_invoice_id')
      .notNull()
      .references(() => workshopInvoices.id),
    jobCardLineId: uuid('job_card_line_id').references(() => jobCardLines.id),
    partsIssueId: uuid('parts_issue_id').references(() => workshopPartsIssues.id),
    lineNumber: integer('line_number').notNull(),
    lineType: varchar('line_type', { length: 40 }).notNull(),
    itemCode: varchar('item_code', { length: 80 }),
    description: text('description').notNull(),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }).notNull(),
    quantity: numeric('quantity', { precision: 14, scale: 3 }).default('1').notNull(),
    unitPrice: numeric('unit_price', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    lineTotal: numeric('line_total', { precision: 14, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    lineUq: uniqueIndex('wrk_inv_line_no_uq').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
      table.lineNumber,
    ),
    invoiceIdx: index('wrk_inv_line_inv_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    jobLineIdx: index('wrk_inv_line_jobline_idx').on(
      table.tenantId,
      table.branchId,
      table.jobCardLineId,
    ),
    statusIdx: index('wrk_inv_line_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_inv_line_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopInvoiceTaxLines = pgTable(
  'workshop_invoice_tax_lines',
  {
    ...auditColumns(),
    workshopInvoiceId: uuid('workshop_invoice_id')
      .notNull()
      .references(() => workshopInvoices.id),
    workshopInvoiceLineId: uuid('workshop_invoice_line_id').references(
      () => workshopInvoiceLines.id,
    ),
    taxType: varchar('tax_type', { length: 16 }).notNull(),
    taxRate: numeric('tax_rate', { precision: 5, scale: 2 }).notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    ledgerCode: varchar('ledger_code', { length: 80 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    invoiceIdx: index('wrk_inv_tax_inv_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    lineIdx: index('wrk_inv_tax_line_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceLineId,
    ),
    typeIdx: index('wrk_inv_tax_type_idx').on(table.tenantId, table.branchId, table.taxType),
    statusIdx: index('wrk_inv_tax_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_inv_tax_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopReceipts = pgTable(
  'workshop_receipts',
  {
    ...auditColumns(),
    receiptNumber: varchar('receipt_number', { length: 64 }).notNull(),
    workshopInvoiceId: uuid('workshop_invoice_id')
      .notNull()
      .references(() => workshopInvoices.id),
    receiptDate: date('receipt_date').notNull(),
    paymentMode: varchar('payment_mode', { length: 40 }).notNull(),
    paymentReference: varchar('payment_reference', { length: 120 }),
    receivedAmount: numeric('received_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    tdsAmount: numeric('tds_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    bankAccountId: uuid('bank_account_id'),
    receivedBy: uuid('received_by').notNull(),
    receivedAt: timestamp('received_at', { withTimezone: true }).defaultNow().notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('received').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_receipt_no_uq').on(
      table.tenantId,
      table.branchId,
      table.receiptNumber,
    ),
    invoiceIdx: index('wrk_receipt_inv_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    dateIdx: index('wrk_receipt_date_idx').on(table.tenantId, table.branchId, table.receiptDate),
    statusIdx: index('wrk_receipt_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_receipt_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopDiscounts = pgTable(
  'workshop_discounts',
  {
    ...auditColumns(),
    discountNumber: varchar('discount_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    workshopEstimateId: uuid('workshop_estimate_id').references(() => workshopEstimates.id),
    workshopInvoiceId: uuid('workshop_invoice_id').references(() => workshopInvoices.id),
    discountType: varchar('discount_type', { length: 48 }).notNull(),
    discountReasonCode: varchar('discount_reason_code', { length: 80 }).notNull(),
    requestedAmount: numeric('requested_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    approvedAmount: numeric('approved_amount', { precision: 14, scale: 2 }),
    requestedBy: uuid('requested_by').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_disc_no_uq').on(
      table.tenantId,
      table.branchId,
      table.discountNumber,
    ),
    jobCardIdx: index('wrk_disc_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    invoiceIdx: index('wrk_disc_inv_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    statusIdx: index('wrk_disc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_disc_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPaymentAllocations = pgTable(
  'workshop_payment_allocations',
  {
    ...auditColumns(),
    workshopReceiptId: uuid('workshop_receipt_id')
      .notNull()
      .references(() => workshopReceipts.id),
    workshopInvoiceId: uuid('workshop_invoice_id')
      .notNull()
      .references(() => workshopInvoices.id),
    allocatedAmount: numeric('allocated_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    allocatedAt: timestamp('allocated_at', { withTimezone: true }).defaultNow().notNull(),
    allocationReference: varchar('allocation_reference', { length: 120 }),
    status: varchar('status', { length: 32 }).default('allocated').notNull(),
  },
  (table) => ({
    receiptIdx: index('wrk_pay_alloc_receipt_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopReceiptId,
    ),
    invoiceIdx: index('wrk_pay_alloc_invoice_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    statusIdx: index('wrk_pay_alloc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_pay_alloc_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopCreditNotes = pgTable(
  'workshop_credit_notes',
  {
    ...auditColumns(),
    creditNoteNumber: varchar('credit_note_number', { length: 64 }).notNull(),
    workshopInvoiceId: uuid('workshop_invoice_id')
      .notNull()
      .references(() => workshopInvoices.id),
    creditNoteDate: date('credit_note_date').notNull(),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_credit_no_uq').on(
      table.tenantId,
      table.branchId,
      table.creditNoteNumber,
    ),
    invoiceIdx: index('wrk_credit_inv_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    dateIdx: index('wrk_credit_date_idx').on(table.tenantId, table.branchId, table.creditNoteDate),
    statusIdx: index('wrk_credit_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_credit_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopTaxConfigurations = pgTable(
  'workshop_tax_configurations',
  {
    ...auditColumns(),
    taxConfigCode: varchar('tax_config_code', { length: 80 }).notNull(),
    supplyType: varchar('supply_type', { length: 40 }).notNull(),
    itemType: varchar('item_type', { length: 40 }).notNull(),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }).notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    cessRate: numeric('cess_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    ledgerMapping: jsonb('ledger_mapping').$type<JsonRecord>().default({}).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_tax_cfg_code_uq').on(
      table.tenantId,
      table.branchId,
      table.taxConfigCode,
    ),
    hsnIdx: index('wrk_tax_cfg_hsn_idx').on(table.tenantId, table.branchId, table.hsnSacCode),
    effectiveIdx: index('wrk_tax_cfg_eff_idx').on(
      table.tenantId,
      table.branchId,
      table.effectiveFrom,
    ),
    statusIdx: index('wrk_tax_cfg_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_tax_cfg_deleted_idx').on(table.deletedAt),
  }),
);
