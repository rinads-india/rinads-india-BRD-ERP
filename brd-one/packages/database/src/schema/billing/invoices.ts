import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';

export const taxCodes = pgTable(
  'tax_codes',
  {
    ...auditColumns(),
    taxCode: varchar('tax_code', { length: 32 }).notNull(),
    taxName: varchar('tax_name', { length: 120 }).notNull(),
    taxType: varchar('tax_type', { length: 32 }).notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    cgstRate: numeric('cgst_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    sgstRate: numeric('sgst_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    igstRate: numeric('igst_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    cessRate: numeric('cess_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    applicableFor: varchar('applicable_for', { length: 64 }).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('tax_codes_tenant_idx').on(table.tenantId),
    statusIdx: index('tax_codes_status_idx').on(table.status),
    tenantStatusIdx: index('tax_codes_tenant_status_idx').on(table.tenantId, table.status),
    taxCodeUq: uniqueIndex('tax_codes_tenant_code_uq').on(table.tenantId, table.taxCode),
  }),
);

export const hsnSacCodes = pgTable(
  'hsn_sac_codes',
  {
    ...auditColumns(),
    code: varchar('code', { length: 16 }).notNull(),
    codeType: varchar('code_type', { length: 16 }).notNull(),
    description: text('description').notNull(),
    defaultTaxCodeId: uuid('default_tax_code_id').references(() => taxCodes.id),
    unitOfMeasure: varchar('unit_of_measure', { length: 24 }),
    vehicleCategory: varchar('vehicle_category', { length: 48 }),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    cessRate: numeric('cess_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('hsn_sac_codes_tenant_idx').on(table.tenantId),
    statusIdx: index('hsn_sac_codes_status_idx').on(table.status),
    defaultTaxCodeIdx: index('hsn_sac_codes_default_tax_code_id_idx').on(table.defaultTaxCodeId),
    tenantStatusIdx: index('hsn_sac_codes_tenant_status_idx').on(table.tenantId, table.status),
    codeUq: uniqueIndex('hsn_sac_codes_tenant_code_uq').on(table.tenantId, table.code),
  }),
);

export const invoices = pgTable(
  'invoices',
  {
    ...auditColumns(),
    invoiceNumber: varchar('invoice_number', { length: 64 }).notNull(),
    invoiceType: varchar('invoice_type', { length: 48 }).notNull(),
    invoiceDate: date('invoice_date').notNull(),
    dueDate: date('due_date'),
    customerId: uuid('customer_id').notNull(),
    salesBookingId: uuid('sales_booking_id'),
    vehicleId: uuid('vehicle_id'),
    placeOfSupplyStateCode: varchar('place_of_supply_state_code', { length: 8 }).notNull(),
    sellerGstin: varchar('seller_gstin', { length: 15 }).notNull(),
    buyerGstin: varchar('buyer_gstin', { length: 15 }),
    billingAddress: text('billing_address'),
    shippingAddress: text('shipping_address'),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    cgstAmount: numeric('cgst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    sgstAmount: numeric('sgst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    igstAmount: numeric('igst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    cessAmount: numeric('cess_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    roundOffAmount: numeric('round_off_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).notNull(),
    balanceAmount: numeric('balance_amount', { precision: 14, scale: 2 }).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('invoices_tenant_idx').on(table.tenantId),
    statusIdx: index('invoices_status_idx').on(table.status),
    customerIdx: index('invoices_customer_id_idx').on(table.customerId),
    bookingIdx: index('invoices_booking_id_idx').on(table.salesBookingId),
    vehicleIdx: index('invoices_vehicle_id_idx').on(table.vehicleId),
    tenantStatusIdx: index('invoices_tenant_status_idx').on(table.tenantId, table.status),
    invoiceNumberUq: uniqueIndex('invoices_tenant_number_uq').on(
      table.tenantId,
      table.invoiceNumber,
    ),
  }),
);

export const invoiceLines = pgTable(
  'invoice_lines',
  {
    ...auditColumns(),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    lineNumber: integer('line_number').notNull(),
    itemType: varchar('item_type', { length: 48 }).notNull(),
    itemId: uuid('item_id'),
    description: text('description').notNull(),
    hsnSacCodeId: uuid('hsn_sac_code_id').references(() => hsnSacCodes.id),
    taxCodeId: uuid('tax_code_id').references(() => taxCodes.id),
    quantity: numeric('quantity', { precision: 12, scale: 3 }).default('1').notNull(),
    unitOfMeasure: varchar('unit_of_measure', { length: 24 }),
    unitPrice: numeric('unit_price', { precision: 14, scale: 2 }).notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('invoice_lines_tenant_idx').on(table.tenantId),
    statusIdx: index('invoice_lines_status_idx').on(table.status),
    invoiceIdx: index('invoice_lines_invoice_id_idx').on(table.invoiceId),
    hsnSacIdx: index('invoice_lines_hsn_sac_code_id_idx').on(table.hsnSacCodeId),
    taxCodeIdx: index('invoice_lines_tax_code_id_idx').on(table.taxCodeId),
    tenantStatusIdx: index('invoice_lines_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const invoiceTaxLines = pgTable(
  'invoice_tax_lines',
  {
    ...auditColumns(),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    invoiceLineId: uuid('invoice_line_id').references(() => invoiceLines.id),
    taxCodeId: uuid('tax_code_id')
      .notNull()
      .references(() => taxCodes.id),
    taxComponent: varchar('tax_component', { length: 16 }).notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).notNull(),
    taxRate: numeric('tax_rate', { precision: 5, scale: 2 }).notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('invoice_tax_lines_tenant_idx').on(table.tenantId),
    statusIdx: index('invoice_tax_lines_status_idx').on(table.status),
    invoiceIdx: index('invoice_tax_lines_invoice_id_idx').on(table.invoiceId),
    invoiceLineIdx: index('invoice_tax_lines_invoice_line_id_idx').on(table.invoiceLineId),
    taxCodeIdx: index('invoice_tax_lines_tax_code_id_idx').on(table.taxCodeId),
    tenantStatusIdx: index('invoice_tax_lines_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const creditNotes = pgTable(
  'credit_notes',
  {
    ...auditColumns(),
    creditNoteNumber: varchar('credit_note_number', { length: 64 }).notNull(),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    creditNoteDate: date('credit_note_date').notNull(),
    reasonCode: varchar('reason_code', { length: 64 }).notNull(),
    reasonDescription: text('reason_description'),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).notNull(),
    irn: varchar('irn', { length: 96 }),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('credit_notes_tenant_idx').on(table.tenantId),
    statusIdx: index('credit_notes_status_idx').on(table.status),
    invoiceIdx: index('credit_notes_invoice_id_idx').on(table.invoiceId),
    tenantStatusIdx: index('credit_notes_tenant_status_idx').on(table.tenantId, table.status),
    creditNoteNumberUq: uniqueIndex('credit_notes_tenant_number_uq').on(
      table.tenantId,
      table.creditNoteNumber,
    ),
  }),
);

export const debitNotes = pgTable(
  'debit_notes',
  {
    ...auditColumns(),
    debitNoteNumber: varchar('debit_note_number', { length: 64 }).notNull(),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    debitNoteDate: date('debit_note_date').notNull(),
    reasonCode: varchar('reason_code', { length: 64 }).notNull(),
    reasonDescription: text('reason_description'),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).notNull(),
    irn: varchar('irn', { length: 96 }),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('debit_notes_tenant_idx').on(table.tenantId),
    statusIdx: index('debit_notes_status_idx').on(table.status),
    invoiceIdx: index('debit_notes_invoice_id_idx').on(table.invoiceId),
    tenantStatusIdx: index('debit_notes_tenant_status_idx').on(table.tenantId, table.status),
    debitNoteNumberUq: uniqueIndex('debit_notes_tenant_number_uq').on(
      table.tenantId,
      table.debitNoteNumber,
    ),
  }),
);

export const receipts = pgTable(
  'receipts',
  {
    ...auditColumns(),
    receiptNumber: varchar('receipt_number', { length: 64 }).notNull(),
    receiptDate: date('receipt_date').notNull(),
    customerId: uuid('customer_id').notNull(),
    payerName: varchar('payer_name', { length: 160 }),
    paymentMode: varchar('payment_mode', { length: 48 }).notNull(),
    paymentReference: varchar('payment_reference', { length: 96 }),
    bankAccountId: uuid('bank_account_id'),
    receivedAmount: numeric('received_amount', { precision: 14, scale: 2 }).notNull(),
    allocatedAmount: numeric('allocated_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    unallocatedAmount: numeric('unallocated_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    instrumentDate: date('instrument_date'),
    clearedAt: timestamp('cleared_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('received').notNull(),
  },
  (table) => ({
    tenantIdx: index('receipts_tenant_idx').on(table.tenantId),
    statusIdx: index('receipts_status_idx').on(table.status),
    customerIdx: index('receipts_customer_id_idx').on(table.customerId),
    bankAccountIdx: index('receipts_bank_account_id_idx').on(table.bankAccountId),
    tenantStatusIdx: index('receipts_tenant_status_idx').on(table.tenantId, table.status),
    receiptNumberUq: uniqueIndex('receipts_tenant_number_uq').on(
      table.tenantId,
      table.receiptNumber,
    ),
  }),
);

export const receiptAllocations = pgTable(
  'receipt_allocations',
  {
    ...auditColumns(),
    receiptId: uuid('receipt_id')
      .notNull()
      .references(() => receipts.id),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    allocationDate: date('allocation_date').notNull(),
    allocatedAmount: numeric('allocated_amount', { precision: 14, scale: 2 }).notNull(),
    tdsAmount: numeric('tds_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    writeOffAmount: numeric('write_off_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 32 }).default('allocated').notNull(),
  },
  (table) => ({
    tenantIdx: index('receipt_allocations_tenant_idx').on(table.tenantId),
    statusIdx: index('receipt_allocations_status_idx').on(table.status),
    receiptIdx: index('receipt_allocations_receipt_id_idx').on(table.receiptId),
    invoiceIdx: index('receipt_allocations_invoice_id_idx').on(table.invoiceId),
    tenantStatusIdx: index('receipt_allocations_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const paymentVouchers = pgTable(
  'payment_vouchers',
  {
    ...auditColumns(),
    voucherNumber: varchar('voucher_number', { length: 64 }).notNull(),
    voucherDate: date('voucher_date').notNull(),
    payeeType: varchar('payee_type', { length: 48 }).notNull(),
    payeeId: uuid('payee_id'),
    payeeName: varchar('payee_name', { length: 160 }).notNull(),
    expenseCategory: varchar('expense_category', { length: 64 }).notNull(),
    paymentMode: varchar('payment_mode', { length: 48 }).notNull(),
    bankAccountId: uuid('bank_account_id'),
    amount: numeric('amount', { precision: 14, scale: 2 }).notNull(),
    tdsAmount: numeric('tds_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    netAmount: numeric('net_amount', { precision: 14, scale: 2 }).notNull(),
    paymentReference: varchar('payment_reference', { length: 96 }),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('payment_vouchers_tenant_idx').on(table.tenantId),
    statusIdx: index('payment_vouchers_status_idx').on(table.status),
    payeeIdx: index('payment_vouchers_payee_id_idx').on(table.payeeId),
    bankAccountIdx: index('payment_vouchers_bank_account_id_idx').on(table.bankAccountId),
    tenantStatusIdx: index('payment_vouchers_tenant_status_idx').on(table.tenantId, table.status),
    voucherNumberUq: uniqueIndex('payment_vouchers_tenant_number_uq').on(
      table.tenantId,
      table.voucherNumber,
    ),
  }),
);

export const gstReturns = pgTable(
  'gst_returns',
  {
    ...auditColumns(),
    returnNumber: varchar('return_number', { length: 64 }).notNull(),
    gstin: varchar('gstin', { length: 15 }).notNull(),
    returnType: varchar('return_type', { length: 32 }).notNull(),
    taxPeriodMonth: integer('tax_period_month').notNull(),
    taxPeriodYear: integer('tax_period_year').notNull(),
    outwardTaxableValue: numeric('outward_taxable_value', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    outwardTaxAmount: numeric('outward_tax_amount', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    inputTaxCreditAmount: numeric('input_tax_credit_amount', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    taxPayableAmount: numeric('tax_payable_amount', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    filedAt: timestamp('filed_at', { withTimezone: true }),
    acknowledgementNumber: varchar('acknowledgement_number', { length: 96 }),
    filingUrl: text('filing_url'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('gst_returns_tenant_idx').on(table.tenantId),
    statusIdx: index('gst_returns_status_idx').on(table.status),
    tenantStatusIdx: index('gst_returns_tenant_status_idx').on(table.tenantId, table.status),
    returnNumberUq: uniqueIndex('gst_returns_tenant_number_uq').on(
      table.tenantId,
      table.returnNumber,
    ),
  }),
);

export const eInvoices = pgTable(
  'e_invoices',
  {
    ...auditColumns(),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    irn: varchar('irn', { length: 96 }).notNull(),
    acknowledgementNumber: varchar('acknowledgement_number', { length: 96 }),
    acknowledgementDate: timestamp('acknowledgement_date', { withTimezone: true }),
    signedInvoiceJsonUrl: text('signed_invoice_json_url'),
    signedQrCode: text('signed_qr_code'),
    qrCodeImageUrl: text('qr_code_image_url'),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    status: varchar('status', { length: 32 }).default('generated').notNull(),
  },
  (table) => ({
    tenantIdx: index('e_invoices_tenant_idx').on(table.tenantId),
    statusIdx: index('e_invoices_status_idx').on(table.status),
    invoiceIdx: index('e_invoices_invoice_id_idx').on(table.invoiceId),
    tenantStatusIdx: index('e_invoices_tenant_status_idx').on(table.tenantId, table.status),
    irnUq: uniqueIndex('e_invoices_tenant_irn_uq').on(table.tenantId, table.irn),
  }),
);

export const eWayBills = pgTable(
  'e_way_bills',
  {
    ...auditColumns(),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id),
    eInvoiceId: uuid('e_invoice_id').references(() => eInvoices.id),
    eWayBillNumber: varchar('e_way_bill_number', { length: 64 }).notNull(),
    generatedAt: timestamp('generated_at', { withTimezone: true }),
    validUntil: timestamp('valid_until', { withTimezone: true }),
    transporterId: uuid('transporter_id'),
    transporterName: varchar('transporter_name', { length: 160 }),
    vehicleNumber: varchar('vehicle_number', { length: 32 }),
    distanceKm: integer('distance_km'),
    fromPincode: varchar('from_pincode', { length: 12 }),
    toPincode: varchar('to_pincode', { length: 12 }),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    status: varchar('status', { length: 32 }).default('generated').notNull(),
  },
  (table) => ({
    tenantIdx: index('e_way_bills_tenant_idx').on(table.tenantId),
    statusIdx: index('e_way_bills_status_idx').on(table.status),
    invoiceIdx: index('e_way_bills_invoice_id_idx').on(table.invoiceId),
    eInvoiceIdx: index('e_way_bills_e_invoice_id_idx').on(table.eInvoiceId),
    transporterIdx: index('e_way_bills_transporter_id_idx').on(table.transporterId),
    tenantStatusIdx: index('e_way_bills_tenant_status_idx').on(table.tenantId, table.status),
    eWayBillNumberUq: uniqueIndex('e_way_bills_tenant_number_uq').on(
      table.tenantId,
      table.eWayBillNumber,
    ),
  }),
);
