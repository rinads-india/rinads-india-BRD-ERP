import { boolean, index, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const locales = pgTable(
  "locales",
  {
    ...auditColumns(),
    code: varchar("code", { length: 20 }).notNull(),
    languageCode: varchar("language_code", { length: 10 }).notNull(),
    countryCode: varchar("country_code", { length: 2 }).notNull().default("IN"),
    displayName: varchar("display_name", { length: 120 }).notNull(),
    nativeName: varchar("native_name", { length: 120 }).notNull(),
    textDirection: varchar("text_direction", { length: 10 }).notNull().default("ltr"),
    numberFormat: jsonb("number_format").$type<JsonRecord>().notNull().default({}),
    dateFormat: varchar("date_format", { length: 40 }).notNull().default("dd/MM/yyyy"),
    currencyCode: varchar("currency_code", { length: 3 }).notNull().default("INR"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("locales_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("locales_tenant_id_idx").on(table.tenantId),
    branchIdx: index("locales_branch_id_idx").on(table.branchId),
    languageIdx: index("locales_language_code_idx").on(table.languageCode),
    statusIdx: index("locales_status_idx").on(table.status),
    deletedAtIdx: index("locales_deleted_at_idx").on(table.deletedAt),
  }),
);

export const translations = pgTable(
  "translations",
  {
    ...auditColumns(),
    localeId: uuid("locale_id").notNull(),
    localeCode: varchar("locale_code", { length: 20 }).notNull(),
    namespace: varchar("namespace", { length: 120 }).notNull(),
    key: varchar("key", { length: 240 }).notNull(),
    value: varchar("value", { length: 5000 }).notNull(),
    interpolationSchema: jsonb("interpolation_schema").$type<JsonRecord>().notNull().default({}),
    source: varchar("source", { length: 80 }).notNull().default("product"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
  },
  (table) => ({
    keyUnique: uniqueIndex("translations_tenant_locale_namespace_key_uidx").on(table.tenantId, table.localeCode, table.namespace, table.key),
    tenantIdx: index("translations_tenant_id_idx").on(table.tenantId),
    branchIdx: index("translations_branch_id_idx").on(table.branchId),
    localeIdx: index("translations_locale_id_idx").on(table.localeId),
    namespaceIdx: index("translations_namespace_idx").on(table.namespace),
    statusIdx: index("translations_status_idx").on(table.status),
    deletedAtIdx: index("translations_deleted_at_idx").on(table.deletedAt),
  }),
);

export const tenantLocaleSettings = pgTable(
  "tenant_locale_settings",
  {
    ...auditColumns(),
    localeId: uuid("locale_id").notNull(),
    branchRefId: uuid("branch_ref_id"),
    isDefault: boolean("is_default").notNull().default(false),
    enabledForCustomers: boolean("enabled_for_customers").notNull().default(true),
    enabledForEmployees: boolean("enabled_for_employees").notNull().default(true),
    fallbackLocaleId: uuid("fallback_locale_id"),
    effectiveFrom: timestamp("effective_from", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    localeScopeUnique: uniqueIndex("tenant_locale_settings_locale_branch_uidx").on(table.tenantId, table.localeId, table.branchRefId),
    tenantIdx: index("tenant_locale_settings_tenant_id_idx").on(table.tenantId),
    branchIdx: index("tenant_locale_settings_branch_id_idx").on(table.branchId),
    branchRefIdx: index("tenant_locale_settings_branch_ref_id_idx").on(table.branchRefId),
    localeIdx: index("tenant_locale_settings_locale_id_idx").on(table.localeId),
    statusIdx: index("tenant_locale_settings_status_idx").on(table.status),
    deletedAtIdx: index("tenant_locale_settings_deleted_at_idx").on(table.deletedAt),
  }),
);
