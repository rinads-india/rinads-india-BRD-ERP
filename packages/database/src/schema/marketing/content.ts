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

export const contentPieces = pgTable(
  'content_pieces',
  {
    ...auditColumns(),
    contentCode: varchar('content_code', { length: 64 }).notNull(),
    title: varchar('title', { length: 220 }).notNull(),
    contentType: varchar('content_type', { length: 64 }).notNull(),
    brandCode: varchar('brand_code', { length: 32 }).default('MSIL').notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    modelCode: varchar('model_code', { length: 80 }),
    languageCode: varchar('language_code', { length: 12 }).default('en-IN').notNull(),
    ownerUserId: uuid('owner_user_id').notNull(),
    assetId: uuid('asset_id'),
    bodyMarkdown: text('body_markdown'),
    seoTitle: varchar('seo_title', { length: 220 }),
    seoDescription: text('seo_description'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_content_pieces_code_uq').on(table.tenantId, table.branchId, table.contentCode),
    typeIdx: index('mkt_content_pieces_type_idx').on(table.tenantId, table.contentType, table.status),
    ownerIdx: index('mkt_content_pieces_owner_idx').on(table.tenantId, table.ownerUserId),
  }),
);

export const contentCalendars = pgTable(
  'content_calendars',
  {
    ...auditColumns(),
    calendarCode: varchar('calendar_code', { length: 64 }).notNull(),
    calendarName: varchar('calendar_name', { length: 160 }).notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    monthCode: varchar('month_code', { length: 16 }).notNull(),
    channelType: varchar('channel_type', { length: 48 }).notNull(),
    ownerUserId: uuid('owner_user_id').notNull(),
    plannedPosts: integer('planned_posts').default(0).notNull(),
    publishedPosts: integer('published_posts').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_content_calendars_code_uq').on(table.tenantId, table.branchId, table.calendarCode),
    periodIdx: index('mkt_content_calendars_period_idx').on(table.tenantId, table.fiscalYear, table.monthCode),
    channelIdx: index('mkt_content_calendars_channel_idx').on(table.tenantId, table.channelType, table.status),
  }),
);

export const contentApprovals = pgTable(
  'content_approvals',
  {
    ...auditColumns(),
    contentPieceId: uuid('content_piece_id').notNull().references(() => contentPieces.id),
    approvalStage: varchar('approval_stage', { length: 64 }).notNull(),
    approverUserId: uuid('approver_user_id'),
    approverRole: varchar('approver_role', { length: 80 }).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    contentIdx: index('mkt_content_approvals_content_idx').on(table.tenantId, table.branchId, table.contentPieceId),
    approverIdx: index('mkt_content_approvals_approver_idx').on(table.tenantId, table.approverUserId, table.status),
    requestedIdx: index('mkt_content_approvals_requested_idx').on(table.tenantId, table.requestedAt),
  }),
);

