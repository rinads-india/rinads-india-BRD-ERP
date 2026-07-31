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
import { customers } from '../crm/customers.js';
import { enquiries } from '../crm/enquiries.js';
import { quotations } from './quotations.js';

export const bookings = pgTable(
  'bookings',
  {
    ...auditColumns(),
    bookingNumber: varchar('booking_number', { length: 40 }).notNull(),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    quotationId: uuid('quotation_id').references(() => quotations.id),
    customerId: uuid('customer_id').references(() => customers.id),
    salesExecutiveId: uuid('sales_executive_id'),
    teamLeadId: uuid('team_lead_id'),
    bookingType: varchar('booking_type', { length: 40 }).default('retail').notNull(),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantId: uuid('variant_id'),
    colorId: uuid('color_id'),
    fuelType: varchar('fuel_type', { length: 40 }),
    transmission: varchar('transmission', { length: 40 }),
    status: varchar('status', { length: 40 }).default('booked').notNull(),
    bookingDate: date('booking_date').notNull(),
    expectedDeliveryDate: date('expected_delivery_date'),
    committedDeliveryDate: date('committed_delivery_date'),
    priority: integer('priority').default(3).notNull(),
    bookingSource: varchar('booking_source', { length: 60 }).default('showroom').notNull(),
    allocationStatus: varchar('allocation_status', { length: 40 }).default('pending').notNull(),
    allocatedVehicleId: uuid('allocated_vehicle_id'),
    financeRequired: boolean('finance_required').default(false).notNull(),
    insuranceRequired: boolean('insurance_required').default(true).notNull(),
    exchangeEvaluationId: uuid('exchange_evaluation_id'),
    onRoadAmount: numeric('on_road_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_booking_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.bookingNumber,
    ),
    customerIdx: index('sales_booking_cust_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    statusIdx: index('sales_booking_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    modelIdx: index('sales_booking_model_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.modelCode,
    ),
    deliveryIdx: index('sales_booking_delivery_idx').on(
      table.tenantId,
      table.branchId,
      table.committedDeliveryDate,
    ),
  }),
);

export const bookingAmounts = pgTable(
  'booking_amounts',
  {
    ...auditColumns(),
    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id),
    amountType: varchar('amount_type', { length: 60 }).notNull(),
    amount: numeric('amount', { precision: 14, scale: 2 }).notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    paymentMode: varchar('payment_mode', { length: 60 }),
    paymentReference: varchar('payment_reference', { length: 120 }),
    receiptNumber: varchar('receipt_number', { length: 60 }),
    receivedAt: timestamp('received_at', { withTimezone: true }),
    receivedBy: uuid('received_by'),
    adjustmentType: varchar('adjustment_type', { length: 60 }),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    notes: text('notes'),
  },
  (table) => ({
    bookingIdx: index('sales_booking_amt_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
    receiptIdx: index('sales_booking_amt_receipt_idx').on(
      table.tenantId,
      table.branchId,
      table.receiptNumber,
    ),
    statusIdx: index('sales_booking_amt_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
    ),
  }),
);

export const bookingStatusHistory = pgTable(
  'booking_status_history',
  {
    ...auditColumns(),
    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id),
    fromStatus: varchar('from_status', { length: 40 }),
    toStatus: varchar('to_status', { length: 40 }).notNull(),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 80 }),
    remarks: text('remarks'),
    payload: jsonb('payload').$type<Record<string, unknown>>(),
  },
  (table) => ({
    bookingIdx: index('sales_booking_hist_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
      table.changedAt,
    ),
    statusIdx: index('sales_booking_hist_status_idx').on(
      table.tenantId,
      table.branchId,
      table.toStatus,
    ),
  }),
);

export const bookingCancellations = pgTable(
  'booking_cancellations',
  {
    ...auditColumns(),
    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id),
    cancellationNumber: varchar('cancellation_number', { length: 40 }).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCategory: varchar('reason_category', { length: 80 }).notNull(),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    refundAmount: numeric('refund_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    cancellationCharges: numeric('cancellation_charges', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    approvalStatus: varchar('approval_status', { length: 40 }).default('pending').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    refundReference: varchar('refund_reference', { length: 120 }),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_booking_cancel_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.cancellationNumber,
    ),
    bookingIdx: index('sales_booking_cancel_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
    statusIdx: index('sales_booking_cancel_status_idx').on(
      table.tenantId,
      table.branchId,
      table.approvalStatus,
    ),
  }),
);

export const retailCommitments = pgTable(
  'retail_commitments',
  {
    ...auditColumns(),
    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id),
    commitmentNumber: varchar('commitment_number', { length: 40 }).notNull(),
    commitmentType: varchar('commitment_type', { length: 60 }).notNull(),
    committedBy: uuid('committed_by').notNull(),
    committedToCustomerAt: timestamp('committed_to_customer_at', { withTimezone: true }),
    committedDeliveryDate: date('committed_delivery_date'),
    promisedBenefit: text('promised_benefit'),
    estimatedCost: numeric('estimated_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    ownerUserId: uuid('owner_user_id'),
    status: varchar('status', { length: 40 }).default('open').notNull(),
    fulfilledAt: timestamp('fulfilled_at', { withTimezone: true }),
    fulfillmentEvidenceUrl: text('fulfillment_evidence_url'),
    escalationLevel: integer('escalation_level').default(0).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_retail_commit_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.commitmentNumber,
    ),
    bookingIdx: index('sales_retail_commit_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
    ownerIdx: index('sales_retail_commit_owner_idx').on(
      table.tenantId,
      table.branchId,
      table.ownerUserId,
      table.status,
    ),
  }),
);

export const bookingDocuments = pgTable(
  'booking_documents',
  {
    ...auditColumns(),
    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id),
    documentType: varchar('document_type', { length: 80 }).notNull(),
    documentName: varchar('document_name', { length: 180 }).notNull(),
    fileUrl: text('file_url').notNull(),
    fileHash: varchar('file_hash', { length: 128 }),
    verificationStatus: varchar('verification_status', { length: 40 }).default('pending').notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
  },
  (table) => ({
    bookingIdx: index('sales_booking_doc_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
    typeIdx: index('sales_booking_doc_type_idx').on(
      table.tenantId,
      table.branchId,
      table.documentType,
    ),
    statusIdx: index('sales_booking_doc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.verificationStatus,
    ),
  }),
);

export const bookingApprovals = pgTable(
  'booking_approvals',
  {
    ...auditColumns(),
    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id),
    approvalType: varchar('approval_type', { length: 80 }).notNull(),
    approvalLevel: integer('approval_level').default(1).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approverUserId: uuid('approver_user_id'),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
    policySnapshot: jsonb('policy_snapshot').$type<Record<string, unknown>>(),
    notes: text('notes'),
  },
  (table) => ({
    bookingIdx: index('sales_booking_appr_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
    pendingIdx: index('sales_booking_appr_pending_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.approverUserId,
    ),
  }),
);
