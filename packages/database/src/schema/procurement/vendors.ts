import {
  boolean,
  date,
  integer,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { amount, jsonRecord, procurementTable, rate } from './_helpers.js';

export const vendors = procurementTable(
  'vendors',
  'pr_vendors',
  {
    vendorCode: varchar('vendor_code', { length: 64 }).notNull(),
    legalName: varchar('legal_name', { length: 200 }).notNull(),
    tradeName: varchar('trade_name', { length: 200 }),
    vendorType: varchar('vendor_type', { length: 48 }).notNull(),
    gstin: varchar('gstin', { length: 15 }),
    pan: varchar('pan', { length: 10 }),
    msmeRegistrationNumber: varchar('msme_registration_number', { length: 64 }),
    email: varchar('email', { length: 160 }),
    phone: varchar('phone', { length: 32 }),
    website: varchar('website', { length: 200 }),
    onboardingStatus: varchar('onboarding_status', { length: 32 }).default('draft').notNull(),
    riskRating: varchar('risk_rating', { length: 24 }).default('medium').notNull(),
    paymentTermCode: varchar('payment_term_code', { length: 40 }),
    defaultCurrencyCode: varchar('default_currency_code', { length: 3 }).default('INR').notNull(),
    creditLimit: amount('credit_limit'),
    isActive: boolean('is_active').default(true).notNull(),
    activatedAt: timestamp('activated_at', { withTimezone: true }),
  },
  (table) => ({
    codeUq: uniqueIndex('pr_vendor_code_uq').on(table.tenantId, table.vendorCode),
    gstinUq: uniqueIndex('pr_vendor_gstin_uq').on(table.tenantId, table.gstin),
  }),
);

export const vendorContacts = procurementTable(
  'vendor_contacts',
  'pr_vcont',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    contactName: varchar('contact_name', { length: 160 }).notNull(),
    designation: varchar('designation', { length: 120 }),
    email: varchar('email', { length: 160 }),
    phone: varchar('phone', { length: 32 }),
    mobile: varchar('mobile', { length: 32 }),
    contactType: varchar('contact_type', { length: 48 }).default('commercial').notNull(),
    isPrimary: boolean('is_primary').default(false).notNull(),
    escalationLevel: integer('escalation_level').default(1).notNull(),
  },
  (table) => ({
    primaryUq: uniqueIndex('pr_vcont_primary_uq').on(
      table.tenantId,
      table.vendorId,
      table.contactType,
      table.isPrimary,
    ),
  }),
);

export const vendorAddresses = procurementTable(
  'vendor_addresses',
  'pr_vaddr',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    addressType: varchar('address_type', { length: 48 }).notNull(),
    line1: varchar('line1', { length: 200 }).notNull(),
    line2: varchar('line2', { length: 200 }),
    city: varchar('city', { length: 120 }).notNull(),
    district: varchar('district', { length: 120 }),
    stateCode: varchar('state_code', { length: 8 }).notNull(),
    countryCode: varchar('country_code', { length: 2 }).default('IN').notNull(),
    pincode: varchar('pincode', { length: 12 }).notNull(),
    gstin: varchar('gstin', { length: 15 }),
    isDefault: boolean('is_default').default(false).notNull(),
  },
  (table) => ({
    addressUq: uniqueIndex('pr_vaddr_type_uq').on(
      table.tenantId,
      table.vendorId,
      table.addressType,
      table.pincode,
    ),
  }),
);

export const vendorBankAccounts = procurementTable(
  'vendor_bank_accounts',
  'pr_vbank',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    accountHolderName: varchar('account_holder_name', { length: 200 }).notNull(),
    bankName: varchar('bank_name', { length: 160 }).notNull(),
    branchName: varchar('branch_name', { length: 160 }),
    accountNumberMasked: varchar('account_number_masked', { length: 40 }).notNull(),
    accountNumberHash: varchar('account_number_hash', { length: 128 }).notNull(),
    ifscCode: varchar('ifsc_code', { length: 11 }).notNull(),
    accountType: varchar('account_type', { length: 32 }).default('current').notNull(),
    verificationStatus: varchar('verification_status', { length: 32 }).default('pending').notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    isDefault: boolean('is_default').default(false).notNull(),
  },
  (table) => ({
    accountHashUq: uniqueIndex('pr_vbank_hash_uq').on(
      table.tenantId,
      table.vendorId,
      table.accountNumberHash,
    ),
  }),
);

export const vendorCategories = procurementTable(
  'vendor_categories',
  'pr_vcat',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    categoryCode: varchar('category_code', { length: 80 }).notNull(),
    categoryName: varchar('category_name', { length: 160 }).notNull(),
    approvedForSpend: amount('approved_for_spend'),
    preferredRank: integer('preferred_rank').default(100).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
  },
  (table) => ({
    categoryUq: uniqueIndex('pr_vcat_code_uq').on(
      table.tenantId,
      table.vendorId,
      table.categoryCode,
    ),
  }),
);

