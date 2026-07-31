import { sql } from 'drizzle-orm';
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

import { auditColumns, type JsonRecord } from '../_base.js';

const score = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const money = (name: string) => numeric(name, { precision: 14, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const performanceCycles = pgTable(
  'performance_cycles',
  {
    ...auditColumns(),
    cycleCode: varchar('cycle_code', { length: 64 }).notNull(),
    cycleName: varchar('cycle_name', { length: 160 }).notNull(),
    cycleType: varchar('cycle_type', { length: 48 }).notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    startsOn: date('starts_on').notNull(),
    endsOn: date('ends_on').notNull(),
    goalSubmissionDueOn: date('goal_submission_due_on'),
    selfReviewDueOn: date('self_review_due_on'),
    managerReviewDueOn: date('manager_review_due_on'),
    calibrationDueOn: date('calibration_due_on'),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_perf_cycles_code_uq').on(table.tenantId, table.branchId, table.cycleCode),
    yearIdx: index('hr_perf_cycles_year_idx').on(table.tenantId, table.fiscalYear, table.status),
    periodIdx: index('hr_perf_cycles_period_idx').on(table.tenantId, table.startsOn, table.endsOn),
  }),
);

export const goals = pgTable(
  'goals',
  {
    ...auditColumns(),
    performanceCycleId: uuid('performance_cycle_id').notNull().references(() => performanceCycles.id),
    employeeId: uuid('employee_id').notNull(),
    goalCode: varchar('goal_code', { length: 64 }).notNull(),
    goalTitle: varchar('goal_title', { length: 180 }).notNull(),
    goalCategory: varchar('goal_category', { length: 64 }).notNull(),
    measurementType: varchar('measurement_type', { length: 64 }).notNull(),
    targetValue: score('target_value'),
    weightPercent: score('weight_percent'),
    dueOn: date('due_on'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_goals_code_uq').on(table.tenantId, table.branchId, table.goalCode),
    employeeIdx: index('hr_goals_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    cycleIdx: index('hr_goals_cycle_idx').on(table.tenantId, table.performanceCycleId, table.status),
  }),
);

export const goalProgress = pgTable(
  'goal_progress',
  {
    ...auditColumns(),
    goalId: uuid('goal_id').notNull().references(() => goals.id),
    progressDate: date('progress_date').notNull(),
    progressValue: score('progress_value'),
    progressPercent: score('progress_percent'),
    confidenceLevel: varchar('confidence_level', { length: 32 }).default('on_track').notNull(),
    updateSummary: text('update_summary'),
    updatedBy: uuid('updated_by').notNull(),
    status: varchar('status', { length: 32 }).default('submitted').notNull(),
  },
  (table) => ({
    progressUq: uniqueIndex('hr_goal_progress_date_uq').on(table.tenantId, table.branchId, table.goalId, table.progressDate),
    goalIdx: index('hr_goal_progress_goal_idx').on(table.tenantId, table.branchId, table.goalId),
    dateIdx: index('hr_goal_progress_date_idx').on(table.tenantId, table.progressDate),
  }),
);

export const appraisals = pgTable(
  'appraisals',
  {
    ...auditColumns(),
    performanceCycleId: uuid('performance_cycle_id').notNull().references(() => performanceCycles.id),
    employeeId: uuid('employee_id').notNull(),
    appraisalNumber: varchar('appraisal_number', { length: 64 }).notNull(),
    selfRating: score('self_rating'),
    managerRating: score('manager_rating'),
    finalRating: score('final_rating'),
    selfComments: text('self_comments'),
    managerComments: text('manager_comments'),
    reviewerEmployeeId: uuid('reviewer_employee_id'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    finalizedAt: timestamp('finalized_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_appraisals_number_uq').on(table.tenantId, table.branchId, table.appraisalNumber),
    employeeIdx: index('hr_appraisals_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    cycleIdx: index('hr_appraisals_cycle_idx').on(table.tenantId, table.performanceCycleId, table.status),
  }),
);

export const appraisalRatings = pgTable(
  'appraisal_ratings',
  {
    ...auditColumns(),
    appraisalId: uuid('appraisal_id').notNull().references(() => appraisals.id),
    ratingArea: varchar('rating_area', { length: 80 }).notNull(),
    ratingValue: score('rating_value'),
    ratingWeightPercent: score('rating_weight_percent'),
    comments: text('comments'),
    ratedBy: uuid('rated_by').notNull(),
    ratedAt: timestamp('rated_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('submitted').notNull(),
  },
  (table) => ({
    appraisalIdx: index('hr_appraisal_ratings_appraisal_idx').on(table.tenantId, table.branchId, table.appraisalId),
    areaIdx: index('hr_appraisal_ratings_area_idx').on(table.tenantId, table.ratingArea),
  }),
);

export const trainingPrograms = pgTable(
  'training_programs',
  {
    ...auditColumns(),
    programCode: varchar('program_code', { length: 64 }).notNull(),
    programName: varchar('program_name', { length: 180 }).notNull(),
    programType: varchar('program_type', { length: 64 }).notNull(),
    providerName: varchar('provider_name', { length: 160 }),
    oemCertificationCode: varchar('oem_certification_code', { length: 80 }),
    targetRole: varchar('target_role', { length: 120 }),
    durationHours: score('duration_hours'),
    validityMonths: integer('validity_months').default(0).notNull(),
    costPerParticipant: money('cost_per_participant'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_training_programs_code_uq').on(table.tenantId, table.branchId, table.programCode),
    typeIdx: index('hr_training_programs_type_idx').on(table.tenantId, table.programType, table.status),
    certIdx: index('hr_training_programs_cert_idx').on(table.tenantId, table.oemCertificationCode),
  }),
);

export const trainingSessions = pgTable(
  'training_sessions',
  {
    ...auditColumns(),
    trainingProgramId: uuid('training_program_id').notNull().references(() => trainingPrograms.id),
    sessionCode: varchar('session_code', { length: 64 }).notNull(),
    sessionName: varchar('session_name', { length: 180 }).notNull(),
    trainerName: varchar('trainer_name', { length: 160 }).notNull(),
    sessionMode: varchar('session_mode', { length: 48 }).notNull(),
    venueName: varchar('venue_name', { length: 160 }),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
    capacity: integer('capacity').default(0).notNull(),
    enrolledCount: integer('enrolled_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_training_sessions_code_uq').on(table.tenantId, table.branchId, table.sessionCode),
    programIdx: index('hr_training_sessions_program_idx').on(table.tenantId, table.trainingProgramId),
    timeIdx: index('hr_training_sessions_time_idx').on(table.tenantId, table.startsAt, table.endsAt),
  }),
);

export const trainingEnrollments = pgTable(
  'training_enrollments',
  {
    ...auditColumns(),
    trainingSessionId: uuid('training_session_id').notNull().references(() => trainingSessions.id),
    employeeId: uuid('employee_id').notNull(),
    enrollmentNumber: varchar('enrollment_number', { length: 64 }).notNull(),
    nominatedBy: uuid('nominated_by'),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).defaultNow().notNull(),
    attendanceStatus: varchar('attendance_status', { length: 48 }).default('registered').notNull(),
    completionDueOn: date('completion_due_on'),
    status: varchar('status', { length: 32 }).default('enrolled').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_training_enrollments_number_uq').on(table.tenantId, table.branchId, table.enrollmentNumber),
    sessionEmployeeUq: uniqueIndex('hr_training_enrollments_employee_uq').on(table.tenantId, table.branchId, table.trainingSessionId, table.employeeId),
    employeeIdx: index('hr_training_enrollments_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
  }),
);

export const trainingCompletions = pgTable(
  'training_completions',
  {
    ...auditColumns(),
    trainingEnrollmentId: uuid('training_enrollment_id').notNull().references(() => trainingEnrollments.id),
    employeeId: uuid('employee_id').notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }).notNull(),
    scorePercent: score('score_percent'),
    result: varchar('result', { length: 48 }).notNull(),
    certificateNumber: varchar('certificate_number', { length: 120 }),
    certificateDocumentId: uuid('certificate_document_id'),
    validUntil: date('valid_until'),
    status: varchar('status', { length: 32 }).default('completed').notNull(),
  },
  (table) => ({
    enrollmentUq: uniqueIndex('hr_training_completions_enrollment_uq').on(table.tenantId, table.branchId, table.trainingEnrollmentId),
    employeeIdx: index('hr_training_completions_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    validityIdx: index('hr_training_completions_validity_idx').on(table.tenantId, table.validUntil),
  }),
);

export const skillMatrices = pgTable(
  'skill_matrices',
  {
    ...auditColumns(),
    matrixCode: varchar('matrix_code', { length: 64 }).notNull(),
    matrixName: varchar('matrix_name', { length: 160 }).notNull(),
    departmentId: uuid('department_id'),
    roleCode: varchar('role_code', { length: 80 }).notNull(),
    skillFramework: varchar('skill_framework', { length: 80 }).default('BRD').notNull(),
    minRequiredLevel: integer('min_required_level').default(1).notNull(),
    reviewFrequencyMonths: integer('review_frequency_months').default(6).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_skill_matrices_code_uq').on(table.tenantId, table.branchId, table.matrixCode),
    roleIdx: index('hr_skill_matrices_role_idx').on(table.tenantId, table.roleCode, table.status),
    deptIdx: index('hr_skill_matrices_dept_idx').on(table.tenantId, table.branchId, table.departmentId),
  }),
);

