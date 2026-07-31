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

export const labourOperations = pgTable(
  'labour_operations',
  {
    ...auditColumns(),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    operationName: varchar('operation_name', { length: 180 }).notNull(),
    operationCategory: varchar('operation_category', { length: 80 }).notNull(),
    serviceType: varchar('service_type', { length: 48 }).notNull(),
    modelFamily: varchar('model_family', { length: 80 }),
    standardHours: numeric('standard_hours', { precision: 8, scale: 2 }).notNull(),
    skillLevelRequired: varchar('skill_level_required', { length: 40 })
      .default('general')
      .notNull(),
    warrantyAllowed: boolean('warranty_allowed').default(true).notNull(),
    amcAllowed: boolean('amc_allowed').default(true).notNull(),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }).default('998729').notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_lab_ops_code_uq').on(
      table.tenantId,
      table.branchId,
      table.operationCode,
    ),
    categoryIdx: index('wrk_lab_ops_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.operationCategory,
    ),
    serviceIdx: index('wrk_lab_ops_service_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceType,
    ),
    statusIdx: index('wrk_lab_ops_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_lab_ops_deleted_idx').on(table.deletedAt),
  }),
);

export const labourRateCards = pgTable(
  'labour_rate_cards',
  {
    ...auditColumns(),
    rateCardCode: varchar('rate_card_code', { length: 80 }).notNull(),
    rateCardName: varchar('rate_card_name', { length: 180 }).notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    customerSegment: varchar('customer_segment', { length: 64 }).default('retail').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    isDefault: boolean('is_default').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_lab_rate_code_uq').on(
      table.tenantId,
      table.branchId,
      table.rateCardCode,
    ),
    effectiveIdx: index('wrk_lab_rate_eff_idx').on(
      table.tenantId,
      table.branchId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
    defaultIdx: index('wrk_lab_rate_default_idx').on(
      table.tenantId,
      table.branchId,
      table.isDefault,
    ),
    statusIdx: index('wrk_lab_rate_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_lab_rate_deleted_idx').on(table.deletedAt),
  }),
);

export const labourRateCardItems = pgTable(
  'labour_rate_card_items',
  {
    ...auditColumns(),
    labourRateCardId: uuid('labour_rate_card_id')
      .notNull()
      .references(() => labourRateCards.id),
    labourOperationId: uuid('labour_operation_id')
      .notNull()
      .references(() => labourOperations.id),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    fixedPrice: numeric('fixed_price', { precision: 14, scale: 2 }),
    hourlyRate: numeric('hourly_rate', { precision: 14, scale: 2 }),
    minimumBillableHours: numeric('minimum_billable_hours', { precision: 8, scale: 2 })
      .default('0')
      .notNull(),
    discountAllowed: boolean('discount_allowed').default(true).notNull(),
    warrantyRate: numeric('warranty_rate', { precision: 14, scale: 2 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    itemUq: uniqueIndex('wrk_lab_rate_item_uq').on(
      table.tenantId,
      table.branchId,
      table.labourRateCardId,
      table.labourOperationId,
    ),
    rateCardIdx: index('wrk_lab_rate_item_card_idx').on(
      table.tenantId,
      table.branchId,
      table.labourRateCardId,
    ),
    operationIdx: index('wrk_lab_rate_item_op_idx').on(
      table.tenantId,
      table.branchId,
      table.labourOperationId,
    ),
    statusIdx: index('wrk_lab_rate_item_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_lab_rate_item_deleted_idx').on(table.deletedAt),
  }),
);

export const technicianSkills = pgTable(
  'technician_skills',
  {
    ...auditColumns(),
    skillCode: varchar('skill_code', { length: 80 }).notNull(),
    skillName: varchar('skill_name', { length: 160 }).notNull(),
    skillCategory: varchar('skill_category', { length: 80 }).notNull(),
    oemCertificationCode: varchar('oem_certification_code', { length: 80 }),
    minimumGrade: varchar('minimum_grade', { length: 32 }).default('L1').notNull(),
    description: text('description'),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_tech_skill_code_uq').on(
      table.tenantId,
      table.branchId,
      table.skillCode,
    ),
    categoryIdx: index('wrk_tech_skill_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.skillCategory,
    ),
    statusIdx: index('wrk_tech_skill_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_tech_skill_deleted_idx').on(table.deletedAt),
  }),
);

