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

const money = (name: string) => numeric(name, { precision: 14, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const employees = pgTable(
  'employees',
  {
    ...auditColumns(),
    employeeCode: varchar('employee_code', { length: 64 }).notNull(),
    userId: uuid('user_id'),
    firstName: varchar('first_name', { length: 100 }).notNull(),
    middleName: varchar('middle_name', { length: 100 }),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    displayName: varchar('display_name', { length: 160 }).notNull(),
    workEmail: varchar('work_email', { length: 180 }).notNull(),
    personalEmail: varchar('personal_email', { length: 180 }),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    employeeType: varchar('employee_type', { length: 48 }).notNull(),
    employmentCategory: varchar('employment_category', { length: 48 }).default('permanent').notNull(),
    departmentId: uuid('department_id'),
    managerEmployeeId: uuid('manager_employee_id'),
    joiningDate: date('joining_date').notNull(),
    confirmationDate: date('confirmation_date'),
    exitDate: date('exit_date'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_employees_code_uq').on(table.tenantId, table.branchId, table.employeeCode),
    emailUq: uniqueIndex('hr_employees_work_email_uq').on(table.tenantId, table.workEmail),
    userIdx: index('hr_employees_user_idx').on(table.tenantId, table.userId),
    deptIdx: index('hr_employees_dept_idx').on(table.tenantId, table.branchId, table.departmentId),
    managerIdx: index('hr_employees_manager_idx').on(table.tenantId, table.managerEmployeeId),
    statusIdx: index('hr_employees_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const employeeProfiles = pgTable(
  'employee_profiles',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    gender: varchar('gender', { length: 32 }),
    dateOfBirth: date('date_of_birth'),
    bloodGroup: varchar('blood_group', { length: 8 }),
    maritalStatus: varchar('marital_status', { length: 32 }),
    nationality: varchar('nationality', { length: 80 }).default('Indian').notNull(),
    preferredLanguage: varchar('preferred_language', { length: 16 }).default('en-IN').notNull(),
    aadhaarLast4: varchar('aadhaar_last4', { length: 4 }),
    panNumberMasked: varchar('pan_number_masked', { length: 16 }),
    uanNumber: varchar('uan_number', { length: 32 }),
    esiNumber: varchar('esi_number', { length: 32 }),
    profilePhotoObjectId: uuid('profile_photo_object_id'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    employeeUq: uniqueIndex('hr_employee_profiles_employee_uq').on(table.tenantId, table.branchId, table.employeeId),
    uanIdx: index('hr_employee_profiles_uan_idx').on(table.tenantId, table.uanNumber),
    esiIdx: index('hr_employee_profiles_esi_idx').on(table.tenantId, table.esiNumber),
  }),
);

export const employeeDocuments = pgTable(
  'employee_documents',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    documentCode: varchar('document_code', { length: 64 }).notNull(),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentName: varchar('document_name', { length: 180 }).notNull(),
    documentNumberMasked: varchar('document_number_masked', { length: 80 }),
    storageObjectId: uuid('storage_object_id').notNull(),
    issuedOn: date('issued_on'),
    expiresOn: date('expires_on'),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('uploaded').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_employee_docs_code_uq').on(table.tenantId, table.branchId, table.documentCode),
    employeeIdx: index('hr_employee_docs_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    typeIdx: index('hr_employee_docs_type_idx').on(table.tenantId, table.documentType, table.status),
    expiryIdx: index('hr_employee_docs_expiry_idx').on(table.tenantId, table.expiresOn),
  }),
);

export const employeeAddresses = pgTable(
  'employee_addresses',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    addressType: varchar('address_type', { length: 48 }).notNull(),
    line1: varchar('line1', { length: 180 }).notNull(),
    line2: varchar('line2', { length: 180 }),
    city: varchar('city', { length: 80 }).notNull(),
    district: varchar('district', { length: 80 }),
    stateCode: varchar('state_code', { length: 8 }).notNull(),
    pincode: varchar('pincode', { length: 12 }).notNull(),
    countryCode: varchar('country_code', { length: 2 }).default('IN').notNull(),
    isCurrent: boolean('is_current').default(true).notNull(),
    validFrom: date('valid_from').notNull(),
    validTo: date('valid_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_employee_addresses_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    typeIdx: index('hr_employee_addresses_type_idx').on(table.tenantId, table.employeeId, table.addressType, table.isCurrent),
    cityIdx: index('hr_employee_addresses_city_idx').on(table.tenantId, table.city, table.stateCode),
  }),
);

export const employeeBankAccounts = pgTable(
  'employee_bank_accounts',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    accountHolderName: varchar('account_holder_name', { length: 160 }).notNull(),
    bankName: varchar('bank_name', { length: 160 }).notNull(),
    branchName: varchar('branch_name', { length: 160 }),
    ifscCode: varchar('ifsc_code', { length: 16 }).notNull(),
    accountNumberMasked: varchar('account_number_masked', { length: 32 }).notNull(),
    accountType: varchar('account_type', { length: 32 }).default('savings').notNull(),
    isSalaryAccount: boolean('is_salary_account').default(true).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_employee_bank_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    salaryIdx: index('hr_employee_bank_salary_idx').on(table.tenantId, table.employeeId, table.isSalaryAccount, table.status),
    ifscIdx: index('hr_employee_bank_ifsc_idx').on(table.tenantId, table.ifscCode),
  }),
);

