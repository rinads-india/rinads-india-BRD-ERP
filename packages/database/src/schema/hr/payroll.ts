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
const pct = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const salaryStructures = pgTable(
  'salary_structures',
  {
    ...auditColumns(),
    structureCode: varchar('structure_code', { length: 64 }).notNull(),
    structureName: varchar('structure_name', { length: 160 }).notNull(),
    jobGrade: varchar('job_grade', { length: 48 }).notNull(),
    payFrequency: varchar('pay_frequency', { length: 32 }).default('monthly').notNull(),
    annualCtcAmount: money('annual_ctc_amount'),
    monthlyGrossAmount: money('monthly_gross_amount'),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    approvedBy: uuid('approved_by'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_salary_structures_code_uq').on(table.tenantId, table.branchId, table.structureCode),
    gradeIdx: index('hr_salary_structures_grade_idx').on(table.tenantId, table.jobGrade, table.status),
    effectiveIdx: index('hr_salary_structures_effective_idx').on(table.tenantId, table.effectiveFrom, table.effectiveTo),
  }),
);

export const salaryComponents = pgTable(
  'salary_components',
  {
    ...auditColumns(),
    componentCode: varchar('component_code', { length: 64 }).notNull(),
    componentName: varchar('component_name', { length: 160 }).notNull(),
    componentType: varchar('component_type', { length: 48 }).notNull(),
    calculationType: varchar('calculation_type', { length: 48 }).notNull(),
    defaultAmount: money('default_amount'),
    defaultPercent: pct('default_percent'),
    taxable: boolean('taxable').default(true).notNull(),
    pfApplicable: boolean('pf_applicable').default(false).notNull(),
    esiApplicable: boolean('esi_applicable').default(false).notNull(),
    payslipDisplayOrder: integer('payslip_display_order').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('hr_salary_components_code_uq').on(table.tenantId, table.branchId, table.componentCode),
    typeIdx: index('hr_salary_components_type_idx').on(table.tenantId, table.componentType, table.status),
  }),
);

export const employeeSalaryAssignments = pgTable(
  'employee_salary_assignments',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    salaryStructureId: uuid('salary_structure_id').references(() => salaryStructures.id),
    assignmentNumber: varchar('assignment_number', { length: 64 }).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    annualCtcAmount: money('annual_ctc_amount'),
    monthlyGrossAmount: money('monthly_gross_amount'),
    variablePayTarget: money('variable_pay_target'),
    changeReason: varchar('change_reason', { length: 120 }).notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_salary_assignments_number_uq').on(table.tenantId, table.branchId, table.assignmentNumber),
    employeeIdx: index('hr_salary_assignments_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    effectiveIdx: index('hr_salary_assignments_effective_idx').on(table.tenantId, table.effectiveFrom, table.effectiveTo),
  }),
);

export const payrollRuns = pgTable(
  'payroll_runs',
  {
    ...auditColumns(),
    runNumber: varchar('run_number', { length: 64 }).notNull(),
    payrollMonth: varchar('payroll_month', { length: 16 }).notNull(),
    runType: varchar('run_type', { length: 48 }).default('regular').notNull(),
    payPeriodStart: date('pay_period_start').notNull(),
    payPeriodEnd: date('pay_period_end').notNull(),
    paymentDate: date('payment_date').notNull(),
    employeeCount: integer('employee_count').default(0).notNull(),
    grossAmount: money('gross_amount'),
    deductionAmount: money('deduction_amount'),
    netPayAmount: money('net_pay_amount'),
    statutoryAmount: money('statutory_amount'),
    processedBy: uuid('processed_by'),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_payroll_runs_number_uq').on(table.tenantId, table.branchId, table.runNumber),
    monthIdx: index('hr_payroll_runs_month_idx').on(table.tenantId, table.payrollMonth, table.status),
    periodIdx: index('hr_payroll_runs_period_idx').on(table.tenantId, table.payPeriodStart, table.payPeriodEnd),
  }),
);

