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

export const secretsVaultRefs = pgTable(
  'secrets_vault_refs',
  {
    ...auditColumns(),
    secretKey: varchar('secret_key', { length: 120 }).notNull(),
    provider: varchar('provider', { length: 60 }).default('aws-secrets-manager').notNull(),
    vaultPath: text('vault_path').notNull(),
    purpose: varchar('purpose', { length: 120 }).notNull(),
    ownerModule: varchar('owner_module', { length: 60 }).notNull(),
    rotationDays: integer('rotation_days').default(90).notNull(),
    lastRotatedAt: timestamp('last_rotated_at', { withTimezone: true }),
    nextRotationAt: timestamp('next_rotation_at', { withTimezone: true }),
    accessPolicy: jsonb('access_policy').$type<Record<string, unknown>>().default({}).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    keyIdx: uniqueIndex('platform_secret_key_uidx').on(table.tenantId, table.secretKey),
    moduleIdx: index('platform_secret_module_idx').on(table.tenantId, table.ownerModule),
    rotationIdx: index('platform_secret_rotation_idx').on(table.tenantId, table.status, table.nextRotationAt),
    statusIdx: index('platform_secret_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const ipAllowlists = pgTable(
  'ip_allowlists',
  {
    ...auditColumns(),
    ruleCode: varchar('rule_code', { length: 80 }).notNull(),
    scopeType: varchar('scope_type', { length: 40 }).default('tenant').notNull(),
    scopeId: uuid('scope_id'),
    cidrBlock: varchar('cidr_block', { length: 64 }).notNull(),
    description: text('description'),
    allowedFor: varchar('allowed_for', { length: 80 }).default('admin_console').notNull(),
    effectiveFrom: timestamp('effective_from', { withTimezone: true }).defaultNow().notNull(),
    effectiveTo: timestamp('effective_to', { withTimezone: true }),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_ip_allow_code_uidx').on(table.tenantId, table.ruleCode),
    cidrIdx: index('platform_ip_allow_cidr_idx').on(table.tenantId, table.cidrBlock),
    scopeIdx: index('platform_ip_allow_scope_idx').on(table.tenantId, table.scopeType, table.scopeId),
    statusIdx: index('platform_ip_allow_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const dataRetentionPolicies = pgTable(
  'data_retention_policies',
  {
    ...auditColumns(),
    policyCode: varchar('policy_code', { length: 80 }).notNull(),
    dataDomain: varchar('data_domain', { length: 80 }).notNull(),
    tableName: varchar('table_name', { length: 120 }).notNull(),
    retentionDays: integer('retention_days').notNull(),
    archiveBeforeDelete: boolean('archive_before_delete').default(true).notNull(),
    legalHoldExempt: boolean('legal_hold_exempt').default(false).notNull(),
    deletionMode: varchar('deletion_mode', { length: 40 }).default('soft_delete').notNull(),
    scheduleCron: varchar('schedule_cron', { length: 80 }).notNull(),
    lastRunAt: timestamp('last_run_at', { withTimezone: true }),
    nextRunAt: timestamp('next_run_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    policyMetadata: jsonb('policy_metadata').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('platform_retention_code_uidx').on(table.tenantId, table.policyCode),
    tableIdx: index('platform_retention_table_idx').on(table.tenantId, table.dataDomain, table.tableName),
    runIdx: index('platform_retention_run_idx').on(table.tenantId, table.status, table.nextRunAt),
    statusIdx: index('platform_retention_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const breachIncidents = pgTable(
  'breach_incidents',
  {
    ...auditColumns(),
    incidentNumber: varchar('incident_number', { length: 80 }).notNull(),
    severity: varchar('severity', { length: 40 }).notNull(),
    incidentType: varchar('incident_type', { length: 80 }).notNull(),
    detectedAt: timestamp('detected_at', { withTimezone: true }).notNull(),
    reportedBy: uuid('reported_by'),
    impactedDataSubjects: integer('impacted_data_subjects').default(0).notNull(),
    impactedSystems: jsonb('impacted_systems').$type<string[]>().default([]).notNull(),
    summary: text('summary').notNull(),
    containmentStatus: varchar('containment_status', { length: 40 }).default('open').notNull(),
    regulatorNotifiedAt: timestamp('regulator_notified_at', { withTimezone: true }),
    customersNotifiedAt: timestamp('customers_notified_at', { withTimezone: true }),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('investigating').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('platform_breach_no_uidx').on(table.tenantId, table.incidentNumber),
    severityIdx: index('platform_breach_severity_idx').on(table.tenantId, table.severity, table.status),
    detectedIdx: index('platform_breach_detected_idx').on(table.tenantId, table.detectedAt),
    statusIdx: index('platform_breach_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const consentRecords = pgTable(
  'consent_records',
  {
    ...auditColumns(),
    subjectType: varchar('subject_type', { length: 60 }).default('customer').notNull(),
    subjectId: uuid('subject_id'),
    identifier: varchar('identifier', { length: 180 }).notNull(),
    consentPurpose: varchar('consent_purpose', { length: 120 }).notNull(),
    consentChannel: varchar('consent_channel', { length: 60 }).notNull(),
    consentVersion: varchar('consent_version', { length: 40 }).notNull(),
    consentTextHash: varchar('consent_text_hash', { length: 128 }).notNull(),
    grantedAt: timestamp('granted_at', { withTimezone: true }),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    evidenceUrl: text('evidence_url'),
    status: varchar('status', { length: 40 }).default('granted').notNull(),
  },
  (table) => ({
    subjectIdx: index('platform_consent_subject_idx').on(table.tenantId, table.subjectType, table.subjectId),
    identifierIdx: index('platform_consent_identifier_idx').on(table.tenantId, table.identifier),
    purposeIdx: index('platform_consent_purpose_idx').on(table.tenantId, table.consentPurpose, table.status),
    expiryIdx: index('platform_consent_expiry_idx').on(table.tenantId, table.status, table.expiresAt),
  }),
);

export const dpdpaRequests = pgTable(
  'dpdpa_requests',
  {
    ...auditColumns(),
    requestNumber: varchar('request_number', { length: 80 }).notNull(),
    requestType: varchar('request_type', { length: 60 }).notNull(),
    subjectType: varchar('subject_type', { length: 60 }).default('customer').notNull(),
    subjectId: uuid('subject_id'),
    requesterName: varchar('requester_name', { length: 180 }).notNull(),
    requesterEmail: varchar('requester_email', { length: 180 }),
    requesterPhone: varchar('requester_phone', { length: 30 }),
    identityVerifiedAt: timestamp('identity_verified_at', { withTimezone: true }),
    dueDate: date('due_date').notNull(),
    assignedTo: uuid('assigned_to'),
    resolutionSummary: text('resolution_summary'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('received').notNull(),
    requestPayload: jsonb('request_payload').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('platform_dpdpa_req_no_uidx').on(table.tenantId, table.requestNumber),
    subjectIdx: index('platform_dpdpa_req_subject_idx').on(table.tenantId, table.subjectType, table.subjectId),
    dueIdx: index('platform_dpdpa_req_due_idx').on(table.tenantId, table.status, table.dueDate),
    assigneeIdx: index('platform_dpdpa_req_assignee_idx').on(table.tenantId, table.assignedTo, table.status),
  }),
);
