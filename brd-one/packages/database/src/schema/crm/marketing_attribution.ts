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

import { auditColumns } from '../_base.js';
import { leads } from './leads.js';

export const landingPages = pgTable(
  'landing_pages',
  {
    ...auditColumns(),
    pageCode: varchar('page_code', { length: 80 }).notNull(),
    slug: varchar('slug', { length: 140 }).notNull(),
    title: varchar('title', { length: 180 }).notNull(),
    campaignId: uuid('campaign_id'),
    primaryModelCode: varchar('primary_model_code', { length: 80 }),
    channel: varchar('channel', { length: 60 }).notNull(),
    locale: varchar('locale', { length: 20 }).default('en-IN').notNull(),
    publishedUrl: text('published_url').notNull(),
    formSchema: jsonb('form_schema').$type<Record<string, unknown>>().default({}).notNull(),
    seoMetadata: jsonb('seo_metadata').$type<Record<string, unknown>>().default({}).notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_landing_page_code_uidx').on(table.tenantId, table.pageCode),
    slugIdx: uniqueIndex('crm_landing_page_slug_uidx').on(table.tenantId, table.slug),
    campaignIdx: index('crm_landing_page_campaign_idx').on(table.tenantId, table.campaignId),
    statusIdx: index('crm_landing_page_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const formSubmissions = pgTable(
  'form_submissions',
  {
    ...auditColumns(),
    submissionNumber: varchar('submission_number', { length: 80 }).notNull(),
    landingPageId: uuid('landing_page_id').references(() => landingPages.id),
    leadId: uuid('lead_id').references(() => leads.id),
    formType: varchar('form_type', { length: 60 }).notNull(),
    fullName: varchar('full_name', { length: 180 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    email: varchar('email', { length: 180 }),
    city: varchar('city', { length: 100 }),
    modelCode: varchar('model_code', { length: 80 }),
    consentCaptured: boolean('consent_captured').default(true).notNull(),
    ipAddress: varchar('ip_address', { length: 64 }),
    userAgent: text('user_agent'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }).defaultNow().notNull(),
    rawPayload: jsonb('raw_payload').$type<Record<string, unknown>>().default({}).notNull(),
    status: varchar('status', { length: 40 }).default('received').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_form_sub_no_uidx').on(table.tenantId, table.submissionNumber),
    pageIdx: index('crm_form_sub_page_idx').on(table.tenantId, table.landingPageId, table.submittedAt),
    leadIdx: index('crm_form_sub_lead_idx').on(table.tenantId, table.leadId),
    phoneIdx: index('crm_form_sub_phone_idx').on(table.tenantId, table.mobileNumber),
    statusIdx: index('crm_form_sub_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const adClicks = pgTable(
  'ad_clicks',
  {
    ...auditColumns(),
    clickId: varchar('click_id', { length: 160 }).notNull(),
    platform: varchar('platform', { length: 60 }).notNull(),
    adAccountId: uuid('ad_account_id'),
    campaignExternalId: varchar('campaign_external_id', { length: 160 }),
    adSetExternalId: varchar('ad_set_external_id', { length: 160 }),
    adExternalId: varchar('ad_external_id', { length: 160 }),
    keyword: varchar('keyword', { length: 180 }),
    matchType: varchar('match_type', { length: 40 }),
    gclid: varchar('gclid', { length: 240 }),
    fbclid: varchar('fbclid', { length: 240 }),
    landingPageId: uuid('landing_page_id').references(() => landingPages.id),
    clickedAt: timestamp('clicked_at', { withTimezone: true }).notNull(),
    costAmount: numeric('cost_amount', { precision: 14, scale: 4 }).default('0').notNull(),
    attributionMetadata: jsonb('attribution_metadata').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    clickIdx: uniqueIndex('crm_ad_click_id_uidx').on(table.tenantId, table.platform, table.clickId),
    platformIdx: index('crm_ad_click_platform_idx').on(table.tenantId, table.platform, table.clickedAt),
    landingIdx: index('crm_ad_click_landing_idx').on(table.tenantId, table.landingPageId),
    campaignIdx: index('crm_ad_click_campaign_idx').on(table.tenantId, table.campaignExternalId),
  }),
);

export const attributionPaths = pgTable(
  'attribution_paths',
  {
    ...auditColumns(),
    leadId: uuid('lead_id')
      .notNull()
      .references(() => leads.id),
    pathNumber: varchar('path_number', { length: 80 }).notNull(),
    firstTouchSource: varchar('first_touch_source', { length: 80 }),
    lastTouchSource: varchar('last_touch_source', { length: 80 }),
    conversionTouchpointId: uuid('conversion_touchpoint_id'),
    attributionModel: varchar('attribution_model', { length: 60 }).default('last_touch').notNull(),
    touchpointCount: integer('touchpoint_count').default(1).notNull(),
    conversionValue: numeric('conversion_value', { precision: 14, scale: 2 }).default('0').notNull(),
    convertedAt: timestamp('converted_at', { withTimezone: true }),
    pathData: jsonb('path_data').$type<Record<string, unknown>[]>().default([]).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_attr_path_no_uidx').on(table.tenantId, table.pathNumber),
    leadIdx: index('crm_attr_path_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    sourceIdx: index('crm_attr_path_source_idx').on(table.tenantId, table.firstTouchSource, table.lastTouchSource),
    statusIdx: index('crm_attr_path_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const referralPartners = pgTable(
  'referral_partners',
  {
    ...auditColumns(),
    partnerCode: varchar('partner_code', { length: 80 }).notNull(),
    partnerName: varchar('partner_name', { length: 180 }).notNull(),
    partnerType: varchar('partner_type', { length: 60 }).notNull(),
    contactName: varchar('contact_name', { length: 160 }),
    mobileNumber: varchar('mobile_number', { length: 24 }),
    email: varchar('email', { length: 180 }),
    gstin: varchar('gstin', { length: 15 }),
    payoutModel: varchar('payout_model', { length: 60 }).default('per_retail').notNull(),
    payoutRate: numeric('payout_rate', { precision: 10, scale: 2 }).default('0').notNull(),
    contractStartDate: date('contract_start_date'),
    contractEndDate: date('contract_end_date'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_ref_partner_code_uidx').on(table.tenantId, table.partnerCode),
    typeIdx: index('crm_ref_partner_type_idx').on(table.tenantId, table.partnerType, table.status),
    phoneIdx: index('crm_ref_partner_phone_idx').on(table.tenantId, table.mobileNumber),
    statusIdx: index('crm_ref_partner_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const corporateAccounts = pgTable(
  'corporate_accounts',
  {
    ...auditColumns(),
    accountCode: varchar('account_code', { length: 80 }).notNull(),
    accountName: varchar('account_name', { length: 200 }).notNull(),
    accountType: varchar('account_type', { length: 60 }).default('corporate').notNull(),
    industry: varchar('industry', { length: 100 }),
    gstin: varchar('gstin', { length: 15 }),
    pan: varchar('pan', { length: 10 }),
    billingAddress: text('billing_address'),
    fleetSize: integer('fleet_size').default(0).notNull(),
    relationshipOwnerId: uuid('relationship_owner_id'),
    creditLimit: numeric('credit_limit', { precision: 14, scale: 2 }).default('0').notNull(),
    paymentTermsDays: integer('payment_terms_days').default(0).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_corp_acct_code_uidx').on(table.tenantId, table.accountCode),
    gstinIdx: index('crm_corp_acct_gstin_idx').on(table.tenantId, table.gstin),
    ownerIdx: index('crm_corp_acct_owner_idx').on(table.tenantId, table.relationshipOwnerId),
    statusIdx: index('crm_corp_acct_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const eventCampaigns = pgTable(
  'event_campaigns',
  {
    ...auditColumns(),
    campaignCode: varchar('campaign_code', { length: 80 }).notNull(),
    campaignName: varchar('campaign_name', { length: 180 }).notNull(),
    eventType: varchar('event_type', { length: 60 }).notNull(),
    venueName: varchar('venue_name', { length: 180 }),
    venueAddress: text('venue_address'),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
    capacity: integer('capacity').default(0).notNull(),
    budgetAmount: numeric('budget_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    targetLeads: integer('target_leads').default(0).notNull(),
    ownerUserId: uuid('owner_user_id'),
    status: varchar('status', { length: 40 }).default('planned').notNull(),
    campaignMetadata: jsonb('campaign_metadata').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_event_campaign_code_uidx').on(table.tenantId, table.campaignCode),
    datesIdx: index('crm_event_campaign_dates_idx').on(table.tenantId, table.startsAt, table.endsAt),
    ownerIdx: index('crm_event_campaign_owner_idx').on(table.tenantId, table.ownerUserId),
    statusIdx: index('crm_event_campaign_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const eventRegistrations = pgTable(
  'event_registrations',
  {
    ...auditColumns(),
    registrationNumber: varchar('registration_number', { length: 80 }).notNull(),
    eventCampaignId: uuid('event_campaign_id')
      .notNull()
      .references(() => eventCampaigns.id),
    leadId: uuid('lead_id').references(() => leads.id),
    customerId: uuid('customer_id'),
    attendeeName: varchar('attendee_name', { length: 180 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    email: varchar('email', { length: 180 }),
    attendeeCount: integer('attendee_count').default(1).notNull(),
    checkInAt: timestamp('check_in_at', { withTimezone: true }),
    sourceChannel: varchar('source_channel', { length: 60 }),
    assignedTo: uuid('assigned_to'),
    status: varchar('status', { length: 40 }).default('registered').notNull(),
    preferences: jsonb('preferences').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_event_reg_no_uidx').on(table.tenantId, table.registrationNumber),
    eventIdx: index('crm_event_reg_event_idx').on(table.tenantId, table.eventCampaignId, table.status),
    leadIdx: index('crm_event_reg_lead_idx').on(table.tenantId, table.leadId),
    phoneIdx: index('crm_event_reg_phone_idx').on(table.tenantId, table.mobileNumber),
  }),
);
