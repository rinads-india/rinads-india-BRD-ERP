import { bigint, boolean, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const storageBuckets = pgTable(
  "storage_buckets",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    provider: varchar("provider", { length: 80 }).notNull(),
    region: varchar("region", { length: 80 }).notNull().default("ap-south-1"),
    bucketName: varchar("bucket_name", { length: 240 }).notNull(),
    isPublic: boolean("is_public").notNull().default(false),
    encryptionMode: varchar("encryption_mode", { length: 80 }).notNull().default("provider_managed"),
    lifecyclePolicy: jsonb("lifecycle_policy").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("storage_buckets_tenant_code_uidx").on(table.tenantId, table.code),
    bucketUnique: uniqueIndex("storage_buckets_provider_bucket_uidx").on(table.provider, table.bucketName),
    tenantIdx: index("storage_buckets_tenant_id_idx").on(table.tenantId),
    branchIdx: index("storage_buckets_branch_id_idx").on(table.branchId),
    statusIdx: index("storage_buckets_status_idx").on(table.status),
    deletedAtIdx: index("storage_buckets_deleted_at_idx").on(table.deletedAt),
  }),
);

export const storageObjects = pgTable(
  "storage_objects",
  {
    ...auditColumns(),
    bucketId: uuid("bucket_id").notNull(),
    objectKey: varchar("object_key", { length: 1000 }).notNull(),
    fileName: varchar("file_name", { length: 240 }).notNull(),
    mimeType: varchar("mime_type", { length: 120 }).notNull(),
    sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
    checksumSha256: varchar("checksum_sha256", { length: 64 }).notNull(),
    storageClass: varchar("storage_class", { length: 80 }).notNull().default("standard"),
    ownerUserId: uuid("owner_user_id"),
    entityType: varchar("entity_type", { length: 120 }),
    entityId: uuid("entity_id"),
    retentionUntil: timestamp("retention_until", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    objectUnique: uniqueIndex("storage_objects_bucket_key_uidx").on(table.bucketId, table.objectKey),
    checksumIdx: index("storage_objects_checksum_idx").on(table.checksumSha256),
    tenantIdx: index("storage_objects_tenant_id_idx").on(table.tenantId),
    branchIdx: index("storage_objects_branch_id_idx").on(table.branchId),
    bucketIdx: index("storage_objects_bucket_id_idx").on(table.bucketId),
    entityIdx: index("storage_objects_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("storage_objects_status_idx").on(table.status),
    deletedAtIdx: index("storage_objects_deleted_at_idx").on(table.deletedAt),
  }),
);

export const storageAccessGrants = pgTable(
  "storage_access_grants",
  {
    ...auditColumns(),
    storageObjectId: uuid("storage_object_id").notNull(),
    principalType: varchar("principal_type", { length: 60 }).notNull(),
    principalId: uuid("principal_id"),
    accessLevel: varchar("access_level", { length: 40 }).notNull().default("read"),
    tokenHash: varchar("token_hash", { length: 255 }),
    maxDownloads: integer("max_downloads"),
    downloadCount: integer("download_count").notNull().default(0),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    grantUnique: uniqueIndex("storage_access_grants_object_principal_uidx").on(table.storageObjectId, table.principalType, table.principalId, table.accessLevel),
    tokenUnique: uniqueIndex("storage_access_grants_token_hash_uidx").on(table.tokenHash),
    tenantIdx: index("storage_access_grants_tenant_id_idx").on(table.tenantId),
    branchIdx: index("storage_access_grants_branch_id_idx").on(table.branchId),
    objectIdx: index("storage_access_grants_object_id_idx").on(table.storageObjectId),
    principalIdx: index("storage_access_grants_principal_idx").on(table.principalType, table.principalId),
    statusIdx: index("storage_access_grants_status_idx").on(table.status),
    deletedAtIdx: index("storage_access_grants_deleted_at_idx").on(table.deletedAt),
  }),
);
