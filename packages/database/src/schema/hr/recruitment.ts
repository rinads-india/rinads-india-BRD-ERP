import { sql } from 'drizzle-orm';
import {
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

const money = (name: string) => numeric(name, { precision: 14, scale: 2 }).default('0').notNull();
const score = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const jobRequisitions = pgTable(
  'job_requisitions',
  {
    ...auditColumns(),
    requisitionNumber: varchar('requisition_number', { length: 64 }).notNull(),
    positionTitle: varchar('position_title', { length: 160 }).notNull(),
    departmentId: uuid('department_id'),
    hiringManagerId: uuid('hiring_manager_id').notNull(),
    orgPositionId: uuid('org_position_id'),
    headcount: integer('headcount').default(1).notNull(),
    employmentType: varchar('employment_type', { length: 48 }).default('full_time').notNull(),
    minExperienceYears: numeric('min_experience_years', { precision: 5, scale: 2 }).default('0').notNull(),
    maxBudgetCtc: money('max_budget_ctc'),
    targetJoiningDate: date('target_joining_date'),
    justification: text('justification').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_job_req_number_uq').on(table.tenantId, table.branchId, table.requisitionNumber),
    managerIdx: index('hr_job_req_manager_idx').on(table.tenantId, table.hiringManagerId, table.status),
    deptIdx: index('hr_job_req_dept_idx').on(table.tenantId, table.branchId, table.departmentId),
  }),
);

export const jobPostings = pgTable(
  'job_postings',
  {
    ...auditColumns(),
    jobRequisitionId: uuid('job_requisition_id').notNull().references(() => jobRequisitions.id),
    postingCode: varchar('posting_code', { length: 64 }).notNull(),
    postingTitle: varchar('posting_title', { length: 180 }).notNull(),
    postingChannel: varchar('posting_channel', { length: 80 }).notNull(),
    externalPostingId: varchar('external_posting_id', { length: 120 }),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    closesOn: date('closes_on'),
    applicationUrl: text('application_url'),
    applicantsCount: integer('applicants_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_job_postings_code_uq').on(table.tenantId, table.branchId, table.postingCode),
    reqIdx: index('hr_job_postings_req_idx').on(table.tenantId, table.branchId, table.jobRequisitionId),
    channelIdx: index('hr_job_postings_channel_idx').on(table.tenantId, table.postingChannel, table.status),
  }),
);

export const candidates = pgTable(
  'candidates',
  {
    ...auditColumns(),
    candidateNumber: varchar('candidate_number', { length: 64 }).notNull(),
    firstName: varchar('first_name', { length: 100 }).notNull(),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    email: varchar('email', { length: 180 }).notNull(),
    currentCity: varchar('current_city', { length: 80 }),
    totalExperienceYears: numeric('total_experience_years', { precision: 5, scale: 2 }).default('0').notNull(),
    currentEmployer: varchar('current_employer', { length: 160 }),
    currentCtcAmount: money('current_ctc_amount'),
    expectedCtcAmount: money('expected_ctc_amount'),
    resumeDocumentId: uuid('resume_document_id'),
    sourceChannel: varchar('source_channel', { length: 80 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_candidates_number_uq').on(table.tenantId, table.candidateNumber),
    emailIdx: index('hr_candidates_email_idx').on(table.tenantId, table.email),
    mobileIdx: index('hr_candidates_mobile_idx').on(table.tenantId, table.mobileNumber),
    sourceIdx: index('hr_candidates_source_idx').on(table.tenantId, table.sourceChannel, table.status),
  }),
);

export const candidateApplications = pgTable(
  'candidate_applications',
  {
    ...auditColumns(),
    candidateId: uuid('candidate_id').notNull().references(() => candidates.id),
    jobRequisitionId: uuid('job_requisition_id').notNull().references(() => jobRequisitions.id),
    jobPostingId: uuid('job_posting_id').references(() => jobPostings.id),
    applicationNumber: varchar('application_number', { length: 64 }).notNull(),
    appliedAt: timestamp('applied_at', { withTimezone: true }).defaultNow().notNull(),
    currentStage: varchar('current_stage', { length: 64 }).default('screening').notNull(),
    recruiterId: uuid('recruiter_id'),
    screeningScore: score('screening_score'),
    noticePeriodDays: integer('notice_period_days').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('in_process').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_candidate_applications_number_uq').on(table.tenantId, table.branchId, table.applicationNumber),
    candidateIdx: index('hr_candidate_applications_candidate_idx').on(table.tenantId, table.candidateId),
    reqIdx: index('hr_candidate_applications_req_idx').on(table.tenantId, table.branchId, table.jobRequisitionId),
    stageIdx: index('hr_candidate_applications_stage_idx').on(table.tenantId, table.currentStage, table.status),
  }),
);

