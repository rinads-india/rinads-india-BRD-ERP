import {
  boolean,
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
import { jobCards } from './job_cards.js';
import { workshopInvoices } from './billing.js';

export const workshopDeliveries = pgTable(
  'workshop_deliveries',
  {
    ...auditColumns(),
    deliveryNumber: varchar('delivery_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    workshopInvoiceId: uuid('workshop_invoice_id').references(() => workshopInvoices.id),
    customerId: uuid('customer_id'),
    deliveredToName: varchar('delivered_to_name', { length: 160 }).notNull(),
    deliveredToPhone: varchar('delivered_to_phone', { length: 24 }).notNull(),
    relationshipToCustomer: varchar('relationship_to_customer', { length: 48 })
      .default('self')
      .notNull(),
    deliveredBy: uuid('delivered_by').notNull(),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    odometerOut: integer('odometer_out'),
    fuelLevelOutPercent: numeric('fuel_level_out_percent', { precision: 5, scale: 2 }),
    invoiceSettled: boolean('invoice_settled').default(false).notNull(),
    customerSignatureUrl: text('customer_signature_url'),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_delivery_no_uq').on(
      table.tenantId,
      table.branchId,
      table.deliveryNumber,
    ),
    jobCardIdx: index('wrk_delivery_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    invoiceIdx: index('wrk_delivery_inv_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopInvoiceId,
    ),
    deliveredIdx: index('wrk_delivery_time_idx').on(
      table.tenantId,
      table.branchId,
      table.deliveredAt,
    ),
    statusIdx: index('wrk_delivery_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_delivery_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopDeliveryChecklists = pgTable(
  'workshop_delivery_checklists',
  {
    ...auditColumns(),
    workshopDeliveryId: uuid('workshop_delivery_id')
      .notNull()
      .references(() => workshopDeliveries.id),
    itemCode: varchar('item_code', { length: 80 }).notNull(),
    itemName: varchar('item_name', { length: 180 }).notNull(),
    itemCategory: varchar('item_category', { length: 80 }).notNull(),
    mandatory: boolean('mandatory').default(true).notNull(),
    completed: boolean('completed').default(false).notNull(),
    completedBy: uuid('completed_by'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    itemUq: uniqueIndex('wrk_delivery_chk_item_uq').on(
      table.tenantId,
      table.branchId,
      table.workshopDeliveryId,
      table.itemCode,
    ),
    deliveryIdx: index('wrk_delivery_chk_delivery_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopDeliveryId,
    ),
    categoryIdx: index('wrk_delivery_chk_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.itemCategory,
    ),
    statusIdx: index('wrk_delivery_chk_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_delivery_chk_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopCustomerFeedback = pgTable(
  'workshop_customer_feedback',
  {
    ...auditColumns(),
    feedbackNumber: varchar('feedback_number', { length: 64 }).notNull(),
    workshopDeliveryId: uuid('workshop_delivery_id')
      .notNull()
      .references(() => workshopDeliveries.id),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    customerId: uuid('customer_id'),
    ratingOverall: integer('rating_overall').notNull(),
    ratingAdvisor: integer('rating_advisor'),
    ratingQuality: integer('rating_quality'),
    ratingTimeliness: integer('rating_timeliness'),
    npsScore: integer('nps_score'),
    comments: text('comments'),
    capturedChannel: varchar('captured_channel', { length: 40 }).default('in_person').notNull(),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
    followupRequired: boolean('followup_required').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('captured').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_feedback_no_uq').on(
      table.tenantId,
      table.branchId,
      table.feedbackNumber,
    ),
    deliveryIdx: index('wrk_feedback_delivery_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopDeliveryId,
    ),
    jobCardIdx: index('wrk_feedback_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    statusIdx: index('wrk_feedback_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_feedback_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPsfLinks = pgTable(
  'workshop_psf_links',
  {
    ...auditColumns(),
    workshopDeliveryId: uuid('workshop_delivery_id')
      .notNull()
      .references(() => workshopDeliveries.id),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    psfCaseId: uuid('psf_case_id'),
    psfStage: varchar('psf_stage', { length: 48 }).notNull(),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    assignedTo: uuid('assigned_to'),
    outcome: varchar('outcome', { length: 80 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    deliveryIdx: index('wrk_psf_delivery_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopDeliveryId,
    ),
    jobCardIdx: index('wrk_psf_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    scheduleIdx: index('wrk_psf_schedule_idx').on(
      table.tenantId,
      table.branchId,
      table.scheduledAt,
    ),
    statusIdx: index('wrk_psf_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_psf_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopDeliveryDocuments = pgTable(
  'workshop_delivery_documents',
  {
    ...auditColumns(),
    workshopDeliveryId: uuid('workshop_delivery_id')
      .notNull()
      .references(() => workshopDeliveries.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    metadataJson: jsonb('metadata_json').$type<JsonRecord>().default({}).notNull(),
    uploadedBy: uuid('uploaded_by'),
    uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    deliveryIdx: index('wrk_delivery_doc_delivery_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopDeliveryId,
    ),
    typeIdx: index('wrk_delivery_doc_type_idx').on(
      table.tenantId,
      table.branchId,
      table.documentType,
    ),
    statusIdx: index('wrk_delivery_doc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_delivery_doc_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopDeliveryGatePasses = pgTable(
  'workshop_delivery_gate_passes',
  {
    ...auditColumns(),
    gatePassNumber: varchar('gate_pass_number', { length: 64 }).notNull(),
    workshopDeliveryId: uuid('workshop_delivery_id')
      .notNull()
      .references(() => workshopDeliveries.id),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    issuedBy: uuid('issued_by').notNull(),
    issuedAt: timestamp('issued_at', { withTimezone: true }).defaultNow().notNull(),
    validUntil: timestamp('valid_until', { withTimezone: true }),
    securityClearedBy: uuid('security_cleared_by'),
    securityClearedAt: timestamp('security_cleared_at', { withTimezone: true }),
    exitOdometer: integer('exit_odometer'),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_delivery_gate_no_uq').on(
      table.tenantId,
      table.branchId,
      table.gatePassNumber,
    ),
    deliveryIdx: index('wrk_delivery_gate_delivery_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopDeliveryId,
    ),
    jobCardIdx: index('wrk_delivery_gate_job_idx').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
    ),
    statusIdx: index('wrk_delivery_gate_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_delivery_gate_deleted_idx').on(table.deletedAt),
  }),
);
