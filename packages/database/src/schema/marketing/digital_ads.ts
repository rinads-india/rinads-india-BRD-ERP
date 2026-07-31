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
const metric = (name: string) => numeric(name, { precision: 12, scale: 4 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const adAccounts = pgTable(
  'ad_accounts',
  {
    ...auditColumns(),
    accountCode: varchar('account_code', { length: 64 }).notNull(),
    platform: varchar('platform', { length: 48 }).notNull(),
    platformAccountId: varchar('platform_account_id', { length: 120 }).notNull(),
    accountName: varchar('account_name', { length: 180 }).notNull(),
    businessManagerId: varchar('business_manager_id', { length: 120 }),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    timezone: varchar('timezone', { length: 80 }).default('Asia/Kolkata').notNull(),
    ownerUserId: uuid('owner_user_id').notNull(),
    lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_ad_accounts_code_uq').on(table.tenantId, table.branchId, table.accountCode),
    platformUq: uniqueIndex('mkt_ad_accounts_platform_uq').on(table.tenantId, table.platform, table.platformAccountId),
    statusIdx: index('mkt_ad_accounts_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const adCampaigns = pgTable(
  'ad_campaigns',
  {
    ...auditColumns(),
    adAccountId: uuid('ad_account_id').notNull().references(() => adAccounts.id),
    campaignId: uuid('campaign_id'),
    platformCampaignId: varchar('platform_campaign_id', { length: 120 }).notNull(),
    adCampaignName: varchar('ad_campaign_name', { length: 180 }).notNull(),
    objective: varchar('objective', { length: 80 }).notNull(),
    buyingType: varchar('buying_type', { length: 48 }),
    dailyBudget: money('daily_budget'),
    lifetimeBudget: money('lifetime_budget'),
    startsAt: timestamp('starts_at', { withTimezone: true }),
    endsAt: timestamp('ends_at', { withTimezone: true }),
    platformStatus: varchar('platform_status', { length: 48 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    platformUq: uniqueIndex('mkt_ad_campaigns_platform_uq').on(table.tenantId, table.adAccountId, table.platformCampaignId),
    accountIdx: index('mkt_ad_campaigns_account_idx').on(table.tenantId, table.branchId, table.adAccountId),
    campaignIdx: index('mkt_ad_campaigns_campaign_idx').on(table.tenantId, table.campaignId),
    statusIdx: index('mkt_ad_campaigns_status_idx').on(table.tenantId, table.platformStatus),
  }),
);

export const adAdsets = pgTable(
  'ad_adsets',
  {
    ...auditColumns(),
    adCampaignId: uuid('ad_campaign_id').notNull().references(() => adCampaigns.id),
    platformAdsetId: varchar('platform_adset_id', { length: 120 }).notNull(),
    adsetName: varchar('adset_name', { length: 180 }).notNull(),
    audienceName: varchar('audience_name', { length: 160 }),
    optimizationGoal: varchar('optimization_goal', { length: 80 }).notNull(),
    billingEvent: varchar('billing_event', { length: 80 }),
    bidStrategy: varchar('bid_strategy', { length: 80 }),
    dailyBudget: money('daily_budget'),
    startsAt: timestamp('starts_at', { withTimezone: true }),
    endsAt: timestamp('ends_at', { withTimezone: true }),
    platformStatus: varchar('platform_status', { length: 48 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    platformUq: uniqueIndex('mkt_ad_adsets_platform_uq').on(table.tenantId, table.adCampaignId, table.platformAdsetId),
    campaignIdx: index('mkt_ad_adsets_campaign_idx').on(table.tenantId, table.branchId, table.adCampaignId),
    statusIdx: index('mkt_ad_adsets_status_idx').on(table.tenantId, table.platformStatus),
  }),
);

export const adCreatives = pgTable(
  'ad_creatives',
  {
    ...auditColumns(),
    adAdsetId: uuid('ad_adset_id').notNull().references(() => adAdsets.id),
    campaignAssetId: uuid('campaign_asset_id'),
    platformCreativeId: varchar('platform_creative_id', { length: 120 }).notNull(),
    creativeName: varchar('creative_name', { length: 180 }).notNull(),
    creativeType: varchar('creative_type', { length: 48 }).notNull(),
    headline: varchar('headline', { length: 240 }),
    primaryText: text('primary_text'),
    callToAction: varchar('call_to_action', { length: 80 }),
    destinationUrl: text('destination_url'),
    reviewStatus: varchar('review_status', { length: 48 }).default('pending').notNull(),
    platformStatus: varchar('platform_status', { length: 48 }).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    platformUq: uniqueIndex('mkt_ad_creatives_platform_uq').on(table.tenantId, table.adAdsetId, table.platformCreativeId),
    adsetIdx: index('mkt_ad_creatives_adset_idx').on(table.tenantId, table.branchId, table.adAdsetId),
    assetIdx: index('mkt_ad_creatives_asset_idx').on(table.tenantId, table.campaignAssetId),
    reviewIdx: index('mkt_ad_creatives_review_idx').on(table.tenantId, table.reviewStatus),
  }),
);

export const adInsightsDaily = pgTable(
  'ad_insights_daily',
  {
    ...auditColumns(),
    insightDate: date('insight_date').notNull(),
    adAccountId: uuid('ad_account_id').notNull().references(() => adAccounts.id),
    adCampaignId: uuid('ad_campaign_id').references(() => adCampaigns.id),
    adAdsetId: uuid('ad_adset_id').references(() => adAdsets.id),
    adCreativeId: uuid('ad_creative_id').references(() => adCreatives.id),
    impressions: integer('impressions').default(0).notNull(),
    reach: integer('reach').default(0).notNull(),
    clicks: integer('clicks').default(0).notNull(),
    leads: integer('leads').default(0).notNull(),
    spendAmount: money('spend_amount'),
    cpcAmount: money('cpc_amount'),
    cplAmount: money('cpl_amount'),
    ctrPercent: metric('ctr_percent'),
    rawMetrics: jsonRecord('raw_metrics'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_ad_insights_daily_uq').on(table.tenantId, table.branchId, table.insightDate, table.adAccountId, table.adCampaignId, table.adAdsetId, table.adCreativeId),
    accountIdx: index('mkt_ad_insights_account_idx').on(table.tenantId, table.adAccountId, table.insightDate),
    campaignIdx: index('mkt_ad_insights_campaign_idx').on(table.tenantId, table.adCampaignId),
  }),
);

export const utmTemplates = pgTable(
  'utm_templates',
  {
    ...auditColumns(),
    templateCode: varchar('template_code', { length: 64 }).notNull(),
    templateName: varchar('template_name', { length: 160 }).notNull(),
    channelType: varchar('channel_type', { length: 48 }).notNull(),
    sourcePattern: varchar('source_pattern', { length: 160 }).notNull(),
    mediumPattern: varchar('medium_pattern', { length: 160 }).notNull(),
    campaignPattern: varchar('campaign_pattern', { length: 240 }).notNull(),
    contentPattern: varchar('content_pattern', { length: 240 }),
    termPattern: varchar('term_pattern', { length: 240 }),
    landingPageId: uuid('landing_page_id'),
    isDefault: boolean('is_default').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_utm_templates_code_uq').on(table.tenantId, table.branchId, table.templateCode),
    channelIdx: index('mkt_utm_templates_channel_idx').on(table.tenantId, table.channelType, table.status),
    defaultIdx: index('mkt_utm_templates_default_idx').on(table.tenantId, table.branchId, table.isDefault),
  }),
);

export const adPixels = pgTable(
  'ad_pixels',
  {
    ...auditColumns(),
    adAccountId: uuid('ad_account_id').notNull().references(() => adAccounts.id),
    pixelCode: varchar('pixel_code', { length: 64 }).notNull(),
    platformPixelId: varchar('platform_pixel_id', { length: 120 }).notNull(),
    pixelName: varchar('pixel_name', { length: 160 }).notNull(),
    installedOnDomain: varchar('installed_on_domain', { length: 180 }),
    lastEventAt: timestamp('last_event_at', { withTimezone: true }),
    consentModeEnabled: boolean('consent_mode_enabled').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_ad_pixels_code_uq').on(table.tenantId, table.branchId, table.pixelCode),
    platformUq: uniqueIndex('mkt_ad_pixels_platform_uq').on(table.tenantId, table.adAccountId, table.platformPixelId),
    accountIdx: index('mkt_ad_pixels_account_idx').on(table.tenantId, table.adAccountId, table.status),
  }),
);

export const adConversionsDaily = pgTable(
  'ad_conversions_daily',
  {
    ...auditColumns(),
    conversionDate: date('conversion_date').notNull(),
    adPixelId: uuid('ad_pixel_id').references(() => adPixels.id),
    adCampaignId: uuid('ad_campaign_id').references(() => adCampaigns.id),
    conversionName: varchar('conversion_name', { length: 120 }).notNull(),
    conversionCount: integer('conversion_count').default(0).notNull(),
    attributedLeadCount: integer('attributed_lead_count').default(0).notNull(),
    attributedBookingCount: integer('attributed_booking_count').default(0).notNull(),
    conversionValue: money('conversion_value'),
    rawPayload: jsonRecord('raw_payload'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_ad_conversions_daily_uq').on(table.tenantId, table.branchId, table.conversionDate, table.adCampaignId, table.conversionName),
    pixelIdx: index('mkt_ad_conversions_pixel_idx').on(table.tenantId, table.adPixelId),
    campaignIdx: index('mkt_ad_conversions_campaign_idx').on(table.tenantId, table.adCampaignId),
  }),
);

export const keywordPerformanceDaily = pgTable(
  'keyword_performance_daily',
  {
    ...auditColumns(),
    metricDate: date('metric_date').notNull(),
    adCampaignId: uuid('ad_campaign_id').references(() => adCampaigns.id),
    keywordText: varchar('keyword_text', { length: 240 }).notNull(),
    matchType: varchar('match_type', { length: 48 }).notNull(),
    impressions: integer('impressions').default(0).notNull(),
    clicks: integer('clicks').default(0).notNull(),
    conversions: integer('conversions').default(0).notNull(),
    spendAmount: money('spend_amount'),
    averageCpc: money('average_cpc'),
    qualityScore: metric('quality_score'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_keyword_perf_daily_uq').on(table.tenantId, table.branchId, table.metricDate, table.adCampaignId, table.keywordText),
    campaignIdx: index('mkt_keyword_perf_campaign_idx').on(table.tenantId, table.adCampaignId),
    keywordIdx: index('mkt_keyword_perf_keyword_idx').on(table.tenantId, table.keywordText),
  }),
);

export const audienceSegments = pgTable(
  'audience_segments',
  {
    ...auditColumns(),
    segmentCode: varchar('segment_code', { length: 64 }).notNull(),
    segmentName: varchar('segment_name', { length: 160 }).notNull(),
    platform: varchar('platform', { length: 48 }).notNull(),
    platformAudienceId: varchar('platform_audience_id', { length: 120 }),
    segmentSource: varchar('segment_source', { length: 80 }).notNull(),
    estimatedSize: integer('estimated_size').default(0).notNull(),
    matchRatePercent: metric('match_rate_percent'),
    criteria: jsonRecord('criteria'),
    lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_audience_segments_code_uq').on(table.tenantId, table.branchId, table.segmentCode),
    platformIdx: index('mkt_audience_segments_platform_idx').on(table.tenantId, table.platform, table.status),
    sourceIdx: index('mkt_audience_segments_source_idx').on(table.tenantId, table.segmentSource),
  }),
);