export const interviewRounds = pgTable(
  'interview_rounds',
  {
    ...auditColumns(),
    candidateApplicationId: uuid('candidate_application_id').notNull().references(() => candidateApplications.id),
    roundNumber: integer('round_number').notNull(),
    roundType: varchar('round_type', { length: 64 }).notNull(),
    interviewerEmployeeId: uuid('interviewer_employee_id'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
    durationMinutes: integer('duration_minutes').default(60).notNull(),
    meetingMode: varchar('meeting_mode', { length: 48 }).notNull(),
    meetingLink: text('meeting_link'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    roundUq: uniqueIndex('hr_interview_rounds_round_uq').on(table.tenantId, table.branchId, table.candidateApplicationId, table.roundNumber),
    appIdx: index('hr_interview_rounds_app_idx').on(table.tenantId, table.branchId, table.candidateApplicationId),
    scheduleIdx: index('hr_interview_rounds_schedule_idx').on(table.tenantId, table.scheduledAt, table.status),
  }),
);

export const interviewFeedback = pgTable(
  'interview_feedback',
  {
    ...auditColumns(),
    interviewRoundId: uuid('interview_round_id').notNull().references(() => interviewRounds.id),
    interviewerEmployeeId: uuid('interviewer_employee_id').notNull(),
    technicalScore: score('technical_score'),
    communicationScore: score('communication_score'),
    cultureFitScore: score('culture_fit_score'),
    overallRecommendation: varchar('overall_recommendation', { length: 48 }).notNull(),
    strengths: text('strengths'),
    concerns: text('concerns'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('submitted').notNull(),
  },
  (table) => ({
    roundIdx: index('hr_interview_feedback_round_idx').on(table.tenantId, table.branchId, table.interviewRoundId),
    interviewerIdx: index('hr_interview_feedback_interviewer_idx').on(table.tenantId, table.interviewerEmployeeId),
    recommendationIdx: index('hr_interview_feedback_reco_idx').on(table.tenantId, table.overallRecommendation),
  }),
);

export const offerLetters = pgTable(
  'offer_letters',
  {
    ...auditColumns(),
    candidateApplicationId: uuid('candidate_application_id').notNull().references(() => candidateApplications.id),
    offerNumber: varchar('offer_number', { length: 64 }).notNull(),
    offeredPositionTitle: varchar('offered_position_title', { length: 160 }).notNull(),
    offeredCtcAmount: money('offered_ctc_amount'),
    joiningDate: date('joining_date').notNull(),
    reportingManagerId: uuid('reporting_manager_id'),
    workLocationBranchId: uuid('work_location_branch_id'),
    offerDocumentId: uuid('offer_document_id'),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_offer_letters_number_uq').on(table.tenantId, table.branchId, table.offerNumber),
    appIdx: index('hr_offer_letters_app_idx').on(table.tenantId, table.branchId, table.candidateApplicationId),
    statusIdx: index('hr_offer_letters_status_idx').on(table.tenantId, table.status, table.issuedAt),
  }),
);

export const onboardingChecklists = pgTable(
  'onboarding_checklists',
  {
    ...auditColumns(),
    offerLetterId: uuid('offer_letter_id').references(() => offerLetters.id),
    employeeId: uuid('employee_id'),
    checklistNumber: varchar('checklist_number', { length: 64 }).notNull(),
    joiningDate: date('joining_date').notNull(),
    ownerUserId: uuid('owner_user_id').notNull(),
    totalTasks: integer('total_tasks').default(0).notNull(),
    completedTasks: integer('completed_tasks').default(0).notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_onboarding_checklists_number_uq').on(table.tenantId, table.branchId, table.checklistNumber),
    offerIdx: index('hr_onboarding_checklists_offer_idx').on(table.tenantId, table.offerLetterId),
    employeeIdx: index('hr_onboarding_checklists_employee_idx').on(table.tenantId, table.employeeId),
  }),
);

