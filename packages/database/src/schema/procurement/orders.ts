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

import { contracts, itemMasters } from './catalog.js';
import { prLines, purchaseRequisitions } from './requisitions.js';
import { vendors } from './vendors.js';
import { amount, jsonRecord, procurementTable, quantity, rate } from './_helpers.js';

export const purchaseOrders = procurementTable(
  'purchase_orders',
  'pr_po',
  {
    poNumber: varchar('po_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    requisitionId: uuid('requisition_id').references(() => purchaseRequisitions.id),
    contractId: uuid('contract_id').references(() => contracts.id),
    poType: varchar('po_type', { length: 48 }).default('standard').notNull(),
    poDate: date('po_date').notNull(),
    expectedDeliveryDate: date('expected_delivery_date'),
    buyerUserId: uuid('buyer_user_id').notNull(),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    subtotalAmount: amount('subtotal_amount'),
    discountAmount: amount('discount_amount'),
    taxAmount: amount('tax_amount'),
    freightAmount: amount('freight_amount'),
    totalAmount: amount('total_amount'),
    paymentTermCode: varchar('payment_term_code', { length: 40 }),
    deliveryLocationId: uuid('delivery_location_id'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_po_no_uq').on(table.tenantId, table.poNumber),
  }),
);

export const poLines = procurementTable(
  'po_lines',
  'pr_po_line',
  {
    poId: uuid('po_id')
      .notNull()
      .references(() => purchaseOrders.id),
    prLineId: uuid('pr_line_id').references(() => prLines.id),
    itemId: uuid('item_id').references(() => itemMasters.id),
    lineNumber: integer('line_number').notNull(),
    itemDescription: text('item_description').notNull(),
    uomCode: varchar('uom_code', { length: 24 }).notNull(),
    orderedQuantity: quantity('ordered_quantity'),
    receivedQuantity: quantity('received_quantity'),
    invoicedQuantity: quantity('invoiced_quantity'),
    unitPrice: amount('unit_price'),
    discountAmount: amount('discount_amount'),
    taxAmount: amount('tax_amount'),
    lineTotal: amount('line_total'),
    requiredBy: date('required_by'),
    deliveryLocationId: uuid('delivery_location_id'),
  },
  (table) => ({
    lineUq: uniqueIndex('pr_po_line_no_uq').on(table.tenantId, table.poId, table.lineNumber),
  }),
);

export const poApprovals = procurementTable(
  'po_approvals',
  'pr_po_appr',
  {
    poId: uuid('po_id')
      .notNull()
      .references(() => purchaseOrders.id),
    approvalLevel: integer('approval_level').notNull(),
    approverUserId: uuid('approver_user_id').notNull(),
    approvalRole: varchar('approval_role', { length: 80 }).notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decisionAt: timestamp('decision_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    approvalUq: uniqueIndex('pr_po_appr_uq').on(table.tenantId, table.poId, table.approvalLevel),
  }),
);

export const poAmendments = procurementTable(
  'po_amendments',
  'pr_po_amend',
  {
    poId: uuid('po_id')
      .notNull()
      .references(() => purchaseOrders.id),
    amendmentNumber: integer('amendment_number').notNull(),
    amendmentType: varchar('amendment_type', { length: 48 }).notNull(),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    summary: text('summary'),
  },
  (table) => ({
    amendmentUq: uniqueIndex('pr_po_amend_uq').on(
      table.tenantId,
      table.poId,
      table.amendmentNumber,
    ),
  }),
);

export const poAmendmentLines = procurementTable(
  'po_amendment_lines',
  'pr_po_amend_line',
  {
    amendmentId: uuid('amendment_id')
      .notNull()
      .references(() => poAmendments.id),
    poLineId: uuid('po_line_id').references(() => poLines.id),
    lineNumber: integer('line_number').notNull(),
    changeType: varchar('change_type', { length: 48 }).notNull(),
    oldValues: jsonRecord('old_values'),
    newValues: jsonRecord('new_values'),
    deltaAmount: amount('delta_amount'),
  },
  (table) => ({
    lineUq: uniqueIndex('pr_po_amend_line_uq').on(
      table.tenantId,
      table.amendmentId,
      table.lineNumber,
    ),
  }),
);

export const poStatusHistory = procurementTable('po_status_history', 'pr_po_hist', {
  poId: uuid('po_id')
    .notNull()
    .references(() => purchaseOrders.id),
  fromStatus: varchar('from_status', { length: 32 }),
  toStatus: varchar('to_status', { length: 32 }).notNull(),
  changedBy: uuid('changed_by'),
  changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
  reasonCode: varchar('reason_code', { length: 80 }),
  remarks: text('remarks'),
});

export const poTerms = procurementTable(
  'po_terms',
  'pr_po_terms',
  {
    poId: uuid('po_id')
      .notNull()
      .references(() => purchaseOrders.id),
    termType: varchar('term_type', { length: 48 }).notNull(),
    sequenceNumber: integer('sequence_number').notNull(),
    termText: text('term_text').notNull(),
    isMandatory: boolean('is_mandatory').default(true).notNull(),
  },
  (table) => ({
    termUq: uniqueIndex('pr_po_terms_uq').on(
      table.tenantId,
      table.poId,
      table.termType,
      table.sequenceNumber,
    ),
  }),
);

export const blanketPos = procurementTable(
  'blanket_pos',
  'pr_blanket',
  {
    blanketPoNumber: varchar('blanket_po_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    contractId: uuid('contract_id').references(() => contracts.id),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    releaseLimitAmount: amount('release_limit_amount'),
    totalCommittedAmount: amount('total_committed_amount'),
    consumedAmount: amount('consumed_amount'),
    buyerUserId: uuid('buyer_user_id').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_blanket_no_uq').on(table.tenantId, table.blanketPoNumber),
  }),
);

export const blanketPoReleases = procurementTable(
  'blanket_po_releases',
  'pr_blanket_rel',
  {
    blanketPoId: uuid('blanket_po_id')
      .notNull()
      .references(() => blanketPos.id),
    releaseNumber: varchar('release_number', { length: 80 }).notNull(),
    poId: uuid('po_id').references(() => purchaseOrders.id),
    releaseDate: date('release_date').notNull(),
    releaseAmount: amount('release_amount'),
    requestedBy: uuid('requested_by').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
  },
  (table) => ({
    releaseUq: uniqueIndex('pr_blanket_rel_uq').on(
      table.tenantId,
      table.blanketPoId,
      table.releaseNumber,
    ),
  }),
);

export const poDeliverySchedules = procurementTable(
  'po_delivery_schedules',
  'pr_po_sched',
  {
    poLineId: uuid('po_line_id')
      .notNull()
      .references(() => poLines.id),
    scheduleNumber: integer('schedule_number').notNull(),
    scheduledDate: date('scheduled_date').notNull(),
    scheduledQuantity: quantity('scheduled_quantity'),
    deliveredQuantity: quantity('delivered_quantity'),
    deliveryLocationId: uuid('delivery_location_id'),
    carrierName: varchar('carrier_name', { length: 160 }),
  },
  (table) => ({
    scheduleUq: uniqueIndex('pr_po_sched_uq').on(
      table.tenantId,
      table.poLineId,
      table.scheduleNumber,
    ),
  }),
);

export const poLineTaxes = procurementTable(
  'po_line_taxes',
  'pr_po_tax',
  {
    poLineId: uuid('po_line_id')
      .notNull()
      .references(() => poLines.id),
    taxType: varchar('tax_type', { length: 48 }).notNull(),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }),
    taxableAmount: amount('taxable_amount'),
    taxRate: rate('tax_rate'),
    taxAmount: amount('tax_amount'),
    inputCreditEligible: boolean('input_credit_eligible').default(true).notNull(),
  },
  (table) => ({
    taxUq: uniqueIndex('pr_po_tax_uq').on(table.tenantId, table.poLineId, table.taxType),
  }),
);

