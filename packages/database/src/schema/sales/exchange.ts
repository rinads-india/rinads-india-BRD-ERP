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

export const exchangeEvaluations = pgTable(
  'exchange_evaluations',
  {
    ...auditColumns(),
    evaluationNumber: varchar('evaluation_number', { length: 40 }).notNull(),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    customerId: uuid('customer_id').references(() => customers.id),
    bookingId: uuid('booking_id'),
    evaluatorUserId: uuid('evaluator_user_id'),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    evaluationType: varchar('evaluation_type', { length: 40 }).default('in_person').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    inspectedAt: timestamp('inspected_at', { withTimezone: true }),
    validUntil: date('valid_until'),
    customerExpectedPrice: numeric('customer_expected_price', { precision: 14, scale: 2 }),
    recommendedOfferPrice: numeric('recommended_offer_price', { precision: 14, scale: 2 }),
    finalOfferPrice: numeric('final_offer_price', { precision: 14, scale: 2 }),
    purchaseChannel: varchar('purchase_channel', { length: 60 }),
    remarks: text('remarks'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_ex_eval_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.evaluationNumber,
    ),
    customerIdx: index('sales_ex_eval_cust_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    enquiryIdx: index('sales_ex_eval_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    statusIdx: index('sales_ex_eval_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
  }),
);

export const exchangeVehicles = pgTable(
  'exchange_vehicles',
  {
    ...auditColumns(),
    evaluationId: uuid('evaluation_id')
      .notNull()
      .references(() => exchangeEvaluations.id),
    registrationNumber: varchar('registration_number', { length: 30 }).notNull(),
    registrationState: varchar('registration_state', { length: 80 }),
    make: varchar('make', { length: 80 }).notNull(),
    model: varchar('model', { length: 120 }).notNull(),
    variant: varchar('variant', { length: 120 }),
    fuelType: varchar('fuel_type', { length: 40 }),
    transmission: varchar('transmission', { length: 40 }),
    manufacturingYear: integer('manufacturing_year').notNull(),
    registrationDate: date('registration_date'),
    chassisNumber: varchar('chassis_number', { length: 60 }),
    engineNumber: varchar('engine_number', { length: 60 }),
    odometerReading: integer('odometer_reading').notNull(),
    ownerSerial: integer('owner_serial').default(1).notNull(),
    insuranceType: varchar('insurance_type', { length: 60 }),
    insuranceExpiry: date('insurance_expiry'),
    hypothecationBank: varchar('hypothecation_bank', { length: 160 }),
    rcStatus: varchar('rc_status', { length: 40 }).default('pending').notNull(),
  },
  (table) => ({
    evalIdx: uniqueIndex('sales_ex_vehicle_eval_uidx').on(
      table.tenantId,
      table.branchId,
      table.evaluationId,
    ),
    regIdx: index('sales_ex_vehicle_reg_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    makeIdx: index('sales_ex_vehicle_make_idx').on(
      table.tenantId,
      table.branchId,
      table.make,
      table.model,
    ),
  }),
);

export const exchangeValuations = pgTable(
  'exchange_valuations',
  {
    ...auditColumns(),
    evaluationId: uuid('evaluation_id')
      .notNull()
      .references(() => exchangeEvaluations.id),
    valuationSource: varchar('valuation_source', { length: 80 }).notNull(),
    valuationType: varchar('valuation_type', { length: 60 }).default('market').notNull(),
    baseValue: numeric('base_value', { precision: 14, scale: 2 }).default('0').notNull(),
    refurbishmentCost: numeric('refurbishment_cost', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    ownershipAdjustment: numeric('ownership_adjustment', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    kilometerAdjustment: numeric('kilometer_adjustment', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    accidentAdjustment: numeric('accident_adjustment', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    finalValue: numeric('final_value', { precision: 14, scale: 2 }).notNull(),
    confidenceScore: numeric('confidence_score', { precision: 5, scale: 2 }),
    valuationPayload: jsonb('valuation_payload').$type<Record<string, unknown>>(),
    valuedBy: uuid('valued_by'),
    valuedAt: timestamp('valued_at', { withTimezone: true }).defaultNow().notNull(),
    isSelected: boolean('is_selected').default(false).notNull(),
  },
  (table) => ({
    evalIdx: index('sales_ex_val_eval_idx').on(table.tenantId, table.branchId, table.evaluationId),
    sourceIdx: index('sales_ex_val_source_idx').on(
      table.tenantId,
      table.branchId,
      table.valuationSource,
    ),
    selectedIdx: index('sales_ex_val_selected_idx').on(
      table.tenantId,
      table.branchId,
      table.evaluationId,
      table.isSelected,
    ),
  }),
);

export const exchangeApprovals = pgTable(
  'exchange_approvals',
  {
    ...auditColumns(),
    evaluationId: uuid('evaluation_id')
      .notNull()
      .references(() => exchangeEvaluations.id),
    approvalType: varchar('approval_type', { length: 60 }).notNull(),
    requestedAmount: numeric('requested_amount', { precision: 14, scale: 2 }).notNull(),
    approvedAmount: numeric('approved_amount', { precision: 14, scale: 2 }),
    requestedBy: uuid('requested_by').notNull(),
    approverUserId: uuid('approver_user_id'),
    approvalLevel: integer('approval_level').default(1).notNull(),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
    notes: text('notes'),
  },
  (table) => ({
    evalIdx: index('sales_ex_appr_eval_idx').on(table.tenantId, table.branchId, table.evaluationId),
    pendingIdx: index('sales_ex_appr_pending_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.approverUserId,
    ),
  }),
);

export const exchangeDocuments = pgTable(
  'exchange_documents',
  {
    ...auditColumns(),
    evaluationId: uuid('evaluation_id')
      .notNull()
      .references(() => exchangeEvaluations.id),
    documentType: varchar('document_type', { length: 80 }).notNull(),
    documentNumber: varchar('document_number', { length: 120 }),
    fileUrl: text('file_url').notNull(),
    fileHash: varchar('file_hash', { length: 128 }),
    verificationStatus: varchar('verification_status', { length: 40 }).default('pending').notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    evalIdx: index('sales_ex_doc_eval_idx').on(table.tenantId, table.branchId, table.evaluationId),
    typeIdx: index('sales_ex_doc_type_idx').on(table.tenantId, table.branchId, table.documentType),
    statusIdx: index('sales_ex_doc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.verificationStatus,
    ),
  }),
);

export const exchangeSettlements = pgTable(
  'exchange_settlements',
  {
    ...auditColumns(),
    evaluationId: uuid('evaluation_id')
      .notNull()
      .references(() => exchangeEvaluations.id),
    bookingId: uuid('booking_id'),
    settlementNumber: varchar('settlement_number', { length: 40 }).notNull(),
    agreedExchangeValue: numeric('agreed_exchange_value', { precision: 14, scale: 2 }).notNull(),
    loanOutstandingAmount: numeric('loan_outstanding_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    lienReleaseAmount: numeric('lien_release_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    netSettlementAmount: numeric('net_settlement_amount', { precision: 14, scale: 2 }).notNull(),
    adjustmentAgainstBooking: numeric('adjustment_against_booking', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    payoutAmount: numeric('payout_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    settlementStatus: varchar('settlement_status', { length: 40 }).default('pending').notNull(),
    settledAt: timestamp('settled_at', { withTimezone: true }),
    paymentReference: varchar('payment_reference', { length: 120 }),
    handoverChecklist: jsonb('handover_checklist').$type<Record<string, unknown>>(),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_ex_settle_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.settlementNumber,
    ),
    evalIdx: index('sales_ex_settle_eval_idx').on(
      table.tenantId,
      table.branchId,
      table.evaluationId,
    ),
    statusIdx: index('sales_ex_settle_status_idx').on(
      table.tenantId,
      table.branchId,
      table.settlementStatus,
    ),
  }),
);
