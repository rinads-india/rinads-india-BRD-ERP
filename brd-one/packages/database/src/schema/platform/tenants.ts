import { index, integer, jsonb, pgTable, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const tenants = pgTable(
  "tenants",
  {
    ...auditColumns(),
    slug: varchar("slug", { length: 80 }).notNull(),
    legalName: varchar("legal_name", { length: 240 }).notNull(),
    displayName: varchar("display_name", { length: 160 }).notNull(),
    dealerGroupCode: varchar("dealer_group_code", { length: 60 }).notNull(),
    gstin: varchar("gstin", { length: 15 }),
    pan: varchar("pan", { length: 10 }),
    cin: varchar("cin", { length: 21 }),
    primaryDomain: varchar("primary_domain", { length: 180 }),
    status: varchar("status", { length: 40 }).notNull().default("onboarding"),
    timezone: varchar("timezone", { length: 80 }).notNull().default("Asia/Kolkata"),
    defaultLocale: varchar("default_locale", { length: 20 }).notNull().default("en-IN"),
    billingCurrency: varchar("billing_currency", { length: 3 }).notNull().default("INR"),
    countryCode: varchar("country_code", { length: 2 }).notNull().default("IN"),
    stateCode: varchar("state_code", { length: 8 }),
    city: varchar("city", { length: 120 }),
    onboardedAt: timestamp("onboarded_at", { withTimezone: true }),
  },
  (table) => ({
    slugUnique: uniqueIndex("tenants_slug_uidx").on(table.slug),
    dealerGroupUnique: uniqueIndex("tenants_dealer_group_code_uidx").on(table.dealerGroupCode),
    tenantIdx: index("tenants_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tenants_branch_id_idx").on(table.branchId),
    statusIdx: index("tenants_status_idx").on(table.status),
    deletedAtIdx: index("tenants_deleted_at_idx").on(table.deletedAt),
  }),
);

export const tenantSettings = pgTable(
  "tenant_settings",
  {
    ...auditColumns(),
    category: varchar("category", { length: 80 }).notNull(),
    key: varchar("key", { length: 120 }).notNull(),
    scope: varchar("scope", { length: 80 }).notNull().default("tenant"),
    value: jsonb("value").$type<JsonRecord>().notNull().default({}),
    valueType: varchar("value_type", { length: 40 }).notNull().default("json"),
    isEncrypted: integer("is_encrypted").notNull().default(0),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    effectiveFrom: timestamp("effective_from", { withTimezone: true }),
    effectiveTo: timestamp("effective_to", { withTimezone: true }),
  },
  (table) => ({
    keyUnique: uniqueIndex("tenant_settings_tenant_category_key_uidx").on(table.tenantId, table.category, table.key, table.scope),
    tenantIdx: index("tenant_settings_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tenant_settings_branch_id_idx").on(table.branchId),
    categoryIdx: index("tenant_settings_category_idx").on(table.category),
    statusIdx: index("tenant_settings_status_idx").on(table.status),
    deletedAtIdx: index("tenant_settings_deleted_at_idx").on(table.deletedAt),
  }),
);

export const tenantSubscriptions = pgTable(
  "tenant_subscriptions",
  {
    ...auditColumns(),
    planCode: varchar("plan_code", { length: 80 }).notNull(),
    subscriptionRef: varchar("subscription_ref", { length: 120 }),
    status: varchar("status", { length: 40 }).notNull().default("trialing"),
    billingCycle: varchar("billing_cycle", { length: 40 }).notNull().default("monthly"),
    seatsIncluded: integer("seats_included").notNull().default(0),
    branchesIncluded: integer("branches_included").notNull().default(0),
    vehiclesPerMonthIncluded: integer("vehicles_per_month_included").notNull().default(0),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    trialEndsAt: timestamp("trial_ends_at", { withTimezone: true }),
    renewsAt: timestamp("renews_at", { withTimezone: true }),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    billingContactEmail: varchar("billing_contact_email", { length: 240 }),
  },
  (table) => ({
    tenantPlanUnique: uniqueIndex("tenant_subscriptions_tenant_plan_uidx").on(table.tenantId, table.planCode, table.startedAt),
    tenantIdx: index("tenant_subscriptions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tenant_subscriptions_branch_id_idx").on(table.branchId),
    statusIdx: index("tenant_subscriptions_status_idx").on(table.status),
    renewsAtIdx: index("tenant_subscriptions_renews_at_idx").on(table.renewsAt),
    deletedAtIdx: index("tenant_subscriptions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const tenantLimits = pgTable(
  "tenant_limits",
  {
    ...auditColumns(),
    limitKey: varchar("limit_key", { length: 120 }).notNull(),
    limitScope: varchar("limit_scope", { length: 80 }).notNull().default("tenant"),
    limitValue: integer("limit_value").notNull(),
    usedValue: integer("used_value").notNull().default(0),
    resetPeriod: varchar("reset_period", { length: 40 }).notNull().default("monthly"),
    resetAt: timestamp("reset_at", { withTimezone: true }),
    enforcementMode: varchar("enforcement_mode", { length: 40 }).notNull().default("hard"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    limitUnique: uniqueIndex("tenant_limits_tenant_key_scope_uidx").on(table.tenantId, table.limitKey, table.limitScope),
    tenantIdx: index("tenant_limits_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tenant_limits_branch_id_idx").on(table.branchId),
    statusIdx: index("tenant_limits_status_idx").on(table.status),
    resetAtIdx: index("tenant_limits_reset_at_idx").on(table.resetAt),
    deletedAtIdx: index("tenant_limits_deleted_at_idx").on(table.deletedAt),
  }),
);
