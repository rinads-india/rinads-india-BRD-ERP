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
import { leads } from './leads.js';

export const enquiries = pgTable(
  'enquiries',
  {
    ...auditColumns(),
    enquiryNumber: varchar('enquiry_number', { length: 40 }).notNull(),
    leadId: uuid('lead_id').references(() => leads.id),
    customerId: uuid('customer_id'),
    assignedTo: uuid('assigned_to'),
    enquiryType: varchar('enquiry_type', { length: 40 }).default('new_vehicle').notNull(),
    enquiryStage: varchar('enquiry_stage', { length: 40 }).default('needs_analysis').notNull(),
    status: varchar('status', { length: 40 }).default('open').notNull(),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    purchaseTimeline: varchar('purchase_timeline', { length: 40 }),
    intendedUse: varchar('intended_use', { length: 80 }),
    financeRequired: boolean('finance_required').default(false).notNull(),
    exchangeRequired: boolean('exchange_required').default(false).notNull(),
    testDriveRequired: boolean('test_drive_required').default(false).notNull(),
    budgetMin: numeric('budget_min', { precision: 14, scale: 2 }),
    budgetMax: numeric('budget_max', { precision: 14, scale: 2 }),
    expectedBookingDate: date('expected_booking_date'),
    expectedDeliveryDate: date('expected_delivery_date'),
    openedAt: timestamp('opened_at', { withTimezone: true }).defaultNow().notNull(),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    closureReason: varchar('closure_reason', { length: 120 }),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_enq_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.enquiryNumber,
    ),
    leadIdx: index('crm_enq_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    customerIdx: index('crm_enq_customer_idx').on(table.tenantId, table.branchId, table.customerId),
    statusIdx: index('crm_enq_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    assignedIdx: index('crm_enq_assigned_idx').on(
      table.tenantId,
      table.branchId,
      table.assignedTo,
      table.expectedBookingDate,
    ),
  }),
);

export const enquiryLines = pgTable(
  'enquiry_lines',
  {
    ...auditColumns(),
    enquiryId: uuid('enquiry_id')
      .notNull()
      .references(() => enquiries.id),
    lineNumber: integer('line_number').notNull(),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantId: uuid('variant_id'),
    exteriorColorId: uuid('exterior_color_id'),
    interiorColor: varchar('interior_color', { length: 80 }),
    fuelType: varchar('fuel_type', { length: 40 }),
    transmission: varchar('transmission', { length: 40 }),
    quantity: integer('quantity').default(1).notNull(),
    priorityRank: integer('priority_rank').default(1).notNull(),
    expectedPrice: numeric('expected_price', { precision: 14, scale: 2 }),
    availabilityRequiredBy: date('availability_required_by'),
    isPrimaryChoice: boolean('is_primary_choice').default(false).notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    enquiryLineIdx: uniqueIndex('crm_enq_line_uidx').on(
      table.tenantId,
      table.branchId,
      table.enquiryId,
      table.lineNumber,
    ),
    modelIdx: index('crm_enq_line_model_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.modelCode,
    ),
  }),
);

export const enquiryStatusHistory = pgTable(
  'enquiry_status_history',
  {
    ...auditColumns(),
    enquiryId: uuid('enquiry_id')
      .notNull()
      .references(() => enquiries.id),
    fromStatus: varchar('from_status', { length: 40 }),
    toStatus: varchar('to_status', { length: 40 }).notNull(),
    fromStage: varchar('from_stage', { length: 40 }),
    toStage: varchar('to_stage', { length: 40 }),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 80 }),
    notes: text('notes'),
  },
  (table) => ({
    enquiryIdx: index('crm_enq_status_hist_idx').on(
      table.tenantId,
      table.branchId,
      table.enquiryId,
      table.changedAt,
    ),
    statusIdx: index('crm_enq_status_to_idx').on(table.tenantId, table.branchId, table.toStatus),
  }),
);

export const enquiryCompetitors = pgTable(
  'enquiry_competitors',
  {
    ...auditColumns(),
    enquiryId: uuid('enquiry_id')
      .notNull()
      .references(() => enquiries.id),
    competitorMake: varchar('competitor_make', { length: 80 }).notNull(),
    competitorModel: varchar('competitor_model', { length: 120 }).notNull(),
    competitorVariant: varchar('competitor_variant', { length: 120 }),
    quotedPrice: numeric('quoted_price', { precision: 14, scale: 2 }),
    dealershipName: varchar('dealership_name', { length: 180 }),
    perceivedStrengths: text('perceived_strengths'),
    perceivedWeaknesses: text('perceived_weaknesses'),
    customerLeaning: varchar('customer_leaning', { length: 40 }).default('undecided').notNull(),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    enquiryIdx: index('crm_enq_comp_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    modelIdx: index('crm_enq_comp_model_idx').on(
      table.tenantId,
      table.branchId,
      table.competitorMake,
      table.competitorModel,
    ),
  }),
);

export const enquiryLostReasons = pgTable(
  'enquiry_lost_reasons',
  {
    ...auditColumns(),
    enquiryId: uuid('enquiry_id')
      .notNull()
      .references(() => enquiries.id),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    reasonCategory: varchar('reason_category', { length: 80 }).notNull(),
    competitorMake: varchar('competitor_make', { length: 80 }),
    competitorModel: varchar('competitor_model', { length: 120 }),
    lostToDealer: varchar('lost_to_dealer', { length: 180 }),
    priceGap: numeric('price_gap', { precision: 14, scale: 2 }),
    lostAt: timestamp('lost_at', { withTimezone: true }).defaultNow().notNull(),
    recordedBy: uuid('recorded_by'),
    followupAllowed: boolean('followup_allowed').default(true).notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    enquiryIdx: index('crm_enq_lost_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    reasonIdx: index('crm_enq_lost_reason_idx').on(
      table.tenantId,
      table.branchId,
      table.reasonCategory,
      table.reasonCode,
    ),
    lostAtIdx: index('crm_enq_lost_at_idx').on(table.tenantId, table.branchId, table.lostAt),
  }),
);
