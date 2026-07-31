import {
  boolean,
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

export const oemIntegrations = pgTable(
  'oem_integrations',
  {
    ...auditColumns(),
    integrationCode: varchar('integration_code', { length: 80 }).notNull(),
    oemBrandId: uuid('oem_brand_id').notNull(),
    channelId: uuid('channel_id'),
    provider: varchar('provider', { length: 80 }).notNull(),
    integrationType: varchar('integration_type', { length: 60 }).notNull(),
    endpointUrl: text('endpoint_url').notNull(),
    authMode: varchar('auth_mode', { length: 40 }).notNull(),
    credentialRef: varchar('credential_ref', { length: 160 }).notNull(),
    apiVersion: varchar('api_version', { length: 40 }),
    dealerCode: varchar('dealer_code', { length: 80 }),
    syncMode: varchar('sync_mode', { length: 40 }).default('scheduled').notNull(),
    lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    configuration: jsonb('configuration').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_oem_int_code_uidx').on(table.tenantId, table.integrationCode),
    oemIdx: index('platform_oem_int_oem_idx').on(table.tenantId, table.oemBrandId, table.channelId),
    providerIdx: index('platform_oem_int_provider_idx').on(table.tenantId, table.provider, table.integrationType),
    statusIdx: index('platform_oem_int_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const whatsappAccounts = pgTable(
  'whatsapp_accounts',
  {
    ...auditColumns(),
    accountCode: varchar('account_code', { length: 80 }).notNull(),
    provider: varchar('provider', { length: 60 }).default('meta').notNull(),
    businessAccountId: varchar('business_account_id', { length: 120 }).notNull(),
    phoneNumberId: varchar('phone_number_id', { length: 120 }).notNull(),
    displayPhoneNumber: varchar('display_phone_number', { length: 30 }).notNull(),
    displayName: varchar('display_name', { length: 120 }).notNull(),
    qualityRating: varchar('quality_rating', { length: 40 }),
    messagingLimitTier: varchar('messaging_limit_tier', { length: 60 }),
    webhookVerifyTokenRef: varchar('webhook_verify_token_ref', { length: 160 }),
    accessTokenRef: varchar('access_token_ref', { length: 160 }).notNull(),
    defaultLanguage: varchar('default_language', { length: 20 }).default('en-IN').notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_wa_acct_code_uidx').on(table.tenantId, table.accountCode),
    phoneIdx: uniqueIndex('platform_wa_acct_phone_uidx').on(table.tenantId, table.phoneNumberId),
    businessIdx: index('platform_wa_acct_business_idx').on(table.tenantId, table.businessAccountId),
    statusIdx: index('platform_wa_acct_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const telephonyTrunks = pgTable(
  'telephony_trunks',
  {
    ...auditColumns(),
    trunkCode: varchar('trunk_code', { length: 80 }).notNull(),
    provider: varchar('provider', { length: 80 }).notNull(),
    trunkType: varchar('trunk_type', { length: 40 }).notNull(),
    pilotNumber: varchar('pilot_number', { length: 30 }).notNull(),
    callerIdNumber: varchar('caller_id_number', { length: 30 }),
    sipDomain: varchar('sip_domain', { length: 180 }),
    authUser: varchar('auth_user', { length: 120 }),
    authSecretRef: varchar('auth_secret_ref', { length: 160 }),
    recordingEnabled: boolean('recording_enabled').default(true).notNull(),
    concurrentCallLimit: integer('concurrent_call_limit').default(10).notNull(),
    failoverTrunkId: uuid('failover_trunk_id'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    routingRules: jsonb('routing_rules').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_tel_trunk_code_uidx').on(table.tenantId, table.trunkCode),
    numberIdx: index('platform_tel_trunk_number_idx').on(table.tenantId, table.pilotNumber),
    providerIdx: index('platform_tel_trunk_provider_idx').on(table.tenantId, table.provider),
    statusIdx: index('platform_tel_trunk_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const metaAdAccounts = pgTable(
  'meta_ad_accounts',
  {
    ...auditColumns(),
    accountCode: varchar('account_code', { length: 80 }).notNull(),
    metaBusinessId: varchar('meta_business_id', { length: 120 }).notNull(),
    adAccountId: varchar('ad_account_id', { length: 120 }).notNull(),
    accountName: varchar('account_name', { length: 180 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('INR').notNull(),
    timezoneName: varchar('timezone_name', { length: 80 }).default('Asia/Kolkata').notNull(),
    accessTokenRef: varchar('access_token_ref', { length: 160 }).notNull(),
    pixelId: varchar('pixel_id', { length: 120 }),
    leadWebhookSubscribed: boolean('lead_webhook_subscribed').default(false).notNull(),
    lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_meta_ad_code_uidx').on(table.tenantId, table.accountCode),
    adAccountIdx: uniqueIndex('platform_meta_ad_acct_uidx').on(table.tenantId, table.adAccountId),
    businessIdx: index('platform_meta_ad_business_idx').on(table.tenantId, table.metaBusinessId),
    statusIdx: index('platform_meta_ad_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const googleAdAccounts = pgTable(
  'google_ad_accounts',
  {
    ...auditColumns(),
    accountCode: varchar('account_code', { length: 80 }).notNull(),
    customerId: varchar('customer_id', { length: 40 }).notNull(),
    managerCustomerId: varchar('manager_customer_id', { length: 40 }),
    accountName: varchar('account_name', { length: 180 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('INR').notNull(),
    timezoneName: varchar('timezone_name', { length: 80 }).default('Asia/Kolkata').notNull(),
    developerTokenRef: varchar('developer_token_ref', { length: 160 }).notNull(),
    refreshTokenRef: varchar('refresh_token_ref', { length: 160 }).notNull(),
    conversionCustomerId: varchar('conversion_customer_id', { length: 40 }),
    lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_google_ad_code_uidx').on(table.tenantId, table.accountCode),
    customerIdx: uniqueIndex('platform_google_ad_customer_uidx').on(table.tenantId, table.customerId),
    managerIdx: index('platform_google_ad_manager_idx').on(table.tenantId, table.managerCustomerId),
    statusIdx: index('platform_google_ad_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const webhookEndpoints = pgTable(
  'webhook_endpoints',
  {
    ...auditColumns(),
    endpointCode: varchar('endpoint_code', { length: 80 }).notNull(),
    ownerModule: varchar('owner_module', { length: 60 }).notNull(),
    provider: varchar('provider', { length: 80 }).notNull(),
    eventType: varchar('event_type', { length: 120 }).notNull(),
    url: text('url').notNull(),
    secretRef: varchar('secret_ref', { length: 160 }).notNull(),
    signingAlgorithm: varchar('signing_algorithm', { length: 40 }).default('hmac-sha256').notNull(),
    retryPolicy: jsonb('retry_policy').$type<Record<string, unknown>>().default({}).notNull(),
    timeoutSeconds: integer('timeout_seconds').default(10).notNull(),
    isInternal: boolean('is_internal').default(false).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_webhook_ep_code_uidx').on(table.tenantId, table.endpointCode),
    eventIdx: index('platform_webhook_ep_event_idx').on(table.tenantId, table.provider, table.eventType),
    moduleIdx: index('platform_webhook_ep_module_idx').on(table.tenantId, table.ownerModule),
    statusIdx: index('platform_webhook_ep_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const webhookDeliveries = pgTable(
  'webhook_deliveries',
  {
    ...auditColumns(),
    endpointId: uuid('endpoint_id')
      .notNull()
      .references(() => webhookEndpoints.id),
    deliveryNumber: varchar('delivery_number', { length: 80 }).notNull(),
    eventType: varchar('event_type', { length: 120 }).notNull(),
    aggregateType: varchar('aggregate_type', { length: 80 }),
    aggregateId: uuid('aggregate_id'),
    payloadHash: varchar('payload_hash', { length: 128 }).notNull(),
    responseStatusCode: integer('response_status_code'),
    responseBody: text('response_body'),
    attemptCount: integer('attempt_count').default(0).notNull(),
    nextRetryAt: timestamp('next_retry_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    requestHeaders: jsonb('request_headers').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('platform_webhook_del_no_uidx').on(table.tenantId, table.deliveryNumber),
    endpointIdx: index('platform_webhook_del_endpoint_idx').on(table.tenantId, table.endpointId),
    aggregateIdx: index('platform_webhook_del_aggregate_idx').on(table.tenantId, table.aggregateType, table.aggregateId),
    retryIdx: index('platform_webhook_del_retry_idx').on(table.tenantId, table.status, table.nextRetryAt),
  }),
);
