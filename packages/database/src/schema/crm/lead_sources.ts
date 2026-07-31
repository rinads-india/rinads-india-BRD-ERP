import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';

export const leadSourceChannels = pgTable(
  'lead_source_channels',
  {
    ...auditColumns(),
    code: varchar('code', { length: 40 }).notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    parentChannelId: uuid('parent_channel_id'),
    channelType: varchar('channel_type', { length: 40 }).notNull(),
    isDigital: boolean('is_digital').default(false).notNull(),
    isOemManaged: boolean('is_oem_managed').default(false).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_lsc_code_uidx').on(table.tenantId, table.branchId, table.code),
    typeIdx: index('crm_lsc_type_idx').on(table.tenantId, table.branchId, table.channelType),
    activeIdx: index('crm_lsc_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.deletedAt,
    ),
  }),
);

export const leadSources = pgTable(
  'lead_sources',
  {
    ...auditColumns(),
    channelId: uuid('channel_id').references(() => leadSourceChannels.id),
    code: varchar('code', { length: 50 }).notNull(),
    name: varchar('name', { length: 160 }).notNull(),
    sourceType: varchar('source_type', { length: 50 }).notNull(),
    providerName: varchar('provider_name', { length: 120 }),
    oemProgramCode: varchar('oem_program_code', { length: 80 }),
    dealerPortalRef: varchar('dealer_portal_ref', { length: 120 }),
    defaultPriority: integer('default_priority').default(3).notNull(),
    defaultSlaMinutes: integer('default_sla_minutes').default(30).notNull(),
    captureMedium: varchar('capture_medium', { length: 40 }).notNull(),
    costCenterCode: varchar('cost_center_code', { length: 60 }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_ls_code_uidx').on(table.tenantId, table.branchId, table.code),
    channelIdx: index('crm_ls_channel_idx').on(table.tenantId, table.branchId, table.channelId),
    sourceTypeIdx: index('crm_ls_type_idx').on(table.tenantId, table.branchId, table.sourceType),
    activeIdx: index('crm_ls_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.deletedAt,
    ),
  }),
);

export const utmCampaigns = pgTable(
  'utm_campaigns',
  {
    ...auditColumns(),
    leadSourceId: uuid('lead_source_id').references(() => leadSources.id),
    campaignCode: varchar('campaign_code', { length: 80 }).notNull(),
    campaignName: varchar('campaign_name', { length: 180 }).notNull(),
    utmSource: varchar('utm_source', { length: 120 }).notNull(),
    utmMedium: varchar('utm_medium', { length: 120 }),
    utmCampaign: varchar('utm_campaign', { length: 180 }).notNull(),
    utmTerm: varchar('utm_term', { length: 180 }),
    utmContent: varchar('utm_content', { length: 180 }),
    oemCampaignId: varchar('oem_campaign_id', { length: 120 }),
    budgetAmount: integer('budget_amount'),
    startDate: date('start_date'),
    endDate: date('end_date'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    targetingRules: jsonb('targeting_rules').$type<Record<string, unknown>>(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_utm_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.campaignCode,
    ),
    sourceIdx: index('crm_utm_source_idx').on(
      table.tenantId,
      table.branchId,
      table.utmSource,
      table.utmMedium,
    ),
    statusIdx: index('crm_utm_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
  }),
);

export const campaignTouchpoints = pgTable(
  'campaign_touchpoints',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id').references(() => utmCampaigns.id),
    leadSourceId: uuid('lead_source_id').references(() => leadSources.id),
    externalVisitorId: varchar('external_visitor_id', { length: 160 }),
    sessionId: varchar('session_id', { length: 160 }),
    touchpointType: varchar('touchpoint_type', { length: 50 }).notNull(),
    touchpointAt: timestamp('touchpoint_at', { withTimezone: true }).notNull(),
    landingPageUrl: text('landing_page_url'),
    referrerUrl: text('referrer_url'),
    deviceType: varchar('device_type', { length: 40 }),
    geoCity: varchar('geo_city', { length: 100 }),
    ipAddress: varchar('ip_address', { length: 80 }),
    userAgent: text('user_agent'),
    attributionWeight: integer('attribution_weight').default(100).notNull(),
  },
  (table) => ({
    campaignIdx: index('crm_ct_campaign_idx').on(table.tenantId, table.branchId, table.campaignId),
    visitorIdx: index('crm_ct_visitor_idx').on(
      table.tenantId,
      table.branchId,
      table.externalVisitorId,
    ),
    touchedAtIdx: index('crm_ct_time_idx').on(table.tenantId, table.branchId, table.touchpointAt),
  }),
);
