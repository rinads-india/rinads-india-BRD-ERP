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
import { serviceAppointments } from './appointments.js';

export const jobCards = pgTable(
  'job_cards',
  {
    ...auditColumns(),
    jobCardNumber: varchar('job_card_number', { length: 64 }).notNull(),
    serviceAppointmentId: uuid('service_appointment_id').references(() => serviceAppointments.id),
    customerId: uuid('customer_id'),
    vehicleId: uuid('vehicle_id'),
    registrationNumber: varchar('registration_number', { length: 24 }).notNull(),
    vin: varchar('vin', { length: 32 }),
    modelCode: varchar('model_code', { length: 80 }),
    serviceAdvisorId: uuid('service_advisor_id').notNull(),
    leadTechnicianId: uuid('lead_technician_id'),
    jobCardType: varchar('job_card_type', { length: 48 }).notNull(),
    serviceCategory: varchar('service_category', { length: 64 }).notNull(),
    openedAt: timestamp('opened_at', { withTimezone: true }).defaultNow().notNull(),
    promisedReadyAt: timestamp('promised_ready_at', { withTimezone: true }),
    workStartedAt: timestamp('work_started_at', { withTimezone: true }),
    workCompletedAt: timestamp('work_completed_at', { withTimezone: true }),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    odometerIn: integer('odometer_in').notNull(),
    odometerOut: integer('odometer_out'),
    fuelLevelInPercent: numeric('fuel_level_in_percent', { precision: 5, scale: 2 }),
    fuelLevelOutPercent: numeric('fuel_level_out_percent', { precision: 5, scale: 2 }),
    customerVoice: text('customer_voice'),
    internalRemarks: text('internal_remarks'),
    priority: integer('priority').default(3).notNull(),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_jc_number_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardNumber,
    ),
    appointmentIdx: index('wrk_jc_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    vehicleIdx: index('wrk_jc_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    advisorIdx: index('wrk_jc_advisor_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAdvisorId,
    ),
    technicianIdx: index('wrk_jc_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.leadTechnicianId,
    ),
    statusIdx: index('wrk_jc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    promisedIdx: index('wrk_jc_promised_idx').on(
      table.tenantId,
      table.branchId,
      table.promisedReadyAt,
    ),
    deletedAtIdx: index('wrk_jc_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardStatusHistory = pgTable(
  'job_card_status_history',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    transitionReason: varchar('transition_reason', { length: 160 }),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    jobCardIdx: index('wrk_jc_hist_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    changedIdx: index('wrk_jc_hist_changed_idx').on(
      table.tenantId,
      table.branchId,
      table.changedAt,
    ),
    statusIdx: index('wrk_jc_hist_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_hist_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardLines = pgTable(
  'job_card_lines',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    lineNumber: integer('line_number').notNull(),
    lineType: varchar('line_type', { length: 40 }).notNull(),
    sourceType: varchar('source_type', { length: 40 }).default('advisor').notNull(),
    operationCode: varchar('operation_code', { length: 80 }),
    partNumber: varchar('part_number', { length: 80 }),
    description: text('description').notNull(),
    technicianId: uuid('technician_id'),
    bayId: uuid('bay_id'),
    quantity: numeric('quantity', { precision: 12, scale: 3 }).default('1').notNull(),
    estimatedHours: numeric('estimated_hours', { precision: 8, scale: 2 }),
    labourAmount: numeric('labour_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    partsAmount: numeric('parts_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    warrantyEligible: boolean('warranty_eligible').default(false).notNull(),
    customerApproved: boolean('customer_approved').default(false).notNull(),
    approvalRequired: boolean('approval_required').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    jobLineUq: uniqueIndex('wrk_jc_lines_no_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
      table.lineNumber,
    ),
    jobCardIdx: index('wrk_jc_lines_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    techIdx: index('wrk_jc_lines_tech_idx').on(table.tenantId, table.branchId, table.technicianId),
    typeIdx: index('wrk_jc_lines_type_idx').on(table.tenantId, table.branchId, table.lineType),
    statusIdx: index('wrk_jc_lines_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_lines_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardComplaints = pgTable(
  'job_card_complaints',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    complaintNumber: integer('complaint_number').notNull(),
    complaintCategory: varchar('complaint_category', { length: 80 }).notNull(),
    symptomCode: varchar('symptom_code', { length: 80 }),
    customerDescription: text('customer_description').notNull(),
    advisorObservation: text('advisor_observation'),
    diagnosisRequired: boolean('diagnosis_required').default(true).notNull(),
    rootCause: text('root_cause'),
    resolutionNotes: text('resolution_notes'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    complaintUq: uniqueIndex('wrk_jc_comp_no_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
      table.complaintNumber,
    ),
    jobCardIdx: index('wrk_jc_comp_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    categoryIdx: index('wrk_jc_comp_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.complaintCategory,
    ),
    statusIdx: index('wrk_jc_comp_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_comp_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardAdvisories = pgTable(
  'job_card_advisories',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    advisoryCode: varchar('advisory_code', { length: 80 }).notNull(),
    advisoryType: varchar('advisory_type', { length: 48 }).notNull(),
    severity: varchar('severity', { length: 24 }).default('medium').notNull(),
    description: text('description').notNull(),
    estimatedAmount: numeric('estimated_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    recommendedBy: uuid('recommended_by'),
    customerDecision: varchar('customer_decision', { length: 32 }).default('pending').notNull(),
    decisionAt: timestamp('decision_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_jc_adv_code_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
      table.advisoryCode,
    ),
    jobCardIdx: index('wrk_jc_adv_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    severityIdx: index('wrk_jc_adv_severity_idx').on(
      table.tenantId,
      table.branchId,
      table.severity,
    ),
    statusIdx: index('wrk_jc_adv_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_adv_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardApprovals = pgTable(
  'job_card_approvals',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    approvalNumber: varchar('approval_number', { length: 64 }).notNull(),
    approvalType: varchar('approval_type', { length: 48 }).notNull(),
    requestedAmount: numeric('requested_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approverName: varchar('approver_name', { length: 160 }),
    approverPhone: varchar('approver_phone', { length: 24 }),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    approvalMode: varchar('approval_mode', { length: 40 }).default('phone').notNull(),
    evidenceUrl: text('evidence_url'),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_jc_appr_no_uq').on(
      table.tenantId,
      table.branchId,
      table.approvalNumber,
    ),
    jobCardIdx: index('wrk_jc_appr_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    requestIdx: index('wrk_jc_appr_req_idx').on(table.tenantId, table.branchId, table.requestedAt),
    statusIdx: index('wrk_jc_appr_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_appr_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardChecklists = pgTable(
  'job_card_checklists',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    checklistCode: varchar('checklist_code', { length: 80 }).notNull(),
    checklistName: varchar('checklist_name', { length: 160 }).notNull(),
    checklistType: varchar('checklist_type', { length: 48 }).notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    completedBy: uuid('completed_by'),
    totalItems: integer('total_items').default(0).notNull(),
    passedItems: integer('passed_items').default(0).notNull(),
    failedItems: integer('failed_items').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_jc_chk_code_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
      table.checklistCode,
    ),
    jobCardIdx: index('wrk_jc_chk_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    typeIdx: index('wrk_jc_chk_type_idx').on(table.tenantId, table.branchId, table.checklistType),
    statusIdx: index('wrk_jc_chk_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_chk_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardChecklistItems = pgTable(
  'job_card_checklist_items',
  {
    ...auditColumns(),
    jobCardChecklistId: uuid('job_card_checklist_id')
      .notNull()
      .references(() => jobCardChecklists.id),
    itemCode: varchar('item_code', { length: 80 }).notNull(),
    itemName: varchar('item_name', { length: 180 }).notNull(),
    expectedValue: text('expected_value'),
    observedValue: text('observed_value'),
    result: varchar('result', { length: 32 }).default('pending').notNull(),
    mandatory: boolean('mandatory').default(true).notNull(),
    checkedBy: uuid('checked_by'),
    checkedAt: timestamp('checked_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    itemUq: uniqueIndex('wrk_jc_chk_item_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardChecklistId,
      table.itemCode,
    ),
    checklistIdx: index('wrk_jc_chk_item_chk_idx').on(
      table.tenantId,
      table.branchId,
      table.jobCardChecklistId,
    ),
    resultIdx: index('wrk_jc_chk_item_result_idx').on(table.tenantId, table.branchId, table.result),
    statusIdx: index('wrk_jc_chk_item_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_chk_item_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardTimeLogs = pgTable(
  'job_card_time_logs',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    jobCardLineId: uuid('job_card_line_id').references(() => jobCardLines.id),
    technicianId: uuid('technician_id').notNull(),
    bayId: uuid('bay_id'),
    activityType: varchar('activity_type', { length: 48 }).notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }).notNull(),
    endedAt: timestamp('ended_at', { withTimezone: true }),
    durationMinutes: integer('duration_minutes'),
    billableMinutes: integer('billable_minutes').default(0).notNull(),
    notes: text('notes'),
    status: varchar('status', { length: 32 }).default('running').notNull(),
  },
  (table) => ({
    jobCardIdx: index('wrk_jc_time_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    lineIdx: index('wrk_jc_time_line_idx').on(table.tenantId, table.branchId, table.jobCardLineId),
    techIdx: index('wrk_jc_time_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianId,
      table.startedAt,
    ),
    statusIdx: index('wrk_jc_time_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_time_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardHolds = pgTable(
  'job_card_holds',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    holdReasonCode: varchar('hold_reason_code', { length: 80 }).notNull(),
    holdReason: text('hold_reason').notNull(),
    heldBy: uuid('held_by').notNull(),
    heldAt: timestamp('held_at', { withTimezone: true }).defaultNow().notNull(),
    expectedReleaseAt: timestamp('expected_release_at', { withTimezone: true }),
    releasedBy: uuid('released_by'),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    releaseRemarks: text('release_remarks'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    jobCardIdx: index('wrk_jc_hold_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    reasonIdx: index('wrk_jc_hold_reason_idx').on(
      table.tenantId,
      table.branchId,
      table.holdReasonCode,
    ),
    statusIdx: index('wrk_jc_hold_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_hold_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardCustomerAuthorizations = pgTable(
  'job_card_customer_authorizations',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    authorizationType: varchar('authorization_type', { length: 48 }).notNull(),
    authorizedName: varchar('authorized_name', { length: 160 }).notNull(),
    authorizedPhone: varchar('authorized_phone', { length: 24 }).notNull(),
    authorizedAt: timestamp('authorized_at', { withTimezone: true }).defaultNow().notNull(),
    authorizationMode: varchar('authorization_mode', { length: 40 }).notNull(),
    maximumApprovedAmount: numeric('maximum_approved_amount', { precision: 14, scale: 2 }),
    evidenceUrl: text('evidence_url'),
    status: varchar('status', { length: 32 }).default('approved').notNull(),
  },
  (table) => ({
    jobCardIdx: index('wrk_jc_auth_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    timeIdx: index('wrk_jc_auth_time_idx').on(table.tenantId, table.branchId, table.authorizedAt),
    statusIdx: index('wrk_jc_auth_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_auth_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardVehicleReadings = pgTable(
  'job_card_vehicle_readings',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    readingType: varchar('reading_type', { length: 48 }).notNull(),
    odometerReading: integer('odometer_reading'),
    fuelLevelPercent: numeric('fuel_level_percent', { precision: 5, scale: 2 }),
    tyrePressureJson: jsonb('tyre_pressure_json').$type<JsonRecord>().default({}).notNull(),
    batteryVoltage: numeric('battery_voltage', { precision: 6, scale: 2 }),
    capturedBy: uuid('captured_by'),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    jobCardIdx: index('wrk_jc_read_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    typeIdx: index('wrk_jc_read_type_idx').on(table.tenantId, table.branchId, table.readingType),
    statusIdx: index('wrk_jc_read_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_read_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardDocuments = pgTable(
  'job_card_documents',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentNumber: varchar('document_number', { length: 80 }),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    mimeType: varchar('mime_type', { length: 120 }),
    uploadedBy: uuid('uploaded_by'),
    uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    jobCardIdx: index('wrk_jc_doc_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    typeIdx: index('wrk_jc_doc_type_idx').on(table.tenantId, table.branchId, table.documentType),
    statusIdx: index('wrk_jc_doc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_doc_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardSublets = pgTable(
  'job_card_sublets',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    subletNumber: varchar('sublet_number', { length: 64 }).notNull(),
    vendorId: uuid('vendor_id'),
    vendorName: varchar('vendor_name', { length: 180 }).notNull(),
    workDescription: text('work_description').notNull(),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    returnedAt: timestamp('returned_at', { withTimezone: true }),
    estimatedAmount: numeric('estimated_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    actualAmount: numeric('actual_amount', { precision: 14, scale: 2 }),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_jc_sublet_no_uq').on(
      table.tenantId,
      table.branchId,
      table.subletNumber,
    ),
    jobCardIdx: index('wrk_jc_sublet_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    vendorIdx: index('wrk_jc_sublet_vendor_idx').on(table.tenantId, table.branchId, table.vendorId),
    statusIdx: index('wrk_jc_sublet_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_sublet_deleted_idx').on(table.deletedAt),
  }),
);

export const jobCardCampaigns = pgTable(
  'job_card_campaigns',
  {
    ...auditColumns(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    campaignCode: varchar('campaign_code', { length: 80 }).notNull(),
    campaignName: varchar('campaign_name', { length: 180 }).notNull(),
    campaignType: varchar('campaign_type', { length: 48 }).notNull(),
    oemReferenceNumber: varchar('oem_reference_number', { length: 120 }),
    eligible: boolean('eligible').default(true).notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    campaignUq: uniqueIndex('wrk_jc_campaign_uq').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
      table.campaignCode,
    ),
    jobCardIdx: index('wrk_jc_campaign_job_idx').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
    ),
    codeIdx: index('wrk_jc_campaign_code_idx').on(
      table.tenantId,
      table.branchId,
      table.campaignCode,
    ),
    statusIdx: index('wrk_jc_campaign_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_jc_campaign_deleted_idx').on(table.deletedAt),
  }),
);