export const technicianProfiles = pgTable(
  'technician_profiles',
  {
    ...auditColumns(),
    userId: uuid('user_id').notNull(),
    employeeCode: varchar('employee_code', { length: 64 }).notNull(),
    displayName: varchar('display_name', { length: 160 }).notNull(),
    technicianGrade: varchar('technician_grade', { length: 32 }).default('L1').notNull(),
    oemTechnicianCode: varchar('oem_technician_code', { length: 80 }),
    primarySkillCategory: varchar('primary_skill_category', { length: 80 }),
    mobileNumber: varchar('mobile_number', { length: 24 }),
    joinedAt: date('joined_at'),
    productivityTargetHours: numeric('productivity_target_hours', { precision: 8, scale: 2 })
      .default('7.00')
      .notNull(),
    efficiencyTargetPercent: numeric('efficiency_target_percent', { precision: 5, scale: 2 })
      .default('85')
      .notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    userUq: uniqueIndex('wrk_tech_profile_user_uq').on(
      table.tenantId,
      table.branchId,
      table.userId,
    ),
    employeeUq: uniqueIndex('wrk_tech_profile_emp_uq').on(
      table.tenantId,
      table.branchId,
      table.employeeCode,
    ),
    gradeIdx: index('wrk_tech_profile_grade_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianGrade,
    ),
    statusIdx: index('wrk_tech_profile_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_tech_profile_deleted_idx').on(table.deletedAt),
  }),
);

export const technicianShifts = pgTable(
  'technician_shifts',
  {
    ...auditColumns(),
    technicianProfileId: uuid('technician_profile_id')
      .notNull()
      .references(() => technicianProfiles.id),
    shiftDate: date('shift_date').notNull(),
    shiftCode: varchar('shift_code', { length: 48 }).notNull(),
    startsAt: varchar('starts_at', { length: 8 }).notNull(),
    endsAt: varchar('ends_at', { length: 8 }).notNull(),
    plannedProductiveMinutes: integer('planned_productive_minutes').default(420).notNull(),
    supervisorUserId: uuid('supervisor_user_id'),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    shiftUq: uniqueIndex('wrk_tech_shift_uq').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
      table.shiftDate,
      table.shiftCode,
    ),
    techIdx: index('wrk_tech_shift_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
    ),
    dateIdx: index('wrk_tech_shift_date_idx').on(table.tenantId, table.branchId, table.shiftDate),
    statusIdx: index('wrk_tech_shift_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_tech_shift_deleted_idx').on(table.deletedAt),
  }),
);

export const bayDefinitions = pgTable(
  'bay_definitions',
  {
    ...auditColumns(),
    bayCode: varchar('bay_code', { length: 48 }).notNull(),
    bayName: varchar('bay_name', { length: 120 }).notNull(),
    bayType: varchar('bay_type', { length: 48 }).notNull(),
    serviceLine: varchar('service_line', { length: 48 }).default('general').notNull(),
    floorLocation: varchar('floor_location', { length: 80 }),
    liftAvailable: boolean('lift_available').default(true).notNull(),
    evReady: boolean('ev_ready').default(false).notNull(),
    expressEligible: boolean('express_eligible').default(false).notNull(),
    hourlyCapacity: numeric('hourly_capacity', { precision: 6, scale: 2 }).default('1').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('available').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_bay_code_uq').on(table.tenantId, table.branchId, table.bayCode),
    typeIdx: index('wrk_bay_type_idx').on(table.tenantId, table.branchId, table.bayType),
    serviceLineIdx: index('wrk_bay_service_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceLine,
    ),
    statusIdx: index('wrk_bay_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_bay_deleted_idx').on(table.deletedAt),
  }),
);

