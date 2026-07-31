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
import { lenderCommissionSlabs, lenderProducts } from './lenders.js';

export const loanApplications = pgTable(
  'loan_applications',
  {
    ...auditColumns(),
    applicationNumber: varchar('application_number', { length: 64 }).notNull(),
    salesBookingId: uuid('sales_booking_id'),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    variantId: uuid('variant_id'),
    lenderProductId: uuid('lender_product_id').references(() => lenderProducts.id),
    applicationDate: date('application_date').notNull(),
    loanPurpose: varchar('loan_purpose', { length: 48 }).default('vehicle_purchase').notNull(),
    onRoadPrice: numeric('on_road_price', { precision: 14, scale: 2 }).notNull(),
    downPaymentAmount: numeric('down_payment_amount', { precision: 14, scale: 2 }).notNull(),
    requestedLoanAmount: numeric('requested_loan_amount', { precision: 14, scale: 2 }).notNull(),
    requestedTenureMonths: integer('requested_tenure_months').notNull(),
    requestedInterestRate: numeric('requested_interest_rate', { precision: 5, scale: 2 }),
    sourceChannel: varchar('source_channel', { length: 48 }),
    assignedTo: uuid('assigned_to'),
    priority: varchar('priority', { length: 24 }).default('normal').notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_applications_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_applications_status_idx').on(table.status),
    customerIdx: index('loan_applications_customer_id_idx').on(table.customerId),
    bookingIdx: index('loan_applications_booking_id_idx').on(table.salesBookingId),
    lenderProductIdx: index('loan_applications_lender_product_id_idx').on(table.lenderProductId),
    tenantStatusIdx: index('loan_applications_tenant_status_idx').on(table.tenantId, table.status),
    applicationNumberUq: uniqueIndex('loan_applications_tenant_number_uq').on(
      table.tenantId,
      table.applicationNumber,
    ),
  }),
);