export const poReceivingTolerances = procurementTable(
  'po_receiving_tolerances',
  'pr_po_tol',
  {
    poLineId: uuid('po_line_id')
      .notNull()
      .references(() => poLines.id),
    overReceiptPercent: rate('over_receipt_percent'),
    underReceiptPercent: rate('under_receipt_percent'),
    priceTolerancePercent: rate('price_tolerance_percent'),
    closeShortAllowed: boolean('close_short_allowed').default(false).notNull(),
    inspectionRequired: boolean('inspection_required').default(false).notNull(),
  },
  (table) => ({
    toleranceUq: uniqueIndex('pr_po_tol_uq').on(table.tenantId, table.poLineId),
  }),
);

export const poMilestones = procurementTable(
  'po_milestones',
  'pr_po_mstone',
  {
    poId: uuid('po_id')
      .notNull()
      .references(() => purchaseOrders.id),
    milestoneCode: varchar('milestone_code', { length: 80 }).notNull(),
    milestoneName: varchar('milestone_name', { length: 160 }).notNull(),
    dueOn: date('due_on').notNull(),
    completedOn: date('completed_on'),
    payablePercent: rate('payable_percent'),
    payableAmount: amount('payable_amount'),
  },
  (table) => ({
    milestoneUq: uniqueIndex('pr_po_mstone_uq').on(table.tenantId, table.poId, table.milestoneCode),
  }),
);

export const poCollaborationMessages = procurementTable('po_collaboration_messages', 'pr_po_msg', {
  poId: uuid('po_id')
    .notNull()
    .references(() => purchaseOrders.id),
  messageType: varchar('message_type', { length: 48 }).default('comment').notNull(),
  senderType: varchar('sender_type', { length: 32 }).notNull(),
  senderUserId: uuid('sender_user_id'),
  sentAt: timestamp('sent_at', { withTimezone: true }).defaultNow().notNull(),
  subject: varchar('subject', { length: 200 }),
  messageBody: text('message_body').notNull(),
});
