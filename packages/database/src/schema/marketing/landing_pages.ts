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
const rate = (name: string) => numeric(name, { precision: 9, scale: 4 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const marketingLandingPages = pgTable(
  'marketing_landing_pages',
  {
    ...auditColumns(),
    pageCode: varchar('page_code', { length: 64 }).notNull(),
    pageName: varchar('page_name', { length: 180 }).notNull(),
    campaignId: uuid('campaign_id'),
    pageType: varchar('page_type', { length: 48 }).notNull(),
    slug: varchar('slug', { length: 160 }).notNull(),
    canonicalUrl: text('canonical_url'),
    primaryModelCode: varchar('primary_model_code', { length: 80 }),
    languageCode: varchar('language_code', { length: 12 }).default('en-IN').notNull(),
    ownerUserId: uuid('owner_user_id').notNull(),
    publishedVersionId: uuid('published_version_id'),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_landing_pages_code_uq').on(table.tenantId, table.branchId, table.pageCode),
    slugUq: uniqueIndex('mkt_landing_pages_slug_uq').on(table.tenantId, table.branchId, table.slug),
    campaignIdx: index('mkt_landing_pages_campaign_idx').on(table.tenantId, table.campaignId),
    statusIdx: index('mkt_landing_pages_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const landingPageVersions = pgTable(
  'landing_page_versions',
  {
    ...auditColumns(),
    landingPageId: uuid('landing_page_id').notNull().references(() => marketingLandingPages.id),
    versionNumber: integer('version_number').notNull(),
    versionLabel: varchar('version_label', { length: 80 }).notNull(),
    headline: varchar('headline', { length: 240 }).notNull(),
    subheadline: text('subheadline'),
    heroAssetId: uuid('hero_asset_id'),
    pageSchema: jsonRecord('page_schema'),
    seoMetadata: jsonRecord('seo_metadata'),
    createdFromVersionId: uuid('created_from_version_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    versionUq: uniqueIndex('mkt_lp_versions_number_uq').on(table.tenantId, table.branchId, table.landingPageId, table.versionNumber),
    pageIdx: index('mkt_lp_versions_page_idx').on(table.tenantId, table.branchId, table.landingPageId),
    statusIdx: index('mkt_lp_versions_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const landingPageForms = pgTable(
  'landing_page_forms',
  {
    ...auditColumns(),
    landingPageId: uuid('landing_page_id').notNull().references(() => marketingLandingPages.id),
    formCode: varchar('form_code', { length: 64 }).notNull(),
    formName: varchar('form_name', { length: 160 }).notNull(),
    formPurpose: varchar('form_purpose', { length: 80 }).notNull(),
    submitButtonLabel: varchar('submit_button_label', { length: 80 }).default('Submit').notNull(),
    successMessage: text('success_message'),
    leadSourceCode: varchar('lead_source_code', { length: 80 }).notNull(),
    crmAssignmentRuleId: uuid('crm_assignment_rule_id'),
    requiresOtpVerification: boolean('requires_otp_verification').default(true).notNull(),
    consentTextVersion: varchar('consent_text_version', { length: 48 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_lp_forms_code_uq').on(table.tenantId, table.branchId, table.formCode),
    pageIdx: index('mkt_lp_forms_page_idx').on(table.tenantId, table.branchId, table.landingPageId),
    statusIdx: index('mkt_lp_forms_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const formFields = pgTable(
  'form_fields',
  {
    ...auditColumns(),
    landingPageFormId: uuid('landing_page_form_id').notNull().references(() => landingPageForms.id),
    fieldCode: varchar('field_code', { length: 64 }).notNull(),
    fieldLabel: varchar('field_label', { length: 160 }).notNull(),
    fieldType: varchar('field_type', { length: 48 }).notNull(),
    crmFieldName: varchar('crm_field_name', { length: 120 }),
    placeholderText: varchar('placeholder_text', { length: 160 }),
    validationRule: varchar('validation_rule', { length: 120 }),
    optionSource: varchar('option_source', { length: 120 }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isRequired: boolean('is_required').default(false).notNull(),
    isPii: boolean('is_pii').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    fieldUq: uniqueIndex('mkt_form_fields_code_uq').on(table.tenantId, table.branchId, table.landingPageFormId, table.fieldCode),
    formIdx: index('mkt_form_fields_form_idx').on(table.tenantId, table.branchId, table.landingPageFormId),
    orderIdx: index('mkt_form_fields_order_idx').on(table.tenantId, table.landingPageFormId, table.sortOrder),
  }),
);

export const marketingFormSubmissions = pgTable(
  'marketing_form_submissions',
  {
    ...auditColumns(),
    landingPageFormId: uuid('landing_page_form_id').notNull().references(() => landingPageForms.id),
    landingPageId: uuid('landing_page_id').notNull().references(() => marketingLandingPages.id),
    submissionKey: varchar('submission_key', { length: 120 }).notNull(),
    leadId: uuid('lead_id'),
    customerName: varchar('customer_name', { length: 160 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    email: varchar('email', { length: 180 }),
    city: varchar('city', { length: 80 }),
    modelInterested: varchar('model_interested', { length: 80 }),
    submittedAt: timestamp('submitted_at', { withTimezone: true }).defaultNow().notNull(),
    ipAddress: varchar('ip_address', { length: 64 }),
    userAgent: text('user_agent'),
    utmPayload: jsonRecord('utm_payload'),
    formPayload: jsonRecord('form_payload'),
    consentCaptured: boolean('consent_captured').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('received').notNull(),
  },
  (table) => ({
    keyUq: uniqueIndex('mkt_form_submissions_key_uq').on(table.tenantId, table.branchId, table.submissionKey),
    formIdx: index('mkt_form_submissions_form_idx').on(table.tenantId, table.branchId, table.landingPageFormId),
    leadIdx: index('mkt_form_submissions_lead_idx').on(table.tenantId, table.leadId),
    submittedIdx: index('mkt_form_submissions_submitted_idx').on(table.tenantId, table.submittedAt),
  }),
);

export const abTests = pgTable(
  'ab_tests',
  {
    ...auditColumns(),
    landingPageId: uuid('landing_page_id').notNull().references(() => marketingLandingPages.id),
    testCode: varchar('test_code', { length: 64 }).notNull(),
    testName: varchar('test_name', { length: 160 }).notNull(),
    hypothesis: text('hypothesis').notNull(),
    primaryMetric: varchar('primary_metric', { length: 80 }).notNull(),
    trafficSplitStrategy: varchar('traffic_split_strategy', { length: 48 }).default('equal').notNull(),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }),
    winnerVariantId: uuid('winner_variant_id'),
    confidenceLevel: rate('confidence_level'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_ab_tests_code_uq').on(table.tenantId, table.branchId, table.testCode),
    pageIdx: index('mkt_ab_tests_page_idx').on(table.tenantId, table.branchId, table.landingPageId),
    statusIdx: index('mkt_ab_tests_status_idx').on(table.tenantId, table.status, table.startsAt),
  }),
);

export const abTestVariants = pgTable(
  'ab_test_variants',
  {
    ...auditColumns(),
    abTestId: uuid('ab_test_id').notNull().references(() => abTests.id),
    landingPageVersionId: uuid('landing_page_version_id').notNull().references(() => landingPageVersions.id),
    variantCode: varchar('variant_code', { length: 64 }).notNull(),
    variantName: varchar('variant_name', { length: 160 }).notNull(),
    trafficWeightPercent: rate('traffic_weight_percent'),
    impressions: integer('impressions').default(0).notNull(),
    conversions: integer('conversions').default(0).notNull(),
    conversionRate: rate('conversion_rate'),
    revenueAttributed: money('revenue_attributed'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_ab_variants_code_uq').on(table.tenantId, table.branchId, table.abTestId, table.variantCode),
    testIdx: index('mkt_ab_variants_test_idx').on(table.tenantId, table.branchId, table.abTestId),
    versionIdx: index('mkt_ab_variants_version_idx').on(table.tenantId, table.landingPageVersionId),
  }),
);

export const landingPageDomains = pgTable(
  'landing_page_domains',
  {
    ...auditColumns(),
    domainName: varchar('domain_name', { length: 180 }).notNull(),
    brandCode: varchar('brand_code', { length: 32 }).default('MSIL').notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    sslCertificateRef: varchar('ssl_certificate_ref', { length: 160 }),
    dnsProvider: varchar('dns_provider', { length: 80 }),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    primaryLandingPageId: uuid('primary_landing_page_id').references(() => marketingLandingPages.id),
    status: varchar('status', { length: 32 }).default('pending_verification').notNull(),
  },
  (table) => ({
    domainUq: uniqueIndex('mkt_lp_domains_name_uq').on(table.tenantId, table.domainName),
    statusIdx: index('mkt_lp_domains_status_idx').on(table.tenantId, table.status, table.deletedAt),
    pageIdx: index('mkt_lp_domains_page_idx').on(table.tenantId, table.primaryLandingPageId),
  }),
);

export const landingPagePublishJobs = pgTable(
  'landing_page_publish_jobs',
  {
    ...auditColumns(),
    landingPageId: uuid('landing_page_id').notNull().references(() => marketingLandingPages.id),
    landingPageVersionId: uuid('landing_page_version_id').notNull().references(() => landingPageVersions.id),
    jobNumber: varchar('job_number', { length: 64 }).notNull(),
    targetDomainId: uuid('target_domain_id').references(() => landingPageDomains.id),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    failureReason: text('failure_reason'),
    status: varchar('status', { length: 32 }).default('queued').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('mkt_lp_publish_jobs_number_uq').on(table.tenantId, table.branchId, table.jobNumber),
    pageIdx: index('mkt_lp_publish_jobs_page_idx').on(table.tenantId, table.branchId, table.landingPageId),
    statusIdx: index('mkt_lp_publish_jobs_status_idx').on(table.tenantId, table.status, table.requestedAt),
  }),
);

export const landingPageFormIntegrations = pgTable(
  'landing_page_form_integrations',
  {
    ...auditColumns(),
    landingPageFormId: uuid('landing_page_form_id').notNull().references(() => landingPageForms.id),
    integrationCode: varchar('integration_code', { length: 64 }).notNull(),
    integrationType: varchar('integration_type', { length: 48 }).notNull(),
    endpointUrl: text('endpoint_url'),
    authProfileId: uuid('auth_profile_id'),
    fieldMapping: jsonRecord('field_mapping'),
    retryPolicy: jsonRecord('retry_policy'),
    lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_lp_form_integrations_code_uq').on(table.tenantId, table.branchId, table.integrationCode),
    formIdx: index('mkt_lp_form_integrations_form_idx').on(table.tenantId, table.branchId, table.landingPageFormId),
    typeIdx: index('mkt_lp_form_integrations_type_idx').on(table.tenantId, table.integrationType, table.status),
  }),
);

export const landingPageConsentLogs = pgTable(
  'landing_page_consent_logs',
  {
    ...auditColumns(),
    formSubmissionId: uuid('form_submission_id').notNull().references(() => marketingFormSubmissions.id),
    consentVersion: varchar('consent_version', { length: 48 }).notNull(),
    consentChannel: varchar('consent_channel', { length: 48 }).default('web').notNull(),
    consentCapturedAt: timestamp('consent_captured_at', { withTimezone: true }).defaultNow().notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    ipAddress: varchar('ip_address', { length: 64 }),
    evidencePayload: jsonRecord('evidence_payload'),
    status: varchar('status', { length: 32 }).default('captured').notNull(),
  },
  (table) => ({
    submissionIdx: index('mkt_lp_consent_submission_idx').on(table.tenantId, table.branchId, table.formSubmissionId),
    mobileIdx: index('mkt_lp_consent_mobile_idx').on(table.tenantId, table.mobileNumber),
    capturedIdx: index('mkt_lp_consent_captured_idx').on(table.tenantId, table.consentCapturedAt),
  }),
);