export const employeeSkills = pgTable(
  'employee_skills',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    skillMatrixId: uuid('skill_matrix_id').references(() => skillMatrices.id),
    skillCode: varchar('skill_code', { length: 80 }).notNull(),
    skillName: varchar('skill_name', { length: 160 }).notNull(),
    currentLevel: integer('current_level').default(1).notNull(),
    targetLevel: integer('target_level').default(1).notNull(),
    assessedBy: uuid('assessed_by'),
    assessedAt: timestamp('assessed_at', { withTimezone: true }),
    nextReviewOn: date('next_review_on'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    employeeSkillUq: uniqueIndex('hr_employee_skills_uq').on(table.tenantId, table.branchId, table.employeeId, table.skillCode),
    employeeIdx: index('hr_employee_skills_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    skillIdx: index('hr_employee_skills_skill_idx').on(table.tenantId, table.skillCode, table.status),
  }),
);

export const competencyLibraries = pgTable(
  'competency_libraries',
  {
    ...auditColumns(),
    competencyCode: varchar('competency_code', { length: 64 }).notNull(),
    competencyName: varchar('competency_name', { length: 160 }).notNull(),
    competencyGroup: varchar('competency_group', { length: 80 }).notNull(),
    description: text('description'),
    proficiencyScale: jsonRecord('proficiency_scale'),
    isOemMandatory: boolean('is_oem_mandatory').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_competency_libraries_code_uq').on(table.tenantId, table.branchId, table.competencyCode),
    groupIdx: index('hr_competency_libraries_group_idx').on(table.tenantId, table.competencyGroup, table.status),
  }),
);