export const vendorDocuments = procurementTable(
  'vendor_documents',
  'pr_vdocs',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentNumber: varchar('document_number', { length: 120 }),
    storageObjectId: uuid('storage_object_id'),
    issuedOn: date('issued_on'),
    expiresOn: date('expires_on'),
    verificationStatus: varchar('verification_status', { length: 32 }).default('pending').notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    documentUq: uniqueIndex('pr_vdocs_type_uq').on(
      table.tenantId,
      table.vendorId,
      table.documentType,
      table.documentNumber,
    ),
  }),
);

export const vendorCompliance = procurementTable(
  'vendor_compliance',
  'pr_vcomp',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    complianceType: varchar('compliance_type', { length: 64 }).notNull(),
    compliancePeriod: varchar('compliance_period', { length: 24 }).notNull(),
    scorePercent: rate('score_percent'),
    dueOn: date('due_on'),
    completedOn: date('completed_on'),
    ownerUserId: uuid('owner_user_id'),
    evidence: jsonRecord('evidence'),
    remarks: text('remarks'),
  },
  (table) => ({
    complianceUq: uniqueIndex('pr_vcomp_period_uq').on(
      table.tenantId,
      table.vendorId,
      table.complianceType,
      table.compliancePeriod,
    ),
  }),
);

export const vendorRatings = procurementTable(
  'vendor_ratings',
  'pr_vrate',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    ratingPeriod: varchar('rating_period', { length: 24 }).notNull(),
    qualityScore: rate('quality_score'),
    deliveryScore: rate('delivery_score'),
    priceScore: rate('price_score'),
    serviceScore: rate('service_score'),
    overallScore: rate('overall_score'),
    ratedBy: uuid('rated_by'),
    ratedAt: timestamp('rated_at', { withTimezone: true }).defaultNow().notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    ratingUq: uniqueIndex('pr_vrate_period_uq').on(
      table.tenantId,
      table.vendorId,
      table.ratingPeriod,
    ),
  }),
);

export const vendorStatusHistory = procurementTable('vendor_status_history', 'pr_vhist', {
  vendorId: uuid('vendor_id')
    .notNull()
    .references(() => vendors.id),
  fromStatus: varchar('from_status', { length: 32 }),
  toStatus: varchar('to_status', { length: 32 }).notNull(),
  reasonCode: varchar('reason_code', { length: 80 }),
  changedBy: uuid('changed_by'),
  changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
  remarks: text('remarks'),
});

export const vendorTaxProfiles = procurementTable(
  'vendor_tax_profiles',
  'pr_vtax',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    taxRegistrationType: varchar('tax_registration_type', { length: 48 }).notNull(),
    registrationNumber: varchar('registration_number', { length: 64 }).notNull(),
    stateCode: varchar('state_code', { length: 8 }),
    tdsSection: varchar('tds_section', { length: 24 }),
    tdsRate: rate('tds_rate'),
    lowerDeductionCertificateNo: varchar('lower_deduction_certificate_no', { length: 80 }),
    validFrom: date('valid_from').notNull(),
    validTo: date('valid_to'),
  },
  (table) => ({
    taxUq: uniqueIndex('pr_vtax_reg_uq').on(
      table.tenantId,
      table.vendorId,
      table.taxRegistrationType,
      table.registrationNumber,
    ),
  }),
);

export const vendorBranchMappings = procurementTable(
  'vendor_branch_mappings',
  'pr_vbranch',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    mappedBranchId: uuid('mapped_branch_id').notNull(),
    buyerUserId: uuid('buyer_user_id'),
    spendLimit: amount('spend_limit'),
    onboardingCompletedAt: timestamp('onboarding_completed_at', { withTimezone: true }),
    isPreferredForBranch: boolean('is_preferred_for_branch').default(false).notNull(),
  },
  (table) => ({
    branchUq: uniqueIndex('pr_vbranch_uq').on(table.tenantId, table.vendorId, table.mappedBranchId),
  }),
);

export const vendorOnboardingRequests = procurementTable(
  'vendor_onboarding_requests',
  'pr_vonboard',
  {
    requestNumber: varchar('request_number', { length: 64 }).notNull(),
    vendorId: uuid('vendor_id').references(() => vendors.id),
    requestedLegalName: varchar('requested_legal_name', { length: 200 }).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    businessJustification: text('business_justification').notNull(),
    expectedAnnualSpend: amount('expected_annual_spend'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
  },
  (table) => ({
    requestUq: uniqueIndex('pr_vonboard_no_uq').on(table.tenantId, table.requestNumber),
  }),
);

export const vendorEvaluationScorecards = procurementTable(
  'vendor_evaluation_scorecards',
  'pr_vscore',
  {
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    scorecardNumber: varchar('scorecard_number', { length: 64 }).notNull(),
    evaluationType: varchar('evaluation_type', { length: 48 }).notNull(),
    evaluatedBy: uuid('evaluated_by').notNull(),
    evaluatedAt: timestamp('evaluated_at', { withTimezone: true }).defaultNow().notNull(),
    commercialScore: rate('commercial_score'),
    technicalScore: rate('technical_score'),
    complianceScore: rate('compliance_score'),
    recommendation: varchar('recommendation', { length: 48 }).notNull(),
    findings: jsonRecord('findings'),
  },
  (table) => ({
    scorecardUq: uniqueIndex('pr_vscore_no_uq').on(table.tenantId, table.scorecardNumber),
  }),
);
