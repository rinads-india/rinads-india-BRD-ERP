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

const days = (name: string) => numeric(name, { precision: 8, scale: 2 }).default('0').notNull();
const money = (name: string) => numeric(name, { precision: 14, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const leaveTypes = pgTable(
  'leave_types',
  {
    ...auditColumns(),
    leaveTypeCode: varchar('leave_type_code', { length: 64 }).notNull(),
    leaveTypeName: varchar('leave_type_name', { length: 160 }).notNull(),
    leaveCategory: varchar('leave_category', { length: 64 }).notNull(),
    paidType: varchar('paid_type', { length: 32 }).default('paid').notNull(),
    maxConsecutiveDays: days('max_consecutive_days'),
    allowHalfDay: boolean('allow_half_day').default(true).notNull(),
    allowCarryForward: boolean('allow_carry_forward').default(false).notNull(),
    allowEncashment: boolean('allow_encashment').default(false).notNull(),
    requiresDocument: boolean('requires_document').default(false).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_leave_types_code_uq').on(table.tenantId, table.branchId, table.leaveTypeCode),
    categoryIdx: index('hr_leave_types_category_idx').on(table.tenantId, table.leaveCategory, table.status),
  }),
);

export const leavePolicies = pgTable(
  'leave_policies',
  {
    ...auditColumns(),
    leaveTypeId: uuid('leave_type_id').notNull().references(() => leaveTypes.id),
    policyCode: varchar('policy_code', { length: 64 }).notNull(),
    policyName: varchar('policy_name', { length: 160 }).notNull(),
    employmentCategory: varchar('employment_category', { length: 48 }).notNull(),
    annualEntitlementDays: days('annual_entitlement_days'),
    accrualFrequency: varchar('accrual_frequency', { length: 32 }).default('monthly').notNull(),
    accrualDays: days('accrual_days'),
    carryForwardLimitDays: days('carry_forward_limit_days'),
    encashmentLimitDays: days('encashment_limit_days'),
    minServiceDays: integer('min_service_days').default(0).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_leave_policies_code_uq').on(table.tenantId, table.branchId, table.policyCode),
    typeIdx: index('hr_leave_policies_type_idx').on(table.tenantId, table.leaveTypeId, table.status),
    effectiveIdx: index('hr_leave_policies_effective_idx').on(table.tenantId, table.effectiveFrom, table.effectiveTo),
  }),
);

export const leaveBalances = pgTable(
  'leave_balances',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    leaveTypeId: uuid('leave_type_id').notNull().references(() => leaveTypes.id),
    balanceYear: varchar('balance_year', { length: 16 }).notNull(),
    openingBalanceDays: days('opening_balance_days'),
    accruedDays: days('accrued_days'),
    usedDays: days('used_days'),
    encashedDays: days('encashed_days'),
    lapsedDays: days('lapsed_days'),
    closingBalanceDays: days('closing_balance_days'),
    lastAccruedOn: date('last_accrued_on'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    balanceUq: uniqueIndex('hr_leave_balances_year_uq').on(table.tenantId, table.branchId, table.employeeId, table.leaveTypeId, table.balanceYear),
    employeeIdx: index('hr_leave_balances_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    typeIdx: index('hr_leave_balances_type_idx').on(table.tenantId, table.leaveTypeId),
  }),
);

export const leaveRequests = pgTable(
  'leave_requests',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    leaveTypeId: uuid('leave_type_id').notNull().references(() => leaveTypes.id),
    requestNumber: varchar('request_number', { length: 64 }).notNull(),
    fromDate: date('from_date').notNull(),
    toDate: date('to_date').notNull(),
    requestedDays: days('requested_days'),
    halfDaySession: varchar('half_day_session', { length: 32 }),
    reason: text('reason').notNull(),
    contactDuringLeave: varchar('contact_during_leave', { length: 120 }),
    documentId: uuid('document_id'),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    workflowInstanceId: uuid('workflow_instance_id'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_leave_requests_number_uq').on(table.tenantId, table.branchId, table.requestNumber),
    employeeIdx: index('hr_leave_requests_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    periodIdx: index('hr_leave_requests_period_idx').on(table.tenantId, table.fromDate, table.toDate),
    statusIdx: index('hr_leave_requests_status_idx').on(table.tenantId, table.status, table.requestedAt),
  }),
);