export const payrollRunEmployees = pgTable(
  'payroll_run_employees',
  {
    ...auditColumns(),
    payrollRunId: uuid('payroll_run_id').notNull().references(() => payrollRuns.id),
    employeeId: uuid('employee_id').notNull(),
    employeeCode: varchar('employee_code', { length: 64 }).notNull(),
    paidDays: numeric('paid_days', { precision: 8, scale: 2 }).default('0').notNull(),
    lopDays: numeric('lop_days', { precision: 8, scale: 2 }).default('0').notNull(),
    grossEarnings: money('gross_earnings'),
    totalDeductions: money('total_deductions'),
    netPay: money('net_pay'),
    employerContributions: money('employer_contributions'),
    bankAccountMasked: varchar('bank_account_masked', { length: 32 }),
    status: varchar('status', { length: 32 }).default('calculated').notNull(),
  },
  (table) => ({
    employeeRunUq: uniqueIndex('hr_payroll_run_employees_uq').on(table.tenantId, table.branchId, table.payrollRunId, table.employeeId),
    runIdx: index('hr_payroll_run_employees_run_idx').on(table.tenantId, table.branchId, table.payrollRunId),
    employeeIdx: index('hr_payroll_run_employees_employee_idx').on(table.tenantId, table.employeeId),
  }),
);

export const payrollEarnings = pgTable(
  'payroll_earnings',
  {
    ...auditColumns(),
    payrollRunEmployeeId: uuid('payroll_run_employee_id').notNull().references(() => payrollRunEmployees.id),
    salaryComponentId: uuid('salary_component_id').references(() => salaryComponents.id),
    componentCode: varchar('component_code', { length: 64 }).notNull(),
    componentName: varchar('component_name', { length: 160 }).notNull(),
    calculationBasis: varchar('calculation_basis', { length: 80 }),
    amount: money('amount'),
    taxableAmount: money('taxable_amount'),
    arrearAmount: money('arrear_amount'),
    status: varchar('status', { length: 32 }).default('calculated').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_payroll_earnings_employee_idx').on(table.tenantId, table.branchId, table.payrollRunEmployeeId),
    componentIdx: index('hr_payroll_earnings_component_idx').on(table.tenantId, table.componentCode),
  }),
);

export const payrollDeductions = pgTable(
  'payroll_deductions',
  {
    ...auditColumns(),
    payrollRunEmployeeId: uuid('payroll_run_employee_id').notNull().references(() => payrollRunEmployees.id),
    salaryComponentId: uuid('salary_component_id').references(() => salaryComponents.id),
    componentCode: varchar('component_code', { length: 64 }).notNull(),
    componentName: varchar('component_name', { length: 160 }).notNull(),
    deductionType: varchar('deduction_type', { length: 64 }).notNull(),
    amount: money('amount'),
    employerAmount: money('employer_amount'),
    referenceNumber: varchar('reference_number', { length: 120 }),
    status: varchar('status', { length: 32 }).default('calculated').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_payroll_deductions_employee_idx').on(table.tenantId, table.branchId, table.payrollRunEmployeeId),
    typeIdx: index('hr_payroll_deductions_type_idx').on(table.tenantId, table.deductionType),
  }),
);

export const payrollPayments = pgTable(
  'payroll_payments',
  {
    ...auditColumns(),
    payrollRunId: uuid('payroll_run_id').notNull().references(() => payrollRuns.id),
    paymentBatchNumber: varchar('payment_batch_number', { length: 64 }).notNull(),
    bankName: varchar('bank_name', { length: 160 }).notNull(),
    paymentMode: varchar('payment_mode', { length: 48 }).default('bank_transfer').notNull(),
    paymentDate: date('payment_date').notNull(),
    paymentAmount: money('payment_amount'),
    employeeCount: integer('employee_count').default(0).notNull(),
    utrReference: varchar('utr_reference', { length: 120 }),
    fileObjectId: uuid('file_object_id'),
    generatedBy: uuid('generated_by'),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('generated').notNull(),
  },
  (table) => ({
    batchUq: uniqueIndex('hr_payroll_payments_batch_uq').on(table.tenantId, table.branchId, table.paymentBatchNumber),
    runIdx: index('hr_payroll_payments_run_idx').on(table.tenantId, table.branchId, table.payrollRunId),
    dateIdx: index('hr_payroll_payments_date_idx').on(table.tenantId, table.paymentDate, table.status),
  }),
);

