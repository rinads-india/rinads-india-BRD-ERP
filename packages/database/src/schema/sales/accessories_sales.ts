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

import { auditColumns } from '../_base.js';

export const accessoryQuotes = pgTable(
  'accessory_quotes',
  {
    ...auditColumns(),
    quoteNumber: varchar('quote_number', { length: 80 }).notNull(),
    customerId: uuid('customer_id').notNull(),
    leadId: uuid('lead_id'),
    enquiryId: uuid('enquiry_id'),
    bookingId: uuid('booking_id'),
    vehicleId: uuid('vehicle_id'),
    quotedBy: uuid('quoted_by').notNull(),
    quoteDate: date('quote_date').notNull(),
    validUntil: date('valid_until'),
    subTotal: numeric('sub_total', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_acc_quote_no_uidx').on(table.tenantId, table.branchId, table.quoteNumber),
    customerIdx: index('sales_acc_quote_customer_idx').on(table.tenantId, table.branchId, table.customerId),
    bookingIdx: index('sales_acc_quote_booking_idx').on(table.tenantId, table.branchId, table.bookingId),
    statusIdx: index('sales_acc_quote_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const accessoryQuoteLines = pgTable(
  'accessory_quote_lines',
  {
    ...auditColumns(),
    accessoryQuoteId: uuid('accessory_quote_id')
      .notNull()
      .references(() => accessoryQuotes.id),
    lineNumber: integer('line_number').notNull(),
    accessoryItemId: uuid('accessory_item_id'),
    accessoryCode: varchar('accessory_code', { length: 100 }).notNull(),
    description: text('description').notNull(),
    quantity: numeric('quantity', { precision: 12, scale: 3 }).default('1').notNull(),
    unitPrice: numeric('unit_price', { precision: 14, scale: 2 }).notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxRate: numeric('tax_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    lineTotal: numeric('line_total', { precision: 14, scale: 2 }).notNull(),
    fitmentRequired: boolean('fitment_required').default(false).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    quoteIdx: index('sales_acc_quote_line_quote_idx').on(table.tenantId, table.branchId, table.accessoryQuoteId),
    itemIdx: index('sales_acc_quote_line_item_idx').on(table.tenantId, table.branchId, table.accessoryItemId),
    codeIdx: index('sales_acc_quote_line_code_idx').on(table.tenantId, table.branchId, table.accessoryCode),
    statusIdx: index('sales_acc_quote_line_status_idx').on(table.tenantId, table.status),
  }),
);

export const accessoryOrders = pgTable(
  'accessory_orders',
  {
    ...auditColumns(),
    orderNumber: varchar('order_number', { length: 80 }).notNull(),
    accessoryQuoteId: uuid('accessory_quote_id').references(() => accessoryQuotes.id),
    customerId: uuid('customer_id').notNull(),
    bookingId: uuid('booking_id'),
    vehicleId: uuid('vehicle_id'),
    orderDate: date('order_date').notNull(),
    promisedFitmentDate: date('promised_fitment_date'),
    assignedAdvisorId: uuid('assigned_advisor_id'),
    paymentStatus: varchar('payment_status', { length: 40 }).default('pending').notNull(),
    fulfillmentStatus: varchar('fulfillment_status', { length: 40 }).default('pending').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    paidAmount: numeric('paid_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 40 }).default('confirmed').notNull(),
    orderMetadata: jsonb('order_metadata').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_acc_order_no_uidx').on(table.tenantId, table.branchId, table.orderNumber),
    quoteIdx: index('sales_acc_order_quote_idx').on(table.tenantId, table.branchId, table.accessoryQuoteId),
    customerIdx: index('sales_acc_order_customer_idx').on(table.tenantId, table.branchId, table.customerId),
    fulfillmentIdx: index('sales_acc_order_fulfill_idx').on(table.tenantId, table.branchId, table.fulfillmentStatus),
    statusIdx: index('sales_acc_order_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const accessoryOrderLines = pgTable(
  'accessory_order_lines',
  {
    ...auditColumns(),
    accessoryOrderId: uuid('accessory_order_id')
      .notNull()
      .references(() => accessoryOrders.id),
    accessoryQuoteLineId: uuid('accessory_quote_line_id').references(() => accessoryQuoteLines.id),
    lineNumber: integer('line_number').notNull(),
    accessoryItemId: uuid('accessory_item_id'),
    accessoryCode: varchar('accessory_code', { length: 100 }).notNull(),
    description: text('description').notNull(),
    orderedQuantity: numeric('ordered_quantity', { precision: 12, scale: 3 }).default('1').notNull(),
    issuedQuantity: numeric('issued_quantity', { precision: 12, scale: 3 }).default('0').notNull(),
    fittedQuantity: numeric('fitted_quantity', { precision: 12, scale: 3 }).default('0').notNull(),
    unitPrice: numeric('unit_price', { precision: 14, scale: 2 }).notNull(),
    lineTotal: numeric('line_total', { precision: 14, scale: 2 }).notNull(),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
  },
  (table) => ({
    orderIdx: index('sales_acc_order_line_order_idx').on(table.tenantId, table.branchId, table.accessoryOrderId),
    itemIdx: index('sales_acc_order_line_item_idx').on(table.tenantId, table.branchId, table.accessoryItemId),
    quoteLineIdx: index('sales_acc_order_line_quote_idx').on(table.tenantId, table.accessoryQuoteLineId),
    statusIdx: index('sales_acc_order_line_status_idx').on(table.tenantId, table.status),
  }),
);

export const accessoryFitments = pgTable(
  'accessory_fitments',
  {
    ...auditColumns(),
    fitmentNumber: varchar('fitment_number', { length: 80 }).notNull(),
    accessoryOrderId: uuid('accessory_order_id')
      .notNull()
      .references(() => accessoryOrders.id),
    vehicleId: uuid('vehicle_id'),
    vin: varchar('vin', { length: 40 }),
    workBayCode: varchar('work_bay_code', { length: 60 }),
    technicianId: uuid('technician_id'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    qcCompletedBy: uuid('qc_completed_by'),
    qcCompletedAt: timestamp('qc_completed_at', { withTimezone: true }),
    customerAcknowledgedAt: timestamp('customer_acknowledged_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('scheduled').notNull(),
    checklist: jsonb('checklist').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_acc_fitment_no_uidx').on(table.tenantId, table.branchId, table.fitmentNumber),
    orderIdx: index('sales_acc_fitment_order_idx').on(table.tenantId, table.branchId, table.accessoryOrderId),
    vehicleIdx: index('sales_acc_fitment_vehicle_idx').on(table.tenantId, table.branchId, table.vehicleId),
    scheduleIdx: index('sales_acc_fitment_schedule_idx').on(table.tenantId, table.branchId, table.status, table.scheduledAt),
  }),
);

export const accessoryWarranties = pgTable(
  'accessory_warranties',
  {
    ...auditColumns(),
    warrantyNumber: varchar('warranty_number', { length: 80 }).notNull(),
    accessoryOrderLineId: uuid('accessory_order_line_id')
      .notNull()
      .references(() => accessoryOrderLines.id),
    accessoryFitmentId: uuid('accessory_fitment_id').references(() => accessoryFitments.id),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    serialNumber: varchar('serial_number', { length: 120 }),
    warrantyProvider: varchar('warranty_provider', { length: 120 }).default('oem').notNull(),
    warrantyStartDate: date('warranty_start_date').notNull(),
    warrantyEndDate: date('warranty_end_date').notNull(),
    coverageTerms: text('coverage_terms'),
    claimCount: integer('claim_count').default(0).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_acc_warranty_no_uidx').on(table.tenantId, table.branchId, table.warrantyNumber),
    lineIdx: index('sales_acc_warranty_line_idx').on(table.tenantId, table.branchId, table.accessoryOrderLineId),
    customerIdx: index('sales_acc_warranty_customer_idx').on(table.tenantId, table.branchId, table.customerId),
    expiryIdx: index('sales_acc_warranty_expiry_idx').on(table.tenantId, table.status, table.warrantyEndDate),
  }),
);
