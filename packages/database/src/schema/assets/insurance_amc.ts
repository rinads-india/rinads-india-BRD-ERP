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

import { fixedAssets } from './register.js';
import { amount, assetTable } from './_helpers.js';

export const assetInsurancePolicies = assetTable(
  'asset_insurance_policies',
  'am_ins',
  {
    policyNumber: varchar('policy_number', { length: 120 }).notNull(),
    insurerName: varchar('insurer_name', { length: 160 }).notNull(),
    policyType: varchar('policy_type', { length: 48 }).notNull(),
    coverageScope: varchar('coverage_scope', { length: 48 }).default('single_asset').notNull(),
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    sumInsuredAmount: amount('sum_insured_amount'),
    premiumAmount: amount('premium_amount'),
    deductibleAmount: amount('deductible_amount'),
    nomineeDetails: text('nominee_details'),
  },
  (table) => ({
    policyUq: uniqueIndex('am_ins_policy_uq').on(table.tenantId, table.policyNumber),
  }),
);

export const assetInsurancePolicyAssets = assetTable(
  'asset_insurance_policy_assets',
  'am_ins_asset',
  {
    policyId: uuid('policy_id')
      .notNull()
      .references(() => assetInsurancePolicies.id),
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    coverageStartDate: date('coverage_start_date').notNull(),
    coverageEndDate: date('coverage_end_date'),
    insuredValueAmount: amount('insured_value_amount'),
    premiumAllocationAmount: amount('premium_allocation_amount'),
  },
  (table) => ({
    policyAssetUq: uniqueIndex('am_ins_asset_uq').on(table.tenantId, table.policyId, table.assetId),
  }),
);

export const assetInsuranceClaims = assetTable(
  'asset_insurance_claims',
  'am_claim',
  {
    claimNumber: varchar('claim_number', { length: 120 }).notNull(),
    policyId: uuid('policy_id')
      .notNull()
      .references(() => assetInsurancePolicies.id),
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    claimType: varchar('claim_type', { length: 48 }).notNull(),
    incidentDate: date('incident_date').notNull(),
    reportedAt: timestamp('reported_at', { withTimezone: true }).defaultNow().notNull(),
    claimedAmount: amount('claimed_amount'),
    approvedAmount: amount('approved_amount'),
    settledAmount: amount('settled_amount'),
    surveyorName: varchar('surveyor_name', { length: 160 }),
    settledAt: timestamp('settled_at', { withTimezone: true }),
    description: text('description').notNull(),
  },
  (table) => ({
    claimUq: uniqueIndex('am_claim_no_uq').on(table.tenantId, table.claimNumber),
  }),
);

export const assetAmcContracts = assetTable(
  'asset_amc_contracts',
  'am_amc',
  {
    contractNumber: varchar('contract_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id'),
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    amcType: varchar('amc_type', { length: 48 }).notNull(),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    contractAmount: amount('contract_amount'),
    includedVisits: integer('included_visits').default(0).notNull(),
    consumedVisits: integer('consumed_visits').default(0).notNull(),
    responseSlaHours: integer('response_sla_hours').default(24).notNull(),
    renewalNoticeDays: integer('renewal_notice_days').default(30).notNull(),
  },
  (table) => ({
    contractUq: uniqueIndex('am_amc_no_uq').on(table.tenantId, table.contractNumber),
  }),
);

export const assetAmcVisits = assetTable(
  'asset_amc_visits',
  'am_amc_visit',
  {
    amcContractId: uuid('amc_contract_id')
      .notNull()
      .references(() => assetAmcContracts.id),
    visitNumber: varchar('visit_number', { length: 80 }).notNull(),
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    scheduledOn: date('scheduled_on').notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    technicianName: varchar('technician_name', { length: 160 }),
    serviceSummary: text('service_summary'),
    partsReplaced: text('parts_replaced'),
    additionalChargeAmount: amount('additional_charge_amount'),
  },
  (table) => ({
    visitUq: uniqueIndex('am_amc_visit_no_uq').on(table.tenantId, table.visitNumber),
  }),
);

export const assetWarranties = assetTable(
  'asset_warranties',
  'am_warranty',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    warrantyNumber: varchar('warranty_number', { length: 120 }).notNull(),
    providerName: varchar('provider_name', { length: 160 }).notNull(),
    warrantyType: varchar('warranty_type', { length: 48 }).notNull(),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    coverageDescription: text('coverage_description'),
    claimLimitAmount: amount('claim_limit_amount'),
    isExtendedWarranty: boolean('is_extended_warranty').default(false).notNull(),
  },
  (table) => ({
    warrantyUq: uniqueIndex('am_warranty_no_uq').on(table.tenantId, table.warrantyNumber),
  }),
);

export const assetClaimDocuments = assetTable('asset_claim_documents', 'am_claim_doc', {
  claimId: uuid('claim_id')
    .notNull()
    .references(() => assetInsuranceClaims.id),
  documentType: varchar('document_type', { length: 64 }).notNull(),
  documentNumber: varchar('document_number', { length: 120 }),
  storageObjectId: uuid('storage_object_id').notNull(),
  uploadedBy: uuid('uploaded_by').notNull(),
  uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
  verifiedAt: timestamp('verified_at', { withTimezone: true }),
});

export const assetAmcServiceItems = assetTable(
  'asset_amc_service_items',
  'am_amc_item',
  {
    amcContractId: uuid('amc_contract_id')
      .notNull()
      .references(() => assetAmcContracts.id),
    serviceCode: varchar('service_code', { length: 80 }).notNull(),
    serviceName: varchar('service_name', { length: 160 }).notNull(),
    includedQuantity: integer('included_quantity').default(1).notNull(),
    consumedQuantity: integer('consumed_quantity').default(0).notNull(),
    overageRateAmount: amount('overage_rate_amount'),
  },
  (table) => ({
    serviceUq: uniqueIndex('am_amc_item_uq').on(
      table.tenantId,
      table.amcContractId,
      table.serviceCode,
    ),
  }),
);

export const assetWarrantyClaims = assetTable(
  'asset_warranty_claims',
  'am_warranty_claim',
  {
    warrantyId: uuid('warranty_id')
      .notNull()
      .references(() => assetWarranties.id),
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    claimNumber: varchar('claim_number', { length: 120 }).notNull(),
    claimDate: date('claim_date').notNull(),
    failureDescription: text('failure_description').notNull(),
    claimedAmount: amount('claimed_amount'),
    approvedAmount: amount('approved_amount'),
    replacementProvided: boolean('replacement_provided').default(false).notNull(),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
  },
  (table) => ({
    claimUq: uniqueIndex('am_warranty_claim_no_uq').on(table.tenantId, table.claimNumber),
  }),
);