export const payslips = pgTable(
  'payslips',
  {
    ...auditColumns(),
    payrollRunEmployeeId: uuid('payroll_run_employee_id').notNull().references(() => payrollRunEmployees.id),
    payslipNumber: varchar('payslip_number', { length: 64 }).notNull(),
    employeeId: uuid('employee_id').notNull(),
    payrollMonth: varchar('payroll_month', { length: 16 }).notNull(),
    grossEarnings: money('gross_earnings'),
    totalDeductions: money('total_deductions'),
    netPay: money('net_pay'),
    pdfObjectId: uuid('pdf_object_id'),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    acknowledgedAt: timestamp('acknowledged_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('generated').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_payslips_number_uq').on(table.tenantId, table.branchId, table.payslipNumber),
    employeeIdx: index('hr_payslips_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    monthIdx: index('hr_payslips_month_idx').on(table.tenantId, table.payrollMonth, table.status),
  }),
);

export const statutoryContributions = pgTable(
  'statutory_contributions',
  {
    ...auditColumns(),
    payrollRunEmployeeId: uuid('payroll_run_employee_id').notNull().references(() => payrollRunEmployees.id),
    employeeId: uuid('employee_id').notNull(),
    contributionType: varchar('contribution_type', { length: 48 }).notNull(),
    wageBaseAmount: money('wage_base_amount'),
    employeeAmount: money('employee_amount'),
    employerAmount: money('employer_amount'),
    accountNumber: varchar('account_number', { length: 80 }),
    statutoryMonth: varchar('statutory_month', { length: 16 }).notNull(),
    challanNumber: varchar('challan_number', { length: 120 }),
    depositedAt: timestamp('deposited_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('calculated').notNull(),
  },
  (table) => ({
    contributionUq: uniqueIndex('hr_statutory_contributions_uq').on(table.tenantId, table.branchId, table.payrollRunEmployeeId, table.contributionType),
    employeeIdx: index('hr_statutory_contributions_employee_idx').on(table.tenantId, table.employeeId),
    typeIdx: index('hr_statutory_contributions_type_idx').on(table.tenantId, table.contributionType, table.statutoryMonth),
  }),
);

export const taxDeclarations = pgTable(
  'tax_declarations',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    declarationNumber: varchar('declaration_number', { length: 64 }).notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    taxRegime: varchar('tax_regime', { length: 32 }).default('new').notNull(),
    declaredAmount: money('declared_amount'),
    verifiedAmount: money('verified_amount'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_tax_declarations_number_uq').on(table.tenantId, table.branchId, table.declarationNumber),
    employeeIdx: index('hr_tax_declarations_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    yearIdx: index('hr_tax_declarations_year_idx').on(table.tenantId, table.fiscalYear, table.status),
  }),
);

export const taxDeclarationItems = pgTable(
  'tax_declaration_items',
  {
    ...auditColumns(),
    taxDeclarationId: uuid('tax_declaration_id').notNull().references(() => taxDeclarations.id),
    sectionCode: varchar('section_code', { length: 32 }).notNull(),
    itemCode: varchar('item_code', { length: 64 }).notNull(),
    itemName: varchar('item_name', { length: 160 }).notNull(),
    declaredAmount: money('declared_amount'),
    verifiedAmount: money('verified_amount'),
    proofDocumentId: uuid('proof_document_id'),
    verificationRemarks: text('verification_remarks'),
    status: varchar('status', { length: 32 }).default('declared').notNull(),
  },
  (table) => ({
    declarationIdx: index('hr_tax_decl_items_declaration_idx').on(table.tenantId, table.branchId, table.taxDeclarationId),
    sectionIdx: index('hr_tax_decl_items_section_idx').on(table.tenantId, table.sectionCode, table.status),
  }),
);

export const payrollTaxes = pgTable(
  'payroll_taxes',
  {
    ...auditColumns(),
    payrollRunEmployeeId: uuid('payroll_run_employee_id').notNull().references(() => payrollRunEmployees.id),
    employeeId: uuid('employee_id').notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    taxableIncome: money('taxable_income'),
    taxBeforeRebate: money('tax_before_rebate'),
    rebateAmount: money('rebate_amount'),
    cessAmount: money('cess_amount'),
    tdsAmount: money('tds_amount'),
    calculationPayload: jsonRecord('calculation_payload'),
    status: varchar('status', { length: 32 }).default('calculated').notNull(),
  },
  (table) => ({
    employeeIdx: index('hr_payroll_taxes_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    runEmployeeIdx: index('hr_payroll_taxes_run_employee_idx').on(table.tenantId, table.payrollRunEmployeeId),
    yearIdx: index('hr_payroll_taxes_year_idx').on(table.tenantId, table.fiscalYear),
  }),
);

export const reimbursementClaims = pgTable(
  'reimbursement_claims',
  {
    ...auditColumns(),
    employeeId: uuid('employee_id').notNull(),
    claimNumber: varchar('claim_number', { length: 64 }).notNull(),
    claimType: varchar('claim_type', { length: 64 }).notNull(),
    expenseDate: date('expense_date').notNull(),
    claimAmount: money('claim_amount'),
    approvedAmount: money('approved_amount'),
    receiptDocumentId: uuid('receipt_document_id'),
    payrollRunId: uuid('payroll_run_id').references(() => payrollRuns.id),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('submitted').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_reimbursement_claims_number_uq').on(table.tenantId, table.branchId, table.claimNumber),
    employeeIdx: index('hr_reimbursement_claims_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    payrollIdx: index('hr_reimbursement_claims_payroll_idx').on(table.tenantId, table.payrollRunId),
  }),
);

export const payrollJournalEntries = pgTable(
  'payroll_journal_entries',
  {
    ...auditColumns(),
    payrollRunId: uuid('payroll_run_id').notNull().references(() => payrollRuns.id),
    journalNumber: varchar('journal_number', { length: 64 }).notNull(),
    ledgerCode: varchar('ledger_code', { length: 80 }).notNull(),
    costCenterCode: varchar('cost_center_code', { length: 80 }),
    debitAmount: money('debit_amount'),
    creditAmount: money('credit_amount'),
    narration: text('narration').notNull(),
    postedAt: timestamp('posted_at', { withTimezone: true }),
    externalReference: varchar('external_reference', { length: 120 }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_payroll_journal_number_uq').on(table.tenantId, table.branchId, table.journalNumber),
    runIdx: index('hr_payroll_journal_run_idx').on(table.tenantId, table.branchId, table.payrollRunId),
    ledgerIdx: index('hr_payroll_journal_ledger_idx').on(table.tenantId, table.ledgerCode),
  }),
);

export const salaryRevisionLetters = pgTable(
  'salary_revision_letters',
  {
    ...auditColumns(),
    employeeSalaryAssignmentId: uuid('employee_salary_assignment_id').notNull().references(() => employeeSalaryAssignments.id),
    employeeId: uuid('employee_id').notNull(),
    letterNumber: varchar('letter_number', { length: 64 }).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    previousCtcAmount: money('previous_ctc_amount'),
    revisedCtcAmount: money('revised_ctc_amount'),
    letterObjectId: uuid('letter_object_id'),
    issuedBy: uuid('issued_by'),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    acknowledgedAt: timestamp('acknowledged_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('hr_salary_revision_letters_number_uq').on(table.tenantId, table.branchId, table.letterNumber),
    employeeIdx: index('hr_salary_revision_letters_employee_idx').on(table.tenantId, table.branchId, table.employeeId),
    assignmentIdx: index('hr_salary_revision_letters_assignment_idx').on(table.tenantId, table.employeeSalaryAssignmentId),
  }),
);
