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

const hours = (name: string) => numeric(name, { precision: 8, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const attendanceDevices = pgTable(
  'attendance_devices',
  {
    ...auditColumns(),
    deviceCode: varchar('device_code', { length: 64 }).notNull(),
    deviceName: varchar('device_name', { length: 160 }).notNull(),
    deviceType: varchar('device_type', { length: 64 }).notNull(),
    providerName: varchar('provider_name', { length: 120 }).notNull(),
    serialNumber: varchar('serial_number', { length: 120 }).notNull(),
    locationName: varchar('location_name', { length: 160 }).notNull(),
    ipAddress: varchar('ip_address', { length: 64 }),
    lastHeartbeatAt: timestamp('last_heartbeat_at', { withTimezone: true }),
    isPrimary: boolean('is_primary').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_att_devices_code_uq').on(table.tenantId, table.branchId, table.deviceCode),
    serialUq: uniqueIndex('hr_att_devices_serial_uq').on(table.tenantId, table.serialNumber),
    statusIdx: index('hr_att_devices_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const attendanceLogs = pgTable(
  'attendance_logs',
  {
    ...auditColumns(),
    attendanceDeviceId: uuid('attendance_device_id').references(() => attendanceDevices.id),
    employeeId: uuid('employee_id').notNull(),
    employeeCode: varchar('employee_code', { length: 64 }).notNull(),
    punchTime: timestamp('punch_time', { withTimezone: true }).notNull(),
    punchType: varchar('punch_type', { length: 32 }).notNull(),
    captureMode: varchar('capture_mode', { length: 48 }).notNull(),
    deviceUserId: varchar('device_user_id', { length: 80 }),
    geoLatitude: numeric('geo_latitude', { precision: 10, scale: 7 }),
    geoLongitude: numeric('geo_longitude', { precision: 10, scale: 7 }),
    rawPayload: jsonRecord('raw_payload'),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('captured').notNull(),
  },
  (table) => ({
    punchUq: uniqueIndex('hr_att_logs_punch_uq').on(table.tenantId, table.branchId, table.employeeId, table.punchTime, table.punchType),
    employeeIdx: index('hr_att_logs_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    punchIdx: index('hr_att_logs_punch_idx').on(table.tenantId, table.punchTime),
    deviceIdx: index('hr_att_logs_device_idx').on(table.tenantId, table.attendanceDeviceId),
  }),
);

export const attendanceDaily = pgTable(
  'attendance_daily',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    attendanceDate: date('attendance_date').notNull(),
    shiftDefinitionId: uuid('shift_definition_id'),
    firstInAt: timestamp('first_in_at', { withTimezone: true }),
    lastOutAt: timestamp('last_out_at', { withTimezone: true }),
    grossHours: hours('gross_hours'),
    netWorkingHours: hours('net_working_hours'),
    breakHours: hours('break_hours'),
    lateMinutes: integer('late_minutes').default(0).notNull(),
    earlyOutMinutes: integer('early_out_minutes').default(0).notNull(),
    overtimeHours: hours('overtime_hours'),
    attendanceStatus: varchar('attendance_status', { length: 32 }).notNull(),
    regularized: boolean('regularized').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    dayUq: uniqueIndex('hr_att_daily_day_uq').on(table.tenantId, table.branchId, table.employeeId, table.attendanceDate),
    employeeIdx: index('hr_att_daily_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    dateIdx: index('hr_att_daily_date_idx').on(table.tenantId, table.attendanceDate, table.attendanceStatus),
  }),
);

export const attendanceCorrections = pgTable(
  'attendance_corrections',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    attendanceDailyId: uuid('attendance_daily_id').references(() => attendanceDaily.id),
    correctionNumber: varchar('correction_number', { length: 64 }).notNull(),
    correctionType: varchar('correction_type', { length: 64 }).notNull(),
    requestedInAt: timestamp('requested_in_at', { withTimezone: true }),
    requestedOutAt: timestamp('requested_out_at', { withTimezone: true }),
    reason: text('reason').notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_att_corrections_number_uq').on(table.tenantId, table.branchId, table.correctionNumber),
    employeeIdx: index('hr_att_corrections_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    statusIdx: index('hr_att_corrections_status_idx').on(table.tenantId, table.status, table.requestedAt),
  }),
);

export const shiftDefinitions = pgTable(
  'shift_definitions',
  {
    ...auditColumns(),
    shiftCode: varchar('shift_code', { length: 64 }).notNull(),
    shiftName: varchar('shift_name', { length: 160 }).notNull(),
    shiftType: varchar('shift_type', { length: 48 }).notNull(),
    startsAt: varchar('starts_at', { length: 8 }).notNull(),
    endsAt: varchar('ends_at', { length: 8 }).notNull(),
    breakMinutes: integer('break_minutes').default(60).notNull(),
    graceLateMinutes: integer('grace_late_minutes').default(10).notNull(),
    graceEarlyOutMinutes: integer('grace_early_out_minutes').default(10).notNull(),
    minHalfDayHours: hours('min_half_day_hours'),
    minFullDayHours: hours('min_full_day_hours'),
    weeklyOffPattern: jsonRecord('weekly_off_pattern'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_shift_defs_code_uq').on(table.tenantId, table.branchId, table.shiftCode),
    typeIdx: index('hr_shift_defs_type_idx').on(table.tenantId, table.shiftType, table.status),
  }),
);

export const shiftRosters = pgTable(
  'shift_rosters',
  {
    ...auditColumns(),
    rosterCode: varchar('roster_code', { length: 64 }).notNull(),
    rosterName: varchar('roster_name', { length: 160 }).notNull(),
    departmentId: uuid('department_id'),
    rosterMonth: varchar('roster_month', { length: 16 }).notNull(),
    startsOn: date('starts_on').notNull(),
    endsOn: date('ends_on').notNull(),
    preparedBy: uuid('prepared_by').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_shift_rosters_code_uq').on(table.tenantId, table.branchId, table.rosterCode),
    periodIdx: index('hr_shift_rosters_period_idx').on(table.tenantId, table.startsOn, table.endsOn),
    deptIdx: index('hr_shift_rosters_dept_idx').on(table.tenantId, table.branchId, table.departmentId),
  }),
);

export const rosterAssignments = pgTable(
  'roster_assignments',
  {
    ...auditColumns(),
    shiftRosterId: uuid('shift_roster_id').notNull().references(() => shiftRosters.id),
    employeeId: uuid('employee_id').notNull(),
    shiftDefinitionId: uuid('shift_definition_id').notNull().references(() => shiftDefinitions.id),
    rosterDate: date('roster_date').notNull(),
    assignmentType: varchar('assignment_type', { length: 48 }).default('regular').notNull(),
    isWeeklyOff: boolean('is_weekly_off').default(false).notNull(),
    notes: text('notes'),
    status: varchar('status', { length: 32 }).default('assigned').notNull(),
  },
  (table) => ({
    assignmentUq: uniqueIndex('hr_roster_assignments_day_uq').on(table.tenantId, table.branchId, table.employeeId, table.rosterDate),
    rosterIdx: index('hr_roster_assignments_roster_idx').on(table.tenantId, table.branchId, table.shiftRosterId),
    employeeIdx: index('hr_roster_assignments_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
  }),
);

export const biometricSyncJobs = pgTable(
  'biometric_sync_jobs',
  {
    ...auditColumns(),
    attendanceDeviceId: uuid('attendance_device_id').references(() => attendanceDevices.id),
    jobNumber: varchar('job_number', { length: 64 }).notNull(),
    syncType: varchar('sync_type', { length: 48 }).notNull(),
    windowStartAt: timestamp('window_start_at', { withTimezone: true }).notNull(),
    windowEndAt: timestamp('window_end_at', { withTimezone: true }).notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    recordsFetched: integer('records_fetched').default(0).notNull(),
    recordsProcessed: integer('records_processed').default(0).notNull(),
    failureReason: text('failure_reason'),
    status: varchar('status', { length: 32 }).default('queued').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_biometric_sync_jobs_number_uq').on(table.tenantId, table.branchId, table.jobNumber),
    deviceIdx: index('hr_biometric_sync_jobs_device_idx').on(table.tenantId, table.attendanceDeviceId),
    statusIdx: index('hr_biometric_sync_jobs_status_idx').on(table.tenantId, table.status, table.windowStartAt),
  }),
);

export const attendanceGeofences = pgTable(
  'attendance_geofences',
  {
    ...auditColumns(),
    geofenceCode: varchar('geofence_code', { length: 64 }).notNull(),
    geofenceName: varchar('geofence_name', { length: 160 }).notNull(),
    locationType: varchar('location_type', { length: 64 }).notNull(),
    latitude: numeric('latitude', { precision: 10, scale: 7 }).notNull(),
    longitude: numeric('longitude', { precision: 10, scale: 7 }).notNull(),
    radiusMeters: integer('radius_meters').default(100).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_att_geofences_code_uq').on(table.tenantId, table.branchId, table.geofenceCode),
    typeIdx: index('hr_att_geofences_type_idx').on(table.tenantId, table.locationType, table.status),
  }),
);

export const overtimeRequests = pgTable(
  'overtime_requests',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    requestNumber: varchar('request_number', { length: 64 }).notNull(),
    overtimeDate: date('overtime_date').notNull(),
    plannedHours: hours('planned_hours'),
    approvedHours: hours('approved_hours'),
    reason: text('reason').notNull(),
    requestedBy: uuid('requested_by').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    payrollProcessed: boolean('payroll_processed').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_overtime_requests_number_uq').on(table.tenantId, table.branchId, table.requestNumber),
    employeeIdx: index('hr_overtime_requests_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    dateIdx: index('hr_overtime_requests_date_idx').on(table.tenantId, table.overtimeDate, table.status),
  }),
);