export const socialPosts = pgTable(
  'social_posts',
  {
    ...auditColumns(),
    contentPieceId: uuid('content_piece_id').references(() => contentPieces.id),
    calendarId: uuid('calendar_id').references(() => contentCalendars.id),
    postCode: varchar('post_code', { length: 64 }).notNull(),
    platform: varchar('platform', { length: 48 }).notNull(),
    platformPostId: varchar('platform_post_id', { length: 120 }),
    postCaption: text('post_caption').notNull(),
    destinationUrl: text('destination_url'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    publishedBy: uuid('published_by'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_social_posts_code_uq').on(table.tenantId, table.branchId, table.postCode),
    platformIdx: index('mkt_social_posts_platform_idx').on(table.tenantId, table.platform, table.status),
    scheduleIdx: index('mkt_social_posts_schedule_idx').on(table.tenantId, table.scheduledAt),
  }),
);

export const socialPostMetrics = pgTable(
  'social_post_metrics',
  {
    ...auditColumns(),
    socialPostId: uuid('social_post_id').notNull().references(() => socialPosts.id),
    metricDate: date('metric_date').notNull(),
    impressions: integer('impressions').default(0).notNull(),
    reach: integer('reach').default(0).notNull(),
    likes: integer('likes').default(0).notNull(),
    comments: integer('comments').default(0).notNull(),
    shares: integer('shares').default(0).notNull(),
    saves: integer('saves').default(0).notNull(),
    clicks: integer('clicks').default(0).notNull(),
    leads: integer('leads').default(0).notNull(),
    engagementRate: rate('engagement_rate'),
    status: varchar('status', { length: 32 }).default('final').notNull(),
  },
  (table) => ({
    metricUq: uniqueIndex('mkt_social_metrics_date_uq').on(table.tenantId, table.branchId, table.socialPostId, table.metricDate),
    postIdx: index('mkt_social_metrics_post_idx').on(table.tenantId, table.branchId, table.socialPostId),
    dateIdx: index('mkt_social_metrics_date_idx').on(table.tenantId, table.metricDate),
  }),
);

export const emailTemplates = pgTable(
  'email_templates',
  {
    ...auditColumns(),
    templateCode: varchar('template_code', { length: 64 }).notNull(),
    templateName: varchar('template_name', { length: 160 }).notNull(),
    templateType: varchar('template_type', { length: 64 }).notNull(),
    subjectLine: varchar('subject_line', { length: 240 }).notNull(),
    preheaderText: varchar('preheader_text', { length: 240 }),
    htmlBody: text('html_body').notNull(),
    textBody: text('text_body'),
    senderName: varchar('sender_name', { length: 120 }).default('BRD NEXA').notNull(),
    senderEmail: varchar('sender_email', { length: 180 }).notNull(),
    isTransactional: boolean('is_transactional').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_email_templates_code_uq').on(table.tenantId, table.branchId, table.templateCode),
    typeIdx: index('mkt_email_templates_type_idx').on(table.tenantId, table.templateType, table.status),
  }),
);

export const emailCampaigns = pgTable(
  'email_campaigns',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id'),
    emailTemplateId: uuid('email_template_id').notNull().references(() => emailTemplates.id),
    emailCampaignCode: varchar('email_campaign_code', { length: 64 }).notNull(),
    emailCampaignName: varchar('email_campaign_name', { length: 180 }).notNull(),
    audienceId: uuid('audience_id'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    targetCount: integer('target_count').default(0).notNull(),
    sentCount: integer('sent_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_email_campaigns_code_uq').on(table.tenantId, table.branchId, table.emailCampaignCode),
    templateIdx: index('mkt_email_campaigns_template_idx').on(table.tenantId, table.emailTemplateId),
    scheduleIdx: index('mkt_email_campaigns_schedule_idx').on(table.tenantId, table.scheduledAt),
  }),
);

export const emailSends = pgTable(
  'email_sends',
  {
    ...auditColumns(),
    emailCampaignId: uuid('email_campaign_id').notNull().references(() => emailCampaigns.id),
    recipientEmail: varchar('recipient_email', { length: 180 }).notNull(),
    recipientName: varchar('recipient_name', { length: 160 }),
    leadId: uuid('lead_id'),
    providerMessageId: varchar('provider_message_id', { length: 160 }),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    openedAt: timestamp('opened_at', { withTimezone: true }),
    clickedAt: timestamp('clicked_at', { withTimezone: true }),
    bouncedAt: timestamp('bounced_at', { withTimezone: true }),
    unsubscribeAt: timestamp('unsubscribe_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('queued').notNull(),
  },
  (table) => ({
    campaignIdx: index('mkt_email_sends_campaign_idx').on(table.tenantId, table.branchId, table.emailCampaignId),
    recipientIdx: index('mkt_email_sends_recipient_idx').on(table.tenantId, table.recipientEmail),
    statusIdx: index('mkt_email_sends_status_idx').on(table.tenantId, table.status, table.sentAt),
  }),
);

export const smsCampaigns = pgTable(
  'sms_campaigns',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id'),
    smsCampaignCode: varchar('sms_campaign_code', { length: 64 }).notNull(),
    smsCampaignName: varchar('sms_campaign_name', { length: 180 }).notNull(),
    dltTemplateId: varchar('dlt_template_id', { length: 120 }).notNull(),
    senderId: varchar('sender_id', { length: 16 }).notNull(),
    messageBody: text('message_body').notNull(),
    audienceId: uuid('audience_id'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    targetCount: integer('target_count').default(0).notNull(),
    sentCount: integer('sent_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_sms_campaigns_code_uq').on(table.tenantId, table.branchId, table.smsCampaignCode),
    templateIdx: index('mkt_sms_campaigns_template_idx').on(table.tenantId, table.dltTemplateId),
    scheduleIdx: index('mkt_sms_campaigns_schedule_idx').on(table.tenantId, table.scheduledAt),
  }),
);