export const onboardingTasks = pgTable(
  'onboarding_tasks',
  {
    ...auditColumns(),
    onboardingChecklistId: uuid('onboarding_checklist_id').notNull().references(() => onboardingChecklists.id),
    taskCode: varchar('task_code', { length: 64 }).notNull(),
    taskName: varchar('task_name', { length: 160 }).notNull(),
    taskOwnerRole: varchar('task_owner_role', { length: 80 }).notNull(),
    assignedTo: uuid('assigned_to'),
    dueAt: timestamp('due_at', { withTimezone: true }).notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    evidenceDocumentId: uuid('evidence_document_id'),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_onboarding_tasks_code_uq').on(table.tenantId, table.branchId, table.onboardingChecklistId, table.taskCode),
    checklistIdx: index('hr_onboarding_tasks_checklist_idx').on(table.tenantId, table.branchId, table.onboardingChecklistId),
    assigneeIdx: index('hr_onboarding_tasks_assignee_idx').on(table.tenantId, table.assignedTo, table.status),
  }),
);

export const recruitmentSources = pgTable(
  'recruitment_sources',
  {
    ...auditColumns(),
    sourceCode: varchar('source_code', { length: 64 }).notNull(),
    sourceName: varchar('source_name', { length: 160 }).notNull(),
    sourceType: varchar('source_type', { length: 64 }).notNull(),
    vendorName: varchar('vendor_name', { length: 160 }),
    costPerHire: money('cost_per_hire'),
    ownerUserId: uuid('owner_user_id'),
    hiresThisYear: integer('hires_this_year').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_recruitment_sources_code_uq').on(table.tenantId, table.branchId, table.sourceCode),
    typeIdx: index('hr_recruitment_sources_type_idx').on(table.tenantId, table.sourceType, table.status),
  }),
);

export const backgroundVerifications = pgTable(
  'background_verifications',
  {
    ...auditColumns(),
    candidateId: uuid('candidate_id').notNull().references(() => candidates.id),
    verificationNumber: varchar('verification_number', { length: 64 }).notNull(),
    providerName: varchar('provider_name', { length: 160 }).notNull(),
    verificationType: varchar('verification_type', { length: 80 }).notNull(),
    initiatedAt: timestamp('initiated_at', { withTimezone: true }).defaultNow().notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    result: varchar('result', { length: 48 }),
    riskLevel: varchar('risk_level', { length: 32 }).default('normal').notNull(),
    reportDocumentId: uuid('report_document_id'),
    rawPayload: jsonRecord('raw_payload'),
    status: varchar('status', { length: 32 }).default('initiated').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_background_verifications_number_uq').on(table.tenantId, table.branchId, table.verificationNumber),
    candidateIdx: index('hr_background_verifications_candidate_idx').on(table.tenantId, table.candidateId),
    typeIdx: index('hr_background_verifications_type_idx').on(table.tenantId, table.verificationType, table.status),
  }),
);