export const competencyAssessments = pgTable(
  'competency_assessments',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    competencyLibraryId: uuid('competency_library_id').notNull().references(() => competencyLibraries.id),
    assessmentNumber: varchar('assessment_number', { length: 64 }).notNull(),
    assessmentType: varchar('assessment_type', { length: 64 }).notNull(),
    assessedLevel: integer('assessed_level').default(1).notNull(),
    assessorEmployeeId: uuid('assessor_employee_id').notNull(),
    assessedAt: timestamp('assessed_at', { withTimezone: true }).defaultNow().notNull(),
    evidenceNotes: text('evidence_notes'),
    status: varchar('status', { length: 32 }).default('completed').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_competency_assessments_number_uq').on(table.tenantId, table.branchId, table.assessmentNumber),
    employeeIdx: index('hr_competency_assessments_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    competencyIdx: index('hr_competency_assessments_competency_idx').on(table.tenantId, table.competencyLibraryId),
  }),
);

export const careerPlans = pgTable(
  'career_plans',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    planNumber: varchar('plan_number', { length: 64 }).notNull(),
    targetRoleCode: varchar('target_role_code', { length: 80 }).notNull(),
    mentorEmployeeId: uuid('mentor_employee_id'),
    startsOn: date('starts_on').notNull(),
    targetCompletionOn: date('target_completion_on'),
    developmentActions: jsonRecord('development_actions'),
    progressPercent: score('progress_percent'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_career_plans_number_uq').on(table.tenantId, table.branchId, table.planNumber),
    employeeIdx: index('hr_career_plans_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    roleIdx: index('hr_career_plans_role_idx').on(table.tenantId, table.targetRoleCode, table.status),
  }),
);

export const successionPlans = pgTable(
  'succession_plans',
  {
    ...auditColumns(),
    orgPositionId: uuid('org_position_id').notNull(),
    planCode: varchar('plan_code', { length: 64 }).notNull(),
    incumbentEmployeeId: uuid('incumbent_employee_id'),
    successorEmployeeId: uuid('successor_employee_id').notNull(),
    readinessLevel: varchar('readiness_level', { length: 48 }).notNull(),
    readinessDate: date('readiness_date'),
    riskNotes: text('risk_notes'),
    reviewedBy: uuid('reviewed_by'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_succession_plans_code_uq').on(table.tenantId, table.branchId, table.planCode),
    positionIdx: index('hr_succession_plans_position_idx').on(table.tenantId, table.orgPositionId, table.status),
    successorIdx: index('hr_succession_plans_successor_idx').on(table.tenantId, table.successorEmployeeId),
  }),
);