export const bayAssignments = pgTable(
  'bay_assignments',
  {
    ...auditColumns(),
    bayDefinitionId: uuid('bay_definition_id')
      .notNull()
      .references(() => bayDefinitions.id),
    technicianProfileId: uuid('technician_profile_id').references(() => technicianProfiles.id),
    assignedDate: date('assigned_date').notNull(),
    startsAt: varchar('starts_at', { length: 8 }).notNull(),
    endsAt: varchar('ends_at', { length: 8 }).notNull(),
    assignmentType: varchar('assignment_type', { length: 48 }).default('shift').notNull(),
    assignedBy: uuid('assigned_by'),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('assigned').notNull(),
  },
  (table) => ({
    bayDateIdx: index('wrk_bay_assign_bay_date_idx').on(
      table.tenantId,
      table.branchId,
      table.bayDefinitionId,
      table.assignedDate,
    ),
    techIdx: index('wrk_bay_assign_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
    ),
    statusIdx: index('wrk_bay_assign_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_bay_assign_deleted_idx').on(table.deletedAt),
  }),
);

export const technicianSkillMatrix = pgTable(
  'technician_skill_matrix',
  {
    ...auditColumns(),
    technicianProfileId: uuid('technician_profile_id')
      .notNull()
      .references(() => technicianProfiles.id),
    technicianSkillId: uuid('technician_skill_id')
      .notNull()
      .references(() => technicianSkills.id),
    proficiencyLevel: varchar('proficiency_level', { length: 32 }).default('trained').notNull(),
    certifiedAt: date('certified_at'),
    certificationExpiresAt: date('certification_expires_at'),
    assessedBy: uuid('assessed_by'),
    assessmentScore: numeric('assessment_score', { precision: 5, scale: 2 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    skillUq: uniqueIndex('wrk_tech_skill_matrix_uq').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
      table.technicianSkillId,
    ),
    techIdx: index('wrk_tech_skill_matrix_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
    ),
    skillIdx: index('wrk_tech_skill_matrix_skill_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianSkillId,
    ),
    statusIdx: index('wrk_tech_skill_matrix_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_tech_skill_matrix_deleted_idx').on(table.deletedAt),
  }),
);

export const technicianAttendance = pgTable(
  'technician_attendance',
  {
    ...auditColumns(),
    technicianProfileId: uuid('technician_profile_id')
      .notNull()
      .references(() => technicianProfiles.id),
    attendanceDate: date('attendance_date').notNull(),
    clockInAt: timestamp('clock_in_at', { withTimezone: true }),
    clockOutAt: timestamp('clock_out_at', { withTimezone: true }),
    productiveMinutes: integer('productive_minutes').default(0).notNull(),
    nonProductiveMinutes: integer('non_productive_minutes').default(0).notNull(),
    leaveType: varchar('leave_type', { length: 40 }),
    exceptionReason: text('exception_reason'),
    status: varchar('status', { length: 32 }).default('present').notNull(),
  },
  (table) => ({
    attendanceUq: uniqueIndex('wrk_tech_att_uq').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
      table.attendanceDate,
    ),
    techIdx: index('wrk_tech_att_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.technicianProfileId,
    ),
    dateIdx: index('wrk_tech_att_date_idx').on(
      table.tenantId,
      table.branchId,
      table.attendanceDate,
    ),
    statusIdx: index('wrk_tech_att_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_tech_att_deleted_idx').on(table.deletedAt),
  }),
);

export const bayMaintenanceBlocks = pgTable(
  'bay_maintenance_blocks',
  {
    ...auditColumns(),
    bayDefinitionId: uuid('bay_definition_id')
      .notNull()
      .references(() => bayDefinitions.id),
    blockReasonCode: varchar('block_reason_code', { length: 80 }).notNull(),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
    scheduledBy: uuid('scheduled_by'),
    releaseChecklist: jsonb('release_checklist').$type<JsonRecord>().default({}).notNull(),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('blocked').notNull(),
  },
  (table) => ({
    bayIdx: index('wrk_bay_block_bay_idx').on(
      table.tenantId,
      table.branchId,
      table.bayDefinitionId,
    ),
    windowIdx: index('wrk_bay_block_window_idx').on(
      table.tenantId,
      table.branchId,
      table.startsAt,
      table.endsAt,
    ),
    statusIdx: index('wrk_bay_block_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_bay_block_deleted_idx').on(table.deletedAt),
  }),
);
