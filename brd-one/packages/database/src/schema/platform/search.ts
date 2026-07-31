import { index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const searchIndexes = pgTable(
  "search_indexes",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    language: varchar("language", { length: 20 }).notNull().default("english"),
    indexedFields: jsonb("indexed_fields").$type<string[]>().notNull().default([]),
    rankingConfig: jsonb("ranking_config").$type<JsonRecord>().notNull().default({}),
    refreshMode: varchar("refresh_mode", { length: 40 }).notNull().default("event"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("search_indexes_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("search_indexes_tenant_id_idx").on(table.tenantId),
    branchIdx: index("search_indexes_branch_id_idx").on(table.branchId),
    entityTypeIdx: index("search_indexes_entity_type_idx").on(table.entityType),
    statusIdx: index("search_indexes_status_idx").on(table.status),
    deletedAtIdx: index("search_indexes_deleted_at_idx").on(table.deletedAt),
  }),
);

export const searchDocuments = pgTable(
  "search_documents",
  {
    ...auditColumns(),
    searchIndexId: uuid("search_index_id").notNull(),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    title: varchar("title", { length: 300 }).notNull(),
    summary: varchar("summary", { length: 1000 }),
    searchText: varchar("search_text", { length: 20000 }).notNull(),
    keywords: jsonb("keywords").$type<string[]>().notNull().default([]),
    rankingScore: integer("ranking_score").notNull().default(0),
    permissionsHash: varchar("permissions_hash", { length: 128 }),
    indexedAt: timestamp("indexed_at", { withTimezone: true }).notNull().defaultNow(),
    staleAt: timestamp("stale_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("indexed"),
  },
  (table) => ({
    entityUnique: uniqueIndex("search_documents_index_entity_uidx").on(table.searchIndexId, table.entityType, table.entityId),
    tenantIdx: index("search_documents_tenant_id_idx").on(table.tenantId),
    branchIdx: index("search_documents_branch_id_idx").on(table.branchId),
    indexIdx: index("search_documents_search_index_id_idx").on(table.searchIndexId),
    entityIdx: index("search_documents_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("search_documents_status_idx").on(table.status),
    staleAtIdx: index("search_documents_stale_at_idx").on(table.staleAt),
    deletedAtIdx: index("search_documents_deleted_at_idx").on(table.deletedAt),
  }),
);

export const searchSynonyms = pgTable(
  "search_synonyms",
  {
    ...auditColumns(),
    searchIndexId: uuid("search_index_id"),
    locale: varchar("locale", { length: 20 }).notNull().default("en-IN"),
    term: varchar("term", { length: 160 }).notNull(),
    synonyms: jsonb("synonyms").$type<string[]>().notNull().default([]),
    domain: varchar("domain", { length: 80 }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    termUnique: uniqueIndex("search_synonyms_tenant_locale_term_uidx").on(table.tenantId, table.locale, table.term),
    tenantIdx: index("search_synonyms_tenant_id_idx").on(table.tenantId),
    branchIdx: index("search_synonyms_branch_id_idx").on(table.branchId),
    indexIdx: index("search_synonyms_search_index_id_idx").on(table.searchIndexId),
    domainIdx: index("search_synonyms_domain_idx").on(table.domain),
    statusIdx: index("search_synonyms_status_idx").on(table.status),
    deletedAtIdx: index("search_synonyms_deleted_at_idx").on(table.deletedAt),
  }),
);