export const leaveApprovals = pgTable(
  'leave_approvals',
  {
    ...auditColumns(),
    leaveRequestId: uuid('leave_request_id').notNull().references(() => leaveRequests.id),
    approvalLevel: integer('approval_level').default(1).notNull(),
    approverEmployeeId: uuid('approver_employee_id'),
    approverRole: varchar('approver_role', { length: 80 }).notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    requestIdx: index('hr_leave_approvals_request_idx').on(table.tenantId, table.branchId, table.leaveRequestId),
    approverIdx: index('hr_leave_approvals_approver_idx').on(table.tenantId, table.approverEmployeeId, table.status),
  }),
);

export const leaveEncashments = pgTable(
  'leave_encashments',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    leaveTypeId: uuid('leave_type_id').notNull().references(() => leaveTypes.id),
    encashmentNumber: varchar('encashment_number', { length: 64 }).notNull(),
    balanceYear: varchar('balance_year', { length: 16 }).notNull(),
    daysEncashed: days('days_encashed'),
    ratePerDay: money('rate_per_day'),
    grossAmount: money('gross_amount'),
    taxAmount: money('tax_amount'),
    netAmount: money('net_amount'),
    payrollRunId: uuid('payroll_run_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_leave_encashments_number_uq').on(table.tenantId, table.branchId, table.encashmentNumber),
    employeeIdx: index('hr_leave_encashments_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    payrollIdx: index('hr_leave_encashments_payroll_idx').on(table.tenantId, table.payrollRunId),
  }),
);

export const holidays = pgTable(
  'holidays',
  {
    ...auditColumns(),
    holidayCode: varchar('holiday_code', { length: 64 }).notNull(),
    holidayName: varchar('holiday_name', { length: 160 }).notNull(),
    holidayDate: date('holiday_date').notNull(),
    holidayType: varchar('holiday_type', { length: 64 }).notNull(),
    stateCode: varchar('state_code', { length: 8 }).default('KL').notNull(),
    isOptional: boolean('is_optional').default(false).notNull(),
    description: text('description'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_holidays_code_uq').on(table.tenantId, table.branchId, table.holidayCode),
    dateIdx: index('hr_holidays_date_idx').on(table.tenantId, table.holidayDate, table.stateCode),
    typeIdx: index('hr_holidays_type_idx').on(table.tenantId, table.holidayType, table.status),
  }),
);

export const holidayCalendars = pgTable(
  'holiday_calendars',
  {
    ...auditColumns(),
    calendarCode: varchar('calendar_code', { length: 64 }).notNull(),
    calendarName: varchar('calendar_name', { length: 160 }).notNull(),
    calendarYear: varchar('calendar_year', { length: 16 }).notNull(),
    stateCode: varchar('state_code', { length: 8 }).default('KL').notNull(),
    branchScope: varchar('branch_scope', { length: 80 }).default('all').notNull(),
    totalHolidays: integer('total_holidays').default(0).notNull(),
    optionalHolidayLimit: integer('optional_holiday_limit').default(0).notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_holiday_calendars_code_uq').on(table.tenantId, table.branchId, table.calendarCode),
    yearIdx: index('hr_holiday_calendars_year_idx').on(table.tenantId, table.calendarYear, table.stateCode),
  }),
);

export const compOffCredits = pgTable(
  'comp_off_credits',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    creditNumber: varchar('credit_number', { length: 64 }).notNull(),
    workedOn: date('worked_on').notNull(),
    creditedDays: days('credited_days'),
    expiresOn: date('expires_on').notNull(),
    sourceAttendanceDailyId: uuid('source_attendance_daily_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    usedDays: days('used_days'),
    status: varchar('status', { length: 32 }).default('available').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_comp_off_credits_number_uq').on(table.tenantId, table.branchId, table.creditNumber),
    employeeIdx: index('hr_comp_off_credits_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    expiryIdx: index('hr_comp_off_credits_expiry_idx').on(table.tenantId, table.expiresOn, table.status),
  }),
);

export const leaveAuditEvents = pgTable(
  'leave_audit_events',
  {
    ...auditColumns(),
    leaveRequestId: uuid('leave_request_id').references(() => leaveRequests.id),
    employeeId: uuid('employee_id').notNull(),
    eventType: varchar('event_type', { length: 80 }).notNull(),
    eventAt: timestamp('event_at', { withTimezone: true }).defaultNow().notNull(),
    actorId: uuid('actor_id'),
    beforeState: jsonRecord('before_state'),
    afterState: jsonRecord('after_state'),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    requestIdx: index('hr_leave_audit_request_idx').on(table.tenantId, table.branchId, table.leaveRequestId),
    employeeIdx: index('hr_leave_audit_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    eventIdx: index('hr_leave_audit_event_idx').on(table.tenantId, table.eventType, table.eventAt),
  }),
);