export const smsSends = pgTable(
  'sms_sends',
  {
    ...auditColumns(),
    smsCampaignId: uuid('sms_campaign_id').notNull().references(() => smsCampaigns.id),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    leadId: uuid('lead_id'),
    providerMessageId: varchar('provider_message_id', { length: 160 }),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    failedAt: timestamp('failed_at', { withTimezone: true }),
    failureReason: text('failure_reason'),
    status: varchar('status', { length: 32 }).default('queued').notNull(),
  },
  (table) => ({
    campaignIdx: index('mkt_sms_sends_campaign_idx').on(table.tenantId, table.branchId, table.smsCampaignId),
    mobileIdx: index('mkt_sms_sends_mobile_idx').on(table.tenantId, table.mobileNumber),
    statusIdx: index('mkt_sms_sends_status_idx').on(table.tenantId, table.status, table.sentAt),
  }),
);

export const whatsappTemplates = pgTable(
  'whatsapp_templates',
  {
    ...auditColumns(),
    templateCode: varchar('template_code', { length: 64 }).notNull(),
    providerTemplateId: varchar('provider_template_id', { length: 120 }).notNull(),
    templateName: varchar('template_name', { length: 160 }).notNull(),
    category: varchar('category', { length: 64 }).notNull(),
    languageCode: varchar('language_code', { length: 12 }).default('en').notNull(),
    bodyText: text('body_text').notNull(),
    buttonConfig: jsonRecord('button_config'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('pending_approval').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_whatsapp_templates_code_uq').on(table.tenantId, table.branchId, table.templateCode),
    providerUq: uniqueIndex('mkt_whatsapp_templates_provider_uq').on(table.tenantId, table.providerTemplateId),
    categoryIdx: index('mkt_whatsapp_templates_category_idx').on(table.tenantId, table.category, table.status),
  }),
);

export const whatsappBroadcasts = pgTable(
  'whatsapp_broadcasts',
  {
    ...auditColumns(),
    campaignId: uuid('campaign_id'),
    whatsappTemplateId: uuid('whatsapp_template_id').notNull().references(() => whatsappTemplates.id),
    broadcastCode: varchar('broadcast_code', { length: 64 }).notNull(),
    broadcastName: varchar('broadcast_name', { length: 180 }).notNull(),
    audienceId: uuid('audience_id'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    targetCount: integer('target_count').default(0).notNull(),
    sentCount: integer('sent_count').default(0).notNull(),
    deliveredCount: integer('delivered_count').default(0).notNull(),
    repliedCount: integer('replied_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_whatsapp_broadcasts_code_uq').on(table.tenantId, table.branchId, table.broadcastCode),
    templateIdx: index('mkt_whatsapp_broadcasts_template_idx').on(table.tenantId, table.whatsappTemplateId),
    scheduleIdx: index('mkt_whatsapp_broadcasts_schedule_idx').on(table.tenantId, table.scheduledAt),
  }),
);

export const contentLibraries = pgTable(
  'content_libraries',
  {
    ...auditColumns(),
    libraryCode: varchar('library_code', { length: 64 }).notNull(),
    libraryName: varchar('library_name', { length: 160 }).notNull(),
    libraryType: varchar('library_type', { length: 64 }).notNull(),
    ownerTeamId: uuid('owner_team_id'),
    accessPolicy: jsonRecord('access_policy'),
    retentionDays: integer('retention_days').default(365).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_content_libraries_code_uq').on(table.tenantId, table.branchId, table.libraryCode),
    typeIdx: index('mkt_content_libraries_type_idx').on(table.tenantId, table.libraryType, table.status),
  }),
);

