import { boolean, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const documentTypes = pgTable(
  "document_types",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    domain: varchar("domain", { length: 80 }).notNull(),
    entityType: varchar("entity_type", { length: 120 }),
    retentionPolicy: varchar("retention_policy", { length: 120 }),
    requiredForStages: jsonb("required_for_stages").$type<string[]>().notNull().default([]),
    allowedMimeTypes: jsonb("allowed_mime_types").$type<string[]>().notNull().default([]),
    maxSizeMb: integer("max_size_mb").notNull().default(25),
    requiresSignature: boolean("requires_signature").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("document_types_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("document_types_tenant_id_idx").on(table.tenantId),
    branchIdx: index("document_types_branch_id_idx").on(table.branchId),
    domainIdx: index("document_types_domain_idx").on(table.domain),
    statusIdx: index("document_types_status_idx").on(table.status),
    deletedAtIdx: index("document_types_deleted_at_idx").on(table.deletedAt),
  }),
);

export const documentFolders = pgTable(
  "document_folders",
  {
    ...auditColumns(),
    parentFolderId: uuid("parent_folder_id"),
    name: varchar("name", { length: 180 }).notNull(),
    path: varchar("path", { length: 1000 }).notNull(),
    ownerUserId: uuid("owner_user_id"),
    entityType: varchar("entity_type", { length: 120 }),
    entityId: uuid("entity_id"),
    visibility: varchar("visibility", { length: 40 }).notNull().default("internal"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    pathUnique: uniqueIndex("document_folders_tenant_path_uidx").on(table.tenantId, table.path),
    tenantIdx: index("document_folders_tenant_id_idx").on(table.tenantId),
    branchIdx: index("document_folders_branch_id_idx").on(table.branchId),
    parentIdx: index("document_folders_parent_folder_id_idx").on(table.parentFolderId),
    entityIdx: index("document_folders_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("document_folders_status_idx").on(table.status),
    deletedAtIdx: index("document_folders_deleted_at_idx").on(table.deletedAt),
  }),
);

export const documents = pgTable(
  "documents",
  {
    ...auditColumns(),
    documentTypeId: uuid("document_type_id").notNull(),
    folderId: uuid("folder_id"),
    entityType: varchar("entity_type", { length: 120 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    title: varchar("title", { length: 240 }).notNull(),
    documentNumber: varchar("document_number", { length: 120 }),
    issuerName: varchar("issuer_name", { length: 180 }),
    issueDate: timestamp("issue_date", { withTimezone: true }),
    expiryDate: timestamp("expiry_date", { withTimezone: true }),
    currentVersionId: uuid("current_version_id"),
    verificationStatus: varchar("verification_status", { length: 40 }).notNull().default("pending"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    documentNumberIdx: index("documents_document_number_idx").on(table.documentNumber),
    tenantIdx: index("documents_tenant_id_idx").on(table.tenantId),
    branchIdx: index("documents_branch_id_idx").on(table.branchId),
    typeIdx: index("documents_document_type_id_idx").on(table.documentTypeId),
    entityIdx: index("documents_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("documents_status_idx").on(table.status),
    verificationIdx: index("documents_verification_status_idx").on(table.verificationStatus),
    deletedAtIdx: index("documents_deleted_at_idx").on(table.deletedAt),
  }),
);

export const documentVersions = pgTable(
  "document_versions",
  {
    ...auditColumns(),
    documentId: uuid("document_id").notNull(),
    versionNumber: integer("version_number").notNull(),
    storageObjectId: uuid("storage_object_id").notNull(),
    fileName: varchar("file_name", { length: 240 }).notNull(),
    mimeType: varchar("mime_type", { length: 120 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    checksumSha256: varchar("checksum_sha256", { length: 64 }).notNull(),
    uploadedByUserId: uuid("uploaded_by_user_id"),
    uploadedAt: timestamp("uploaded_at", { withTimezone: true }).notNull().defaultNow(),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    versionUnique: uniqueIndex("document_versions_document_version_uidx").on(table.documentId, table.versionNumber),
    checksumUnique: uniqueIndex("document_versions_checksum_uidx").on(table.checksumSha256),
    tenantIdx: index("document_versions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("document_versions_branch_id_idx").on(table.branchId),
    documentIdx: index("document_versions_document_id_idx").on(table.documentId),
    storageIdx: index("document_versions_storage_object_id_idx").on(table.storageObjectId),
    statusIdx: index("document_versions_status_idx").on(table.status),
    deletedAtIdx: index("document_versions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const documentShares = pgTable(
  "document_shares",
  {
    ...auditColumns(),
    documentId: uuid("document_id").notNull(),
    sharedWithType: varchar("shared_with_type", { length: 60 }).notNull(),
    sharedWithId: uuid("shared_with_id"),
    accessLevel: varchar("access_level", { length: 40 }).notNull().default("read"),
    shareTokenHash: varchar("share_token_hash", { length: 255 }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    lastAccessedAt: timestamp("last_accessed_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    tokenUnique: uniqueIndex("document_shares_token_hash_uidx").on(table.shareTokenHash),
    tenantIdx: index("document_shares_tenant_id_idx").on(table.tenantId),
    branchIdx: index("document_shares_branch_id_idx").on(table.branchId),
    documentIdx: index("document_shares_document_id_idx").on(table.documentId),
    sharedWithIdx: index("document_shares_shared_with_idx").on(table.sharedWithType, table.sharedWithId),
    statusIdx: index("document_shares_status_idx").on(table.status),
    deletedAtIdx: index("document_shares_deleted_at_idx").on(table.deletedAt),
  }),
);

export const documentSignatures = pgTable(
  "document_signatures",
  {
    ...auditColumns(),
    documentId: uuid("document_id").notNull(),
    documentVersionId: uuid("document_version_id").notNull(),
    signerUserId: uuid("signer_user_id"),
    signerName: varchar("signer_name", { length: 180 }).notNull(),
    signerEmail: varchar("signer_email", { length: 240 }),
    provider: varchar("provider", { length: 80 }).notNull(),
    providerEnvelopeId: varchar("provider_envelope_id", { length: 180 }),
    signatureStatus: varchar("signature_status", { length: 40 }).notNull().default("pending"),
    requestedAt: timestamp("requested_at", { withTimezone: true }).notNull().defaultNow(),
    signedAt: timestamp("signed_at", { withTimezone: true }),
  },
  (table) => ({
    envelopeUnique: uniqueIndex("document_signatures_provider_envelope_uidx").on(table.provider, table.providerEnvelopeId),
    tenantIdx: index("document_signatures_tenant_id_idx").on(table.tenantId),
    branchIdx: index("document_signatures_branch_id_idx").on(table.branchId),
    documentIdx: index("document_signatures_document_id_idx").on(table.documentId),
    signerIdx: index("document_signatures_signer_user_id_idx").on(table.signerUserId),
    statusIdx: index("document_signatures_status_idx").on(table.signatureStatus),
    deletedAtIdx: index("document_signatures_deleted_at_idx").on(table.deletedAt),
  }),
);

export const documentOcrResults = pgTable(
  "document_ocr_results",
  {
    ...auditColumns(),
    documentVersionId: uuid("document_version_id").notNull(),
    provider: varchar("provider", { length: 80 }).notNull(),
    extractionStatus: varchar("extraction_status", { length: 40 }).notNull().default("queued"),
    confidenceScore: integer("confidence_score"),
    extractedText: varchar("extracted_text", { length: 20000 }),
    extractedFields: jsonb("extracted_fields").$type<JsonRecord>().notNull().default({}),
    validationErrors: jsonb("validation_errors").$type<JsonRecord>().notNull().default({}),
    processedAt: timestamp("processed_at", { withTimezone: true }),
  },
  (table) => ({
    versionUnique: uniqueIndex("document_ocr_results_version_provider_uidx").on(table.documentVersionId, table.provider),
    tenantIdx: index("document_ocr_results_tenant_id_idx").on(table.tenantId),
    branchIdx: index("document_ocr_results_branch_id_idx").on(table.branchId),
    versionIdx: index("document_ocr_results_version_id_idx").on(table.documentVersionId),
    statusIdx: index("document_ocr_results_status_idx").on(table.extractionStatus),
    deletedAtIdx: index("document_ocr_results_deleted_at_idx").on(table.deletedAt),
  }),
);