export const loanApplicants = pgTable(
  'loan_applicants',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    applicantType: varchar('applicant_type', { length: 32 }).notNull(),
    customerId: uuid('customer_id'),
    fullName: varchar('full_name', { length: 160 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    email: varchar('email', { length: 160 }),
    panNumber: varchar('pan_number', { length: 16 }).notNull(),
    aadhaarLast4: varchar('aadhaar_last4', { length: 4 }),
    dateOfBirth: date('date_of_birth'),
    employmentType: varchar('employment_type', { length: 48 }),
    employerName: varchar('employer_name', { length: 160 }),
    monthlyIncome: numeric('monthly_income', { precision: 14, scale: 2 }),
    existingEmiAmount: numeric('existing_emi_amount', { precision: 14, scale: 2 }),
    addressLine1: text('address_line1'),
    city: varchar('city', { length: 80 }),
    state: varchar('state', { length: 80 }),
    pincode: varchar('pincode', { length: 12 }),
    kycStatus: varchar('kyc_status', { length: 32 }).default('pending').notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_applicants_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_applicants_status_idx').on(table.status),
    applicationIdx: index('loan_applicants_application_id_idx').on(table.loanApplicationId),
    customerIdx: index('loan_applicants_customer_id_idx').on(table.customerId),
    tenantStatusIdx: index('loan_applicants_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanDocuments = pgTable(
  'loan_documents',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanApplicantId: uuid('loan_applicant_id').references(() => loanApplicants.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentNumber: varchar('document_number', { length: 80 }),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    mimeType: varchar('mime_type', { length: 96 }),
    fileSizeBytes: integer('file_size_bytes'),
    verificationStatus: varchar('verification_status', { length: 32 }).default('pending').notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
    status: varchar('status', { length: 32 }).default('uploaded').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_documents_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_documents_status_idx').on(table.status),
    applicationIdx: index('loan_documents_application_id_idx').on(table.loanApplicationId),
    applicantIdx: index('loan_documents_applicant_id_idx').on(table.loanApplicantId),
    tenantStatusIdx: index('loan_documents_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const cibilChecks = pgTable(
  'cibil_checks',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanApplicantId: uuid('loan_applicant_id')
      .notNull()
      .references(() => loanApplicants.id),
    bureauReferenceNumber: varchar('bureau_reference_number', { length: 96 }).notNull(),
    bureauName: varchar('bureau_name', { length: 48 }).default('cibil').notNull(),
    score: integer('score'),
    scoreBand: varchar('score_band', { length: 24 }),
    enquiryPurpose: varchar('enquiry_purpose', { length: 64 }).default('auto_loan').notNull(),
    reportUrl: text('report_url'),
    checkedAt: timestamp('checked_at', { withTimezone: true }).notNull(),
    consentCapturedAt: timestamp('consent_captured_at', { withTimezone: true }),
    consentReference: varchar('consent_reference', { length: 96 }),
    result: varchar('result', { length: 32 }).notNull(),
    status: varchar('status', { length: 32 }).default('completed').notNull(),
  },
  (table) => ({
    tenantIdx: index('cibil_checks_tenant_idx').on(table.tenantId),
    statusIdx: index('cibil_checks_status_idx').on(table.status),
    applicationIdx: index('cibil_checks_application_id_idx').on(table.loanApplicationId),
    applicantIdx: index('cibil_checks_applicant_id_idx').on(table.loanApplicantId),
    tenantStatusIdx: index('cibil_checks_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanApprovals = pgTable(
  'loan_approvals',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    lenderProductId: uuid('lender_product_id').references(() => lenderProducts.id),
    approvalReferenceNumber: varchar('approval_reference_number', { length: 96 }).notNull(),
    approvedLoanAmount: numeric('approved_loan_amount', { precision: 14, scale: 2 }).notNull(),
    approvedTenureMonths: integer('approved_tenure_months').notNull(),
    approvedInterestRate: numeric('approved_interest_rate', { precision: 5, scale: 2 }).notNull(),
    approvedLtvPercent: numeric('approved_ltv_percent', { precision: 5, scale: 2 }),
    processingFeeAmount: numeric('processing_fee_amount', { precision: 14, scale: 2 }),
    conditions: text('conditions'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    validUntil: date('valid_until'),
    status: varchar('status', { length: 32 }).default('approved').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_approvals_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_approvals_status_idx').on(table.status),
    applicationIdx: index('loan_approvals_application_id_idx').on(table.loanApplicationId),
    lenderProductIdx: index('loan_approvals_lender_product_id_idx').on(table.lenderProductId),
    tenantStatusIdx: index('loan_approvals_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanSanctions = pgTable(
  'loan_sanctions',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanApprovalId: uuid('loan_approval_id')
      .notNull()
      .references(() => loanApprovals.id),
    sanctionNumber: varchar('sanction_number', { length: 96 }).notNull(),
    sanctionDate: date('sanction_date').notNull(),
    sanctionedAmount: numeric('sanctioned_amount', { precision: 14, scale: 2 }).notNull(),
    marginMoneyAmount: numeric('margin_money_amount', { precision: 14, scale: 2 }),
    repaymentMode: varchar('repayment_mode', { length: 48 }).notNull(),
    emiAmount: numeric('emi_amount', { precision: 14, scale: 2 }).notNull(),
    firstEmiDate: date('first_emi_date'),
    lastEmiDate: date('last_emi_date'),
    sanctionLetterUrl: text('sanction_letter_url'),
    status: varchar('status', { length: 32 }).default('sanctioned').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_sanctions_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_sanctions_status_idx').on(table.status),
    applicationIdx: index('loan_sanctions_application_id_idx').on(table.loanApplicationId),
    approvalIdx: index('loan_sanctions_approval_id_idx').on(table.loanApprovalId),
    tenantStatusIdx: index('loan_sanctions_tenant_status_idx').on(table.tenantId, table.status),
    sanctionNumberUq: uniqueIndex('loan_sanctions_tenant_number_uq').on(
      table.tenantId,
      table.sanctionNumber,
    ),
  }),
);

export const loanDisbursements = pgTable(
  'loan_disbursements',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanSanctionId: uuid('loan_sanction_id')
      .notNull()
      .references(() => loanSanctions.id),
    disbursementNumber: varchar('disbursement_number', { length: 96 }).notNull(),
    disbursementDate: date('disbursement_date').notNull(),
    grossDisbursementAmount: numeric('gross_disbursement_amount', {
      precision: 14,
      scale: 2,
    }).notNull(),
    deductionsAmount: numeric('deductions_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    netDisbursementAmount: numeric('net_disbursement_amount', {
      precision: 14,
      scale: 2,
    }).notNull(),
    utrNumber: varchar('utr_number', { length: 96 }),
    beneficiaryName: varchar('beneficiary_name', { length: 160 }),
    beneficiaryBankAccount: varchar('beneficiary_bank_account', { length: 48 }),
    beneficiaryIfsc: varchar('beneficiary_ifsc', { length: 16 }),
    disbursedTo: varchar('disbursed_to', { length: 48 }).notNull(),
    status: varchar('status', { length: 32 }).default('initiated').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_disbursements_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_disbursements_status_idx').on(table.status),
    applicationIdx: index('loan_disbursements_application_id_idx').on(table.loanApplicationId),
    sanctionIdx: index('loan_disbursements_sanction_id_idx').on(table.loanSanctionId),
    tenantStatusIdx: index('loan_disbursements_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanEmis = pgTable(
  'loan_emis',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanSanctionId: uuid('loan_sanction_id')
      .notNull()
      .references(() => loanSanctions.id),
    installmentNumber: integer('installment_number').notNull(),
    dueDate: date('due_date').notNull(),
    principalAmount: numeric('principal_amount', { precision: 14, scale: 2 }).notNull(),
    interestAmount: numeric('interest_amount', { precision: 14, scale: 2 }).notNull(),
    emiAmount: numeric('emi_amount', { precision: 14, scale: 2 }).notNull(),
    paidAmount: numeric('paid_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    paymentReference: varchar('payment_reference', { length: 96 }),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_emis_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_emis_status_idx').on(table.status),
    applicationIdx: index('loan_emis_application_id_idx').on(table.loanApplicationId),
    sanctionIdx: index('loan_emis_sanction_id_idx').on(table.loanSanctionId),
    tenantStatusIdx: index('loan_emis_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanSettlements = pgTable(
  'loan_settlements',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanSanctionId: uuid('loan_sanction_id')
      .notNull()
      .references(() => loanSanctions.id),
    settlementNumber: varchar('settlement_number', { length: 96 }).notNull(),
    settlementType: varchar('settlement_type', { length: 48 }).notNull(),
    settlementDate: date('settlement_date').notNull(),
    outstandingPrincipal: numeric('outstanding_principal', { precision: 14, scale: 2 }).notNull(),
    foreclosureCharges: numeric('foreclosure_charges', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    waiverAmount: numeric('waiver_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    finalSettlementAmount: numeric('final_settlement_amount', {
      precision: 14,
      scale: 2,
    }).notNull(),
    nocReceived: boolean('noc_received').default(false).notNull(),
    nocReceivedAt: timestamp('noc_received_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_settlements_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_settlements_status_idx').on(table.status),
    applicationIdx: index('loan_settlements_application_id_idx').on(table.loanApplicationId),
    sanctionIdx: index('loan_settlements_sanction_id_idx').on(table.loanSanctionId),
    tenantStatusIdx: index('loan_settlements_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanCommissions = pgTable(
  'loan_commissions',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    loanDisbursementId: uuid('loan_disbursement_id').references(() => loanDisbursements.id),
    lenderCommissionSlabId: uuid('lender_commission_slab_id').references(
      () => lenderCommissionSlabs.id,
    ),
    commissionNumber: varchar('commission_number', { length: 96 }).notNull(),
    financeAmount: numeric('finance_amount', { precision: 14, scale: 2 }).notNull(),
    commissionRate: numeric('commission_rate', { precision: 7, scale: 4 }),
    commissionAmount: numeric('commission_amount', { precision: 14, scale: 2 }).notNull(),
    gstAmount: numeric('gst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    tdsAmount: numeric('tds_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    netReceivableAmount: numeric('net_receivable_amount', { precision: 14, scale: 2 }).notNull(),
    invoiceId: uuid('invoice_id'),
    payoutDueDate: date('payout_due_date'),
    payoutReceivedAt: timestamp('payout_received_at', { withTimezone: true }),
    utrNumber: varchar('utr_number', { length: 96 }),
    status: varchar('status', { length: 32 }).default('accrued').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_commissions_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_commissions_status_idx').on(table.status),
    applicationIdx: index('loan_commissions_application_id_idx').on(table.loanApplicationId),
    disbursementIdx: index('loan_commissions_disbursement_id_idx').on(table.loanDisbursementId),
    slabIdx: index('loan_commissions_slab_id_idx').on(table.lenderCommissionSlabId),
    tenantStatusIdx: index('loan_commissions_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const loanStatusHistory = pgTable(
  'loan_status_history',
  {
    ...auditColumns(),
    loanApplicationId: uuid('loan_application_id')
      .notNull()
      .references(() => loanApplications.id),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 64 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    tenantIdx: index('loan_status_history_tenant_idx').on(table.tenantId),
    statusIdx: index('loan_status_history_status_idx').on(table.status),
    applicationIdx: index('loan_status_history_application_id_idx').on(table.loanApplicationId),
    tenantStatusIdx: index('loan_status_history_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);