export const contentTags = pgTable(
  'content_tags',
  {
    ...auditColumns(),
    tagCode: varchar('tag_code', { length: 64 }).notNull(),
    tagName: varchar('tag_name', { length: 120 }).notNull(),
    tagGroup: varchar('tag_group', { length: 80 }).notNull(),
    colorHex: varchar('color_hex', { length: 12 }),
    sortOrder: integer('sort_order').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_content_tags_code_uq').on(table.tenantId, table.branchId, table.tagCode),
    groupIdx: index('mkt_content_tags_group_idx').on(table.tenantId, table.tagGroup, table.status),
  }),
);

export const contentTagLinks = pgTable(
  'content_tag_links',
  {
    ...auditColumns(),
    contentPieceId: uuid('content_piece_id').notNull().references(() => contentPieces.id),
    contentTagId: uuid('content_tag_id').notNull().references(() => contentTags.id),
    taggedBy: uuid('tagged_by').notNull(),
    taggedAt: timestamp('tagged_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    linkUq: uniqueIndex('mkt_content_tag_links_uq').on(table.tenantId, table.branchId, table.contentPieceId, table.contentTagId),
    contentIdx: index('mkt_content_tag_links_content_idx').on(table.tenantId, table.contentPieceId),
    tagIdx: index('mkt_content_tag_links_tag_idx').on(table.tenantId, table.contentTagId),
  }),
);

export const creativeBriefs = pgTable(
  'creative_briefs',
  {
    ...auditColumns(),
    briefCode: varchar('brief_code', { length: 64 }).notNull(),
    briefName: varchar('brief_name', { length: 180 }).notNull(),
    campaignId: uuid('campaign_id'),
    requestedBy: uuid('requested_by').notNull(),
    assignedDesignerId: uuid('assigned_designer_id'),
    dueAt: timestamp('due_at', { withTimezone: true }).notNull(),
    targetAudience: text('target_audience').notNull(),
    keyMessage: text('key_message').notNull(),
    deliverables: jsonRecord('deliverables'),
    estimatedCost: money('estimated_cost'),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_creative_briefs_code_uq').on(table.tenantId, table.branchId, table.briefCode),
    campaignIdx: index('mkt_creative_briefs_campaign_idx').on(table.tenantId, table.campaignId),
    designerIdx: index('mkt_creative_briefs_designer_idx').on(table.tenantId, table.assignedDesignerId, table.status),
    dueIdx: index('mkt_creative_briefs_due_idx').on(table.tenantId, table.dueAt),
  }),
);

export const influencerPartners = pgTable(
  'influencer_partners',
  {
    ...auditColumns(),
    partnerCode: varchar('partner_code', { length: 64 }).notNull(),
    partnerName: varchar('partner_name', { length: 160 }).notNull(),
    primaryPlatform: varchar('primary_platform', { length: 48 }).notNull(),
    handle: varchar('handle', { length: 120 }).notNull(),
    city: varchar('city', { length: 80 }),
    followerCount: integer('follower_count').default(0).notNull(),
    averageEngagementRate: rate('average_engagement_rate'),
    commercialRate: money('commercial_rate'),
    gstin: varchar('gstin', { length: 24 }),
    contactPhone: varchar('contact_phone', { length: 24 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_influencer_partners_code_uq').on(table.tenantId, table.branchId, table.partnerCode),
    handleIdx: index('mkt_influencer_partners_handle_idx').on(table.tenantId, table.primaryPlatform, table.handle),
    cityIdx: index('mkt_influencer_partners_city_idx').on(table.tenantId, table.city),
  }),
);

export const influencerPosts = pgTable(
  'influencer_posts',
  {
    ...auditColumns(),
    influencerPartnerId: uuid('influencer_partner_id').notNull().references(() => influencerPartners.id),
    campaignId: uuid('campaign_id'),
    postCode: varchar('post_code', { length: 64 }).notNull(),
    platform: varchar('platform', { length: 48 }).notNull(),
    platformPostUrl: text('platform_post_url'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    agreedFee: money('agreed_fee'),
    impressions: integer('impressions').default(0).notNull(),
    leadsAttributed: integer('leads_attributed').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_influencer_posts_code_uq').on(table.tenantId, table.branchId, table.postCode),
    partnerIdx: index('mkt_influencer_posts_partner_idx').on(table.tenantId, table.branchId, table.influencerPartnerId),
    campaignIdx: index('mkt_influencer_posts_campaign_idx').on(table.tenantId, table.campaignId),
  }),
);
