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
import {
  insuranceAddons,
  insuranceCommissionSlabs,
  insuranceCompanies,
  insuranceProducts,
} from './insurers.js';

export const insuranceQuotes = pgTable(
  'insurance_quotes',
  {
    ...auditColumns(),
    quoteNumber: varchar('quote_number', { length: 64 }).notNull(),
    salesBookingId: uuid('sales_booking_id'),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    insuranceCompanyId: uuid('insurance_company_id')
      .notNull()
      .references(() => insuranceCompanies.id),
    insuranceProductId: uuid('insurance_product_id')
      .notNull()
      .references(() => insuranceProducts.id),
    quoteDate: date('quote_date').notNull(),
    validUntil: date('valid_until'),
    registrationType: varchar('registration_type', { length: 32 }).notNull(),
    vehicleCategory: varchar('vehicle_category', { length: 48 }).notNull(),
    exShowroomPrice: numeric('ex_showroom_price', { precision: 14, scale: 2 }).notNull(),
    idvAmount: numeric('idv_amount', { precision: 14, scale: 2 }).notNull(),
    ownDamagePremium: numeric('own_damage_premium', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    thirdPartyPremium: numeric('third_party_premium', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    addonPremium: numeric('addon_premium', { precision: 14, scale: 2 }).default('0').notNull(),
    gstAmount: numeric('gst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalPremium: numeric('total_premium', { precision: 14, scale: 2 }).notNull(),
    ncbPercent: numeric('ncb_percent', { precision: 5, scale: 2 }),
    status: varchar('status', { length: 32 }).default('quoted').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_quotes_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_quotes_status_idx').on(table.status),
    customerIdx: index('insurance_quotes_customer_id_idx').on(table.customerId),
    companyIdx: index('insurance_quotes_company_id_idx').on(table.insuranceCompanyId),
    productIdx: index('insurance_quotes_product_id_idx').on(table.insuranceProductId),
    tenantStatusIdx: index('insurance_quotes_tenant_status_idx').on(table.tenantId, table.status),
    quoteNumberUq: uniqueIndex('insurance_quotes_tenant_number_uq').on(
      table.tenantId,
      table.quoteNumber,
    ),
  }),
);

export const insuranceQuoteAddons = pgTable(
  'insurance_quote_addons',
  {
    ...auditColumns(),
    insuranceQuoteId: uuid('insurance_quote_id')
      .notNull()
      .references(() => insuranceQuotes.id),
    insuranceAddonId: uuid('insurance_addon_id')
      .notNull()
      .references(() => insuranceAddons.id),
    addonPremium: numeric('addon_premium', { precision: 14, scale: 2 }).notNull(),
    gstAmount: numeric('gst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).notNull(),
    selected: boolean('selected').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_quote_addons_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_quote_addons_status_idx').on(table.status),
    quoteIdx: index('insurance_quote_addons_quote_id_idx').on(table.insuranceQuoteId),
    addonIdx: index('insurance_quote_addons_addon_id_idx').on(table.insuranceAddonId),
    tenantStatusIdx: index('insurance_quote_addons_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const insurancePolicies = pgTable(
  'insurance_policies',
  {
    ...auditColumns(),
    policyNumber: varchar('policy_number', { length: 96 }).notNull(),
    insuranceQuoteId: uuid('insurance_quote_id').references(() => insuranceQuotes.id),
    salesBookingId: uuid('sales_booking_id'),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    insuranceCompanyId: uuid('insurance_company_id')
      .notNull()
      .references(() => insuranceCompanies.id),
    insuranceProductId: uuid('insurance_product_id')
      .notNull()
      .references(() => insuranceProducts.id),
    policyType: varchar('policy_type', { length: 48 }).notNull(),
    policyStartDate: date('policy_start_date').notNull(),
    policyEndDate: date('policy_end_date').notNull(),
    odEndDate: date('od_end_date'),
    tpEndDate: date('tp_end_date'),
    idvAmount: numeric('idv_amount', { precision: 14, scale: 2 }).notNull(),
    netPremium: numeric('net_premium', { precision: 14, scale: 2 }).notNull(),
    gstAmount: numeric('gst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    grossPremium: numeric('gross_premium', { precision: 14, scale: 2 }).notNull(),
    policyDocumentUrl: text('policy_document_url'),
    paymentReference: varchar('payment_reference', { length: 96 }),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_policies_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_policies_status_idx').on(table.status),
    customerIdx: index('insurance_policies_customer_id_idx').on(table.customerId),
    companyIdx: index('insurance_policies_company_id_idx').on(table.insuranceCompanyId),
    productIdx: index('insurance_policies_product_id_idx').on(table.insuranceProductId),
    quoteIdx: index('insurance_policies_quote_id_idx').on(table.insuranceQuoteId),
    tenantStatusIdx: index('insurance_policies_tenant_status_idx').on(table.tenantId, table.status),
    policyNumberUq: uniqueIndex('insurance_policies_tenant_number_uq').on(
      table.tenantId,
      table.policyNumber,
    ),
  }),
);

export const insurancePolicyAddons = pgTable(
  'insurance_policy_addons',
  {
    ...auditColumns(),
    insurancePolicyId: uuid('insurance_policy_id')
      .notNull()
      .references(() => insurancePolicies.id),
    insuranceAddonId: uuid('insurance_addon_id')
      .notNull()
      .references(() => insuranceAddons.id),
    addonPremium: numeric('addon_premium', { precision: 14, scale: 2 }).notNull(),
    gstAmount: numeric('gst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    coverageLimitAmount: numeric('coverage_limit_amount', { precision: 14, scale: 2 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_policy_addons_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_policy_addons_status_idx').on(table.status),
    policyIdx: index('insurance_policy_addons_policy_id_idx').on(table.insurancePolicyId),
    addonIdx: index('insurance_policy_addons_addon_id_idx').on(table.insuranceAddonId),
    tenantStatusIdx: index('insurance_policy_addons_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const insuranceRenewals = pgTable(
  'insurance_renewals',
  {
    ...auditColumns(),
    previousPolicyId: uuid('previous_policy_id')
      .notNull()
      .references(() => insurancePolicies.id),
    renewalPolicyId: uuid('renewal_policy_id').references(() => insurancePolicies.id),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    renewalDueDate: date('renewal_due_date').notNull(),
    reminderStage: varchar('reminder_stage', { length: 32 }).default('not_started').notNull(),
    firstReminderAt: timestamp('first_reminder_at', { withTimezone: true }),
    lastReminderAt: timestamp('last_reminder_at', { withTimezone: true }),
    quotedPremium: numeric('quoted_premium', { precision: 14, scale: 2 }),
    renewedPremium: numeric('renewed_premium', { precision: 14, scale: 2 }),
    lostReason: text('lost_reason'),
    status: varchar('status', { length: 32 }).default('due').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_renewals_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_renewals_status_idx').on(table.status),
    previousPolicyIdx: index('insurance_renewals_previous_policy_id_idx').on(
      table.previousPolicyId,
    ),
    renewalPolicyIdx: index('insurance_renewals_renewal_policy_id_idx').on(table.renewalPolicyId),
    customerIdx: index('insurance_renewals_customer_id_idx').on(table.customerId),
    tenantStatusIdx: index('insurance_renewals_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const insuranceClaims = pgTable(
  'insurance_claims',
  {
    ...auditColumns(),
    insurancePolicyId: uuid('insurance_policy_id')
      .notNull()
      .references(() => insurancePolicies.id),
    claimNumber: varchar('claim_number', { length: 96 }).notNull(),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id'),
    claimType: varchar('claim_type', { length: 48 }).notNull(),
    incidentDate: date('incident_date').notNull(),
    reportedAt: timestamp('reported_at', { withTimezone: true }).notNull(),
    incidentLocation: text('incident_location'),
    estimatedLossAmount: numeric('estimated_loss_amount', { precision: 14, scale: 2 }),
    approvedClaimAmount: numeric('approved_claim_amount', { precision: 14, scale: 2 }),
    surveyorName: varchar('surveyor_name', { length: 120 }),
    surveyorPhone: varchar('surveyor_phone', { length: 24 }),
    workshopId: uuid('workshop_id'),
    cashless: boolean('cashless').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('reported').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_claims_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_claims_status_idx').on(table.status),
    policyIdx: index('insurance_claims_policy_id_idx').on(table.insurancePolicyId),
    customerIdx: index('insurance_claims_customer_id_idx').on(table.customerId),
    tenantStatusIdx: index('insurance_claims_tenant_status_idx').on(table.tenantId, table.status),
    claimNumberUq: uniqueIndex('insurance_claims_tenant_number_uq').on(
      table.tenantId,
      table.claimNumber,
    ),
  }),
);

export const insuranceClaimDocuments = pgTable(
  'insurance_claim_documents',
  {
    ...auditColumns(),
    insuranceClaimId: uuid('insurance_claim_id')
      .notNull()
      .references(() => insuranceClaims.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    mimeType: varchar('mime_type', { length: 96 }),
    fileSizeBytes: integer('file_size_bytes'),
    verificationStatus: varchar('verification_status', { length: 32 }).default('pending').notNull(),
    uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('uploaded').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_claim_documents_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_claim_documents_status_idx').on(table.status),
    claimIdx: index('insurance_claim_documents_claim_id_idx').on(table.insuranceClaimId),
    tenantStatusIdx: index('insurance_claim_documents_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const insuranceCommissions = pgTable(
  'insurance_commissions',
  {
    ...auditColumns(),
    insurancePolicyId: uuid('insurance_policy_id')
      .notNull()
      .references(() => insurancePolicies.id),
    insuranceCommissionSlabId: uuid('insurance_commission_slab_id').references(
      () => insuranceCommissionSlabs.id,
    ),
    commissionNumber: varchar('commission_number', { length: 96 }).notNull(),
    premiumAmount: numeric('premium_amount', { precision: 14, scale: 2 }).notNull(),
    commissionRate: numeric('commission_rate', { precision: 7, scale: 4 }),
    commissionAmount: numeric('commission_amount', { precision: 14, scale: 2 }).notNull(),
    gstAmount: numeric('gst_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    tdsAmount: numeric('tds_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    netReceivableAmount: numeric('net_receivable_amount', { precision: 14, scale: 2 }).notNull(),
    payoutDueDate: date('payout_due_date'),
    payoutReceivedAt: timestamp('payout_received_at', { withTimezone: true }),
    utrNumber: varchar('utr_number', { length: 96 }),
    status: varchar('status', { length: 32 }).default('accrued').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_commissions_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_commissions_status_idx').on(table.status),
    policyIdx: index('insurance_commissions_policy_id_idx').on(table.insurancePolicyId),
    slabIdx: index('insurance_commissions_slab_id_idx').on(table.insuranceCommissionSlabId),
    tenantStatusIdx: index('insurance_commissions_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const insuranceStatusHistory = pgTable(
  'insurance_status_history',
  {
    ...auditColumns(),
    insurancePolicyId: uuid('insurance_policy_id').references(() => insurancePolicies.id),
    insuranceQuoteId: uuid('insurance_quote_id').references(() => insuranceQuotes.id),
    insuranceClaimId: uuid('insurance_claim_id').references(() => insuranceClaims.id),
    entityType: varchar('entity_type', { length: 32 }).notNull(),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 64 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_status_history_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_status_history_status_idx').on(table.status),
    policyIdx: index('insurance_status_history_policy_id_idx').on(table.insurancePolicyId),
    quoteIdx: index('insurance_status_history_quote_id_idx').on(table.insuranceQuoteId),
    claimIdx: index('insurance_status_history_claim_id_idx').on(table.insuranceClaimId),
    tenantStatusIdx: index('insurance_status_history_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);