export const employeeEmergencyContacts = pgTable(
  'employee_emergency_contacts',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    contactName: varchar('contact_name', { length: 160 }).notNull(),
    relationship: varchar('relationship', { length: 80 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    alternatePhone: varchar('alternate_phone', { length: 24 }),
    addressSummary: text('address_summary'),
    isPrimary: boolean('is_primary').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_employee_emergency_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    mobileIdx: index('hr_employee_emergency_mobile_idx').on(table.tenantId, table.mobileNumber),
  }),
);

export const employeeDependents = pgTable(
  'employee_dependents',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    dependentName: varchar('dependent_name', { length: 160 }).notNull(),
    relationship: varchar('relationship', { length: 80 }).notNull(),
    dateOfBirth: date('date_of_birth'),
    gender: varchar('gender', { length: 32 }),
    isNominee: boolean('is_nominee').default(false).notNull(),
    nomineeSharePercent: numeric('nominee_share_percent', { precision: 7, scale: 2 }).default('0').notNull(),
    insuranceCovered: boolean('insurance_covered').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_employee_dependents_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    nomineeIdx: index('hr_employee_dependents_nominee_idx').on(table.tenantId, table.employeeId, table.isNominee),
  }),
);

export const employeeStatusHistory = pgTable(
  'employee_status_history',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    changedBy: uuid('changed_by').notNull(),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 80 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_employee_status_hist_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    effectiveIdx: index('hr_employee_status_hist_effective_idx').on(table.tenantId, table.effectiveFrom),
  }),
);

export const orgPositions = pgTable(
  'org_positions',
  {
    ...auditColumns(),
    positionCode: varchar('position_code', { length: 64 }).notNull(),
    positionTitle: varchar('position_title', { length: 160 }).notNull(),
    departmentId: uuid('department_id'),
    reportsToPositionId: uuid('reports_to_position_id'),
    jobLevel: varchar('job_level', { length: 48 }).notNull(),
    jobGrade: varchar('job_grade', { length: 48 }),
    employmentType: varchar('employment_type', { length: 48 }).default('full_time').notNull(),
    headcountBudget: integer('headcount_budget').default(1).notNull(),
    costCenterCode: varchar('cost_center_code', { length: 64 }).notNull(),
    isLeadershipRole: boolean('is_leadership_role').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_org_positions_code_uq').on(table.tenantId, table.branchId, table.positionCode),
    deptIdx: index('hr_org_positions_dept_idx').on(table.tenantId, table.branchId, table.departmentId),
    reportsIdx: index('hr_org_positions_reports_idx').on(table.tenantId, table.reportsToPositionId),
  }),
);

