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

export const psfCalls = pgTable(
  'psf_calls',
  {
    ...auditColumns(),
    psfCallNumber: varchar('psf_call_number', { length: 64 }).notNull(),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    salesBookingId: uuid('sales_booking_id'),
    serviceRepairOrderId: uuid('service_repair_order_id'),
    psfType: varchar('psf_type', { length: 48 }).notNull(),
    psfStage: varchar('psf_stage', { length: 48 }).notNull(),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
    attemptedAt: timestamp('attempted_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    assignedAgentId: uuid('assigned_agent_id'),
    customerPhone: varchar('customer_phone', { length: 24 }).notNull(),
    callDirection: varchar('call_direction', { length: 24 }).default('outbound').notNull(),
    callDurationSeconds: integer('call_duration_seconds'),
    disposition: varchar('disposition', { length: 64 }),
    nextFollowUpAt: timestamp('next_follow_up_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    tenantIdx: index('psf_calls_tenant_idx').on(table.tenantId),
    statusIdx: index('psf_calls_status_idx').on(table.status),
    customerIdx: index('psf_calls_customer_id_idx').on(table.customerId),
    vehicleIdx: index('psf_calls_vehicle_id_idx').on(table.vehicleId),
    bookingIdx: index('psf_calls_booking_id_idx').on(table.salesBookingId),
    agentIdx: index('psf_calls_agent_id_idx').on(table.assignedAgentId),
    tenantStatusIdx: index('psf_calls_tenant_status_idx').on(table.tenantId, table.status),
    psfCallNumberUq: uniqueIndex('psf_calls_tenant_number_uq').on(
      table.tenantId,
      table.psfCallNumber,
    ),
  }),
);

export const psfOutcomes = pgTable(
  'psf_outcomes',
  {
    ...auditColumns(),
    psfCallId: uuid('psf_call_id')
      .notNull()
      .references(() => psfCalls.id),
    outcomeCode: varchar('outcome_code', { length: 64 }).notNull(),
    satisfactionRating: integer('satisfaction_rating'),
    issueReported: boolean('issue_reported').default(false).notNull(),
    complaintId: uuid('complaint_id'),
    feedbackSummary: text('feedback_summary'),
    actionRequired: boolean('action_required').default(false).notNull(),
    actionOwnerId: uuid('action_owner_id'),
    actionDueAt: timestamp('action_due_at', { withTimezone: true }),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    tenantIdx: index('psf_outcomes_tenant_idx').on(table.tenantId),
    statusIdx: index('psf_outcomes_status_idx').on(table.status),
    psfCallIdx: index('psf_outcomes_psf_call_id_idx').on(table.psfCallId),
    complaintIdx: index('psf_outcomes_complaint_id_idx').on(table.complaintId),
    actionOwnerIdx: index('psf_outcomes_action_owner_id_idx').on(table.actionOwnerId),
    tenantStatusIdx: index('psf_outcomes_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const npsSurveys = pgTable(
  'nps_surveys',
  {
    ...auditColumns(),
    surveyCode: varchar('survey_code', { length: 48 }).notNull(),
    surveyName: varchar('survey_name', { length: 160 }).notNull(),
    touchpoint: varchar('touchpoint', { length: 64 }).notNull(),
    channel: varchar('channel', { length: 48 }).notNull(),
    questionText: text('question_text').notNull(),
    startDate: date('start_date').notNull(),
    endDate: date('end_date'),
    targetAudience: varchar('target_audience', { length: 64 }).notNull(),
    minScore: integer('min_score').default(0).notNull(),
    maxScore: integer('max_score').default(10).notNull(),
    promoterThreshold: integer('promoter_threshold').default(9).notNull(),
    detractorThreshold: integer('detractor_threshold').default(6).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('nps_surveys_tenant_idx').on(table.tenantId),
    statusIdx: index('nps_surveys_status_idx').on(table.status),
    tenantStatusIdx: index('nps_surveys_tenant_status_idx').on(table.tenantId, table.status),
    surveyCodeUq: uniqueIndex('nps_surveys_tenant_code_uq').on(table.tenantId, table.surveyCode),
  }),
);

export const npsResponses = pgTable(
  'nps_responses',
  {
    ...auditColumns(),
    npsSurveyId: uuid('nps_survey_id')
      .notNull()
      .references(() => npsSurveys.id),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    salesBookingId: uuid('sales_booking_id'),
    serviceRepairOrderId: uuid('service_repair_order_id'),
    responseToken: varchar('response_token', { length: 96 }).notNull(),
    score: integer('score').notNull(),
    classification: varchar('classification', { length: 24 }).notNull(),
    comments: text('comments'),
    respondedAt: timestamp('responded_at', { withTimezone: true }).notNull(),
    channel: varchar('channel', { length: 48 }),
    followUpRequired: boolean('follow_up_required').default(false).notNull(),
    complaintId: uuid('complaint_id'),
    status: varchar('status', { length: 32 }).default('submitted').notNull(),
  },
  (table) => ({
    tenantIdx: index('nps_responses_tenant_idx').on(table.tenantId),
    statusIdx: index('nps_responses_status_idx').on(table.status),
    surveyIdx: index('nps_responses_survey_id_idx').on(table.npsSurveyId),
    customerIdx: index('nps_responses_customer_id_idx').on(table.customerId),
    complaintIdx: index('nps_responses_complaint_id_idx').on(table.complaintId),
    tenantStatusIdx: index('nps_responses_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const csiSurveys = pgTable(
  'csi_surveys',
  {
    ...auditColumns(),
    csiSurveyNumber: varchar('csi_survey_number', { length: 64 }).notNull(),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    salesBookingId: uuid('sales_booking_id'),
    surveyType: varchar('survey_type', { length: 48 }).notNull(),
    surveyDate: date('survey_date').notNull(),
    salesExperienceScore: integer('sales_experience_score'),
    deliveryExperienceScore: integer('delivery_experience_score'),
    serviceExperienceScore: integer('service_experience_score'),
    productExplanationScore: integer('product_explanation_score'),
    overallScore: numeric('overall_score', { precision: 5, scale: 2 }),
    comments: text('comments'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('csi_surveys_tenant_idx').on(table.tenantId),
    statusIdx: index('csi_surveys_status_idx').on(table.status),
    customerIdx: index('csi_surveys_customer_id_idx').on(table.customerId),
    vehicleIdx: index('csi_surveys_vehicle_id_idx').on(table.vehicleId),
    bookingIdx: index('csi_surveys_booking_id_idx').on(table.salesBookingId),
    tenantStatusIdx: index('csi_surveys_tenant_status_idx').on(table.tenantId, table.status),
    csiSurveyNumberUq: uniqueIndex('csi_surveys_tenant_number_uq').on(
      table.tenantId,
      table.csiSurveyNumber,
    ),
  }),
);

export const complaintCategories = pgTable(
  'complaint_categories',
  {
    ...auditColumns(),
    categoryCode: varchar('category_code', { length: 48 }).notNull(),
    categoryName: varchar('category_name', { length: 160 }).notNull(),
    parentCategoryId: uuid('parent_category_id'),
    departmentCode: varchar('department_code', { length: 48 }).notNull(),
    severityDefault: varchar('severity_default', { length: 24 }).default('medium').notNull(),
    description: text('description'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaint_categories_tenant_idx').on(table.tenantId),
    statusIdx: index('complaint_categories_status_idx').on(table.status),
    parentIdx: index('complaint_categories_parent_id_idx').on(table.parentCategoryId),
    tenantStatusIdx: index('complaint_categories_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    categoryCodeUq: uniqueIndex('complaint_categories_tenant_code_uq').on(
      table.tenantId,
      table.categoryCode,
    ),
  }),
);

export const complaintSlaPolicies = pgTable(
  'complaint_sla_policies',
  {
    ...auditColumns(),
    policyCode: varchar('policy_code', { length: 48 }).notNull(),
    policyName: varchar('policy_name', { length: 160 }).notNull(),
    complaintCategoryId: uuid('complaint_category_id').references(() => complaintCategories.id),
    severity: varchar('severity', { length: 24 }).notNull(),
    responseSlaHours: integer('response_sla_hours').notNull(),
    resolutionSlaHours: integer('resolution_sla_hours').notNull(),
    escalationSlaHours: integer('escalation_sla_hours').notNull(),
    businessHoursOnly: boolean('business_hours_only').default(true).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaint_sla_policies_tenant_idx').on(table.tenantId),
    statusIdx: index('complaint_sla_policies_status_idx').on(table.status),
    categoryIdx: index('complaint_sla_policies_category_id_idx').on(table.complaintCategoryId),
    tenantStatusIdx: index('complaint_sla_policies_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    policyCodeUq: uniqueIndex('complaint_sla_policies_tenant_code_uq').on(
      table.tenantId,
      table.policyCode,
    ),
  }),
);

export const complaints = pgTable(
  'complaints',
  {
    ...auditColumns(),
    complaintNumber: varchar('complaint_number', { length: 64 }).notNull(),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    salesBookingId: uuid('sales_booking_id'),
    serviceRepairOrderId: uuid('service_repair_order_id'),
    complaintCategoryId: uuid('complaint_category_id')
      .notNull()
      .references(() => complaintCategories.id),
    complaintSlaPolicyId: uuid('complaint_sla_policy_id').references(() => complaintSlaPolicies.id),
    sourceChannel: varchar('source_channel', { length: 48 }).notNull(),
    subject: varchar('subject', { length: 200 }).notNull(),
    description: text('description').notNull(),
    severity: varchar('severity', { length: 24 }).default('medium').notNull(),
    priority: varchar('priority', { length: 24 }).default('normal').notNull(),
    assignedDepartment: varchar('assigned_department', { length: 64 }),
    assignedOwnerId: uuid('assigned_owner_id'),
    dueAt: timestamp('due_at', { withTimezone: true }),
    firstResponseAt: timestamp('first_response_at', { withTimezone: true }),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaints_tenant_idx').on(table.tenantId),
    statusIdx: index('complaints_status_idx').on(table.status),
    customerIdx: index('complaints_customer_id_idx').on(table.customerId),
    vehicleIdx: index('complaints_vehicle_id_idx').on(table.vehicleId),
    categoryIdx: index('complaints_category_id_idx').on(table.complaintCategoryId),
    slaPolicyIdx: index('complaints_sla_policy_id_idx').on(table.complaintSlaPolicyId),
    ownerIdx: index('complaints_owner_id_idx').on(table.assignedOwnerId),
    tenantStatusIdx: index('complaints_tenant_status_idx').on(table.tenantId, table.status),
    complaintNumberUq: uniqueIndex('complaints_tenant_number_uq').on(
      table.tenantId,
      table.complaintNumber,
    ),
  }),
);

export const complaintEscalations = pgTable(
  'complaint_escalations',
  {
    ...auditColumns(),
    complaintId: uuid('complaint_id')
      .notNull()
      .references(() => complaints.id),
    escalationLevel: integer('escalation_level').notNull(),
    escalatedFromUserId: uuid('escalated_from_user_id'),
    escalatedToUserId: uuid('escalated_to_user_id'),
    escalatedToDepartment: varchar('escalated_to_department', { length: 64 }),
    escalatedAt: timestamp('escalated_at', { withTimezone: true }).defaultNow().notNull(),
    escalationReason: text('escalation_reason').notNull(),
    acknowledgedAt: timestamp('acknowledged_at', { withTimezone: true }),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaint_escalations_tenant_idx').on(table.tenantId),
    statusIdx: index('complaint_escalations_status_idx').on(table.status),
    complaintIdx: index('complaint_escalations_complaint_id_idx').on(table.complaintId),
    fromUserIdx: index('complaint_escalations_from_user_id_idx').on(table.escalatedFromUserId),
    toUserIdx: index('complaint_escalations_to_user_id_idx').on(table.escalatedToUserId),
    tenantStatusIdx: index('complaint_escalations_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const complaintResolutions = pgTable(
  'complaint_resolutions',
  {
    ...auditColumns(),
    complaintId: uuid('complaint_id')
      .notNull()
      .references(() => complaints.id),
    resolutionCode: varchar('resolution_code', { length: 64 }).notNull(),
    resolutionSummary: text('resolution_summary').notNull(),
    correctiveAction: text('corrective_action'),
    goodwillAmount: numeric('goodwill_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    resolvedBy: uuid('resolved_by'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }).notNull(),
    customerAccepted: boolean('customer_accepted').default(false).notNull(),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    reopenedAt: timestamp('reopened_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('proposed').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaint_resolutions_tenant_idx').on(table.tenantId),
    statusIdx: index('complaint_resolutions_status_idx').on(table.status),
    complaintIdx: index('complaint_resolutions_complaint_id_idx').on(table.complaintId),
    resolvedByIdx: index('complaint_resolutions_resolved_by_idx').on(table.resolvedBy),
    tenantStatusIdx: index('complaint_resolutions_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const complaintStatusHistory = pgTable(
  'complaint_status_history',
  {
    ...auditColumns(),
    complaintId: uuid('complaint_id')
      .notNull()
      .references(() => complaints.id),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 64 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaint_status_history_tenant_idx').on(table.tenantId),
    statusIdx: index('complaint_status_history_status_idx').on(table.status),
    complaintIdx: index('complaint_status_history_complaint_id_idx').on(table.complaintId),
    changedByIdx: index('complaint_status_history_changed_by_idx').on(table.changedBy),
    tenantStatusIdx: index('complaint_status_history_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const complaintAttachments = pgTable(
  'complaint_attachments',
  {
    ...auditColumns(),
    complaintId: uuid('complaint_id')
      .notNull()
      .references(() => complaints.id),
    attachmentType: varchar('attachment_type', { length: 64 }).notNull(),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    mimeType: varchar('mime_type', { length: 96 }),
    fileSizeBytes: integer('file_size_bytes'),
    uploadedByCustomer: boolean('uploaded_by_customer').default(false).notNull(),
    visibility: varchar('visibility', { length: 32 }).default('internal').notNull(),
    status: varchar('status', { length: 32 }).default('uploaded').notNull(),
  },
  (table) => ({
    tenantIdx: index('complaint_attachments_tenant_idx').on(table.tenantId),
    statusIdx: index('complaint_attachments_status_idx').on(table.status),
    complaintIdx: index('complaint_attachments_complaint_id_idx').on(table.complaintId),
    tenantStatusIdx: index('complaint_attachments_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);