export const positionAssignments = pgTable(
  'position_assignments',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    orgPositionId: uuid('org_position_id').notNull().references(() => orgPositions.id),
    assignmentType: varchar('assignment_type', { length: 48 }).default('primary').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    reportingManagerId: uuid('reporting_manager_id'),
    workLocationBranchId: uuid('work_location_branch_id'),
    ftePercent: numeric('fte_percent', { precision: 7, scale: 2 }).default('100').notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    assignmentUq: uniqueIndex('hr_position_assignments_uq').on(table.tenantId, table.branchId, table.employeeId, table.orgPositionId, table.effectiveFrom),
    employeeIdx: index('hr_position_assignments_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    positionIdx: index('hr_position_assignments_position_idx').on(table.tenantId, table.orgPositionId, table.status),
  }),
);

export const employeeContracts = pgTable(
  'employee_contracts',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    contractNumber: varchar('contract_number', { length: 64 }).notNull(),
    contractType: varchar('contract_type', { length: 64 }).notNull(),
    startsOn: date('starts_on').notNull(),
    endsOn: date('ends_on'),
    probationEndsOn: date('probation_ends_on'),
    noticePeriodDays: integer('notice_period_days').default(30).notNull(),
    baseLocation: varchar('base_location', { length: 120 }).notNull(),
    documentId: uuid('document_id'),
    signedAt: timestamp('signed_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_employee_contracts_number_uq').on(table.tenantId, table.branchId, table.contractNumber),
    employeeIdx: index('hr_employee_contracts_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    periodIdx: index('hr_employee_contracts_period_idx').on(table.tenantId, table.startsOn, table.endsOn),
  }),
);

export const employeeAssets = pgTable(
  'employee_assets',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    assetTag: varchar('asset_tag', { length: 80 }).notNull(),
    assetType: varchar('asset_type', { length: 64 }).notNull(),
    assetName: varchar('asset_name', { length: 160 }).notNull(),
    serialNumber: varchar('serial_number', { length: 120 }),
    issuedOn: date('issued_on').notNull(),
    expectedReturnOn: date('expected_return_on'),
    returnedOn: date('returned_on'),
    conditionAtIssue: varchar('condition_at_issue', { length: 80 }).default('good').notNull(),
    conditionAtReturn: varchar('condition_at_return', { length: 80 }),
    depositAmount: money('deposit_amount'),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    tagUq: uniqueIndex('hr_employee_assets_tag_uq').on(table.tenantId, table.assetTag),
    employeeIdx: index('hr_employee_assets_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    typeIdx: index('hr_employee_assets_type_idx').on(table.tenantId, table.assetType, table.status),
  }),
);

export const employeeComplianceChecks = pgTable(
  'employee_compliance_checks',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull().references(() => employees.id),
    checkNumber: varchar('check_number', { length: 64 }).notNull(),
    checkType: varchar('check_type', { length: 80 }).notNull(),
    providerName: varchar('provider_name', { length: 120 }),
    initiatedAt: timestamp('initiated_at', { withTimezone: true }).defaultNow().notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    result: varchar('result', { length: 48 }),
    riskLevel: varchar('risk_level', { length: 32 }).default('normal').notNull(),
    evidencePayload: jsonRecord('evidence_payload'),
    status: varchar('status', { length: 32 }).default('initiated').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_employee_compliance_number_uq').on(table.tenantId, table.branchId, table.checkNumber),
    employeeIdx: index('hr_employee_compliance_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    typeIdx: index('hr_employee_compliance_type_idx').on(table.tenantId, table.checkType, table.status),
  }),
);
