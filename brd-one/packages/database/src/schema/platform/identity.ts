import { boolean, date, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const users = pgTable(
  "users",
  {
    ...auditColumns(),
    employeeCode: varchar("employee_code", { length: 60 }),
    email: varchar("email", { length: 240 }).notNull(),
    phone: varchar("phone", { length: 30 }),
    username: varchar("username", { length: 120 }),
    displayName: varchar("display_name", { length: 160 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }),
    passwordAlgorithm: varchar("password_algorithm", { length: 60 }),
    status: varchar("status", { length: 40 }).notNull().default("invited"),
    userType: varchar("user_type", { length: 60 }).notNull().default("employee"),
    primaryBranchId: uuid("primary_branch_id"),
    managerUserId: uuid("manager_user_id"),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    lockedUntil: timestamp("locked_until", { withTimezone: true }),
    emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
    phoneVerifiedAt: timestamp("phone_verified_at", { withTimezone: true }),
  },
  (table) => ({
    emailUnique: uniqueIndex("users_tenant_email_uidx").on(table.tenantId, table.email),
    usernameUnique: uniqueIndex("users_tenant_username_uidx").on(table.tenantId, table.username),
    employeeCodeUnique: uniqueIndex("users_tenant_employee_code_uidx").on(table.tenantId, table.employeeCode),
    tenantIdx: index("users_tenant_id_idx").on(table.tenantId),
    branchIdx: index("users_branch_id_idx").on(table.branchId),
    primaryBranchIdx: index("users_primary_branch_id_idx").on(table.primaryBranchId),
    managerIdx: index("users_manager_user_id_idx").on(table.managerUserId),
    statusIdx: index("users_status_idx").on(table.status),
    deletedAtIdx: index("users_deleted_at_idx").on(table.deletedAt),
  }),
);

export const userProfiles = pgTable(
  "user_profiles",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    middleName: varchar("middle_name", { length: 100 }),
    lastName: varchar("last_name", { length: 100 }),
    preferredName: varchar("preferred_name", { length: 120 }),
    dateOfBirth: date("date_of_birth"),
    gender: varchar("gender", { length: 30 }),
    designation: varchar("designation", { length: 140 }),
    joiningDate: date("joining_date"),
    aadhaarLast4: varchar("aadhaar_last4", { length: 4 }),
    emergencyContact: jsonb("emergency_contact").$type<JsonRecord>().notNull().default({}),
    profilePhotoObjectId: uuid("profile_photo_object_id"),
  },
  (table) => ({
    userUnique: uniqueIndex("user_profiles_user_id_uidx").on(table.userId),
    tenantIdx: index("user_profiles_tenant_id_idx").on(table.tenantId),
    branchIdx: index("user_profiles_branch_id_idx").on(table.branchId),
    designationIdx: index("user_profiles_designation_idx").on(table.designation),
    deletedAtIdx: index("user_profiles_deleted_at_idx").on(table.deletedAt),
  }),
);

export const userSessions = pgTable(
  "user_sessions",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    sessionTokenHash: varchar("session_token_hash", { length: 255 }).notNull(),
    refreshTokenHash: varchar("refresh_token_hash", { length: 255 }),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: varchar("user_agent", { length: 500 }),
    deviceId: uuid("device_id"),
    authMethod: varchar("auth_method", { length: 60 }).notNull().default("password"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    issuedAt: timestamp("issued_at", { withTimezone: true }).notNull().defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
  },
  (table) => ({
    tokenUnique: uniqueIndex("user_sessions_token_hash_uidx").on(table.sessionTokenHash),
    tenantIdx: index("user_sessions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("user_sessions_branch_id_idx").on(table.branchId),
    userIdx: index("user_sessions_user_id_idx").on(table.userId),
    deviceIdx: index("user_sessions_device_id_idx").on(table.deviceId),
    statusIdx: index("user_sessions_status_idx").on(table.status),
    expiresAtIdx: index("user_sessions_expires_at_idx").on(table.expiresAt),
    deletedAtIdx: index("user_sessions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const userDevices = pgTable(
  "user_devices",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    deviceFingerprint: varchar("device_fingerprint", { length: 180 }).notNull(),
    deviceName: varchar("device_name", { length: 160 }),
    platform: varchar("platform", { length: 60 }).notNull(),
    appVersion: varchar("app_version", { length: 40 }),
    pushEnabled: boolean("push_enabled").notNull().default(false),
    trustedAt: timestamp("trusted_at", { withTimezone: true }),
    lastSeenAt: timestamp("last_seen_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    fingerprintUnique: uniqueIndex("user_devices_tenant_fingerprint_uidx").on(table.tenantId, table.deviceFingerprint),
    tenantIdx: index("user_devices_tenant_id_idx").on(table.tenantId),
    branchIdx: index("user_devices_branch_id_idx").on(table.branchId),
    userIdx: index("user_devices_user_id_idx").on(table.userId),
    statusIdx: index("user_devices_status_idx").on(table.status),
    deletedAtIdx: index("user_devices_deleted_at_idx").on(table.deletedAt),
  }),
);

export const mfaFactors = pgTable(
  "mfa_factors",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    factorType: varchar("factor_type", { length: 60 }).notNull(),
    secretHash: varchar("secret_hash", { length: 255 }),
    phone: varchar("phone", { length: 30 }),
    email: varchar("email", { length: 240 }),
    isPrimary: boolean("is_primary").notNull().default(false),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("pending"),
  },
  (table) => ({
    factorUnique: uniqueIndex("mfa_factors_tenant_user_type_uidx").on(table.tenantId, table.userId, table.factorType),
    tenantIdx: index("mfa_factors_tenant_id_idx").on(table.tenantId),
    branchIdx: index("mfa_factors_branch_id_idx").on(table.branchId),
    userIdx: index("mfa_factors_user_id_idx").on(table.userId),
    statusIdx: index("mfa_factors_status_idx").on(table.status),
    deletedAtIdx: index("mfa_factors_deleted_at_idx").on(table.deletedAt),
  }),
);

export const ssoConnections = pgTable(
  "sso_connections",
  {
    ...auditColumns(),
    provider: varchar("provider", { length: 80 }).notNull(),
    providerTenantId: varchar("provider_tenant_id", { length: 180 }),
    name: varchar("name", { length: 160 }).notNull(),
    issuerUrl: varchar("issuer_url", { length: 500 }),
    clientId: varchar("client_id", { length: 240 }),
    certificateFingerprint: varchar("certificate_fingerprint", { length: 160 }),
    attributeMapping: jsonb("attribute_mapping").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    providerUnique: uniqueIndex("sso_connections_tenant_provider_uidx").on(table.tenantId, table.provider, table.providerTenantId),
    tenantIdx: index("sso_connections_tenant_id_idx").on(table.tenantId),
    branchIdx: index("sso_connections_branch_id_idx").on(table.branchId),
    statusIdx: index("sso_connections_status_idx").on(table.status),
    deletedAtIdx: index("sso_connections_deleted_at_idx").on(table.deletedAt),
  }),
);

export const passwordHistory = pgTable(
  "password_history",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    passwordAlgorithm: varchar("password_algorithm", { length: 60 }).notNull(),
    changedReason: varchar("changed_reason", { length: 80 }).notNull().default("user_change"),
    changedIpAddress: varchar("changed_ip_address", { length: 45 }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
  },
  (table) => ({
    tenantIdx: index("password_history_tenant_id_idx").on(table.tenantId),
    branchIdx: index("password_history_branch_id_idx").on(table.branchId),
    userIdx: index("password_history_user_id_idx").on(table.userId),
    expiresAtIdx: index("password_history_expires_at_idx").on(table.expiresAt),
    deletedAtIdx: index("password_history_deleted_at_idx").on(table.deletedAt),
  }),
);

export const loginAttempts = pgTable(
  "login_attempts",
  {
    ...auditColumns(),
    userId: uuid("user_id"),
    identifier: varchar("identifier", { length: 240 }).notNull(),
    ipAddress: varchar("ip_address", { length: 45 }),
    userAgent: varchar("user_agent", { length: 500 }),
    authMethod: varchar("auth_method", { length: 60 }).notNull().default("password"),
    outcome: varchar("outcome", { length: 40 }).notNull(),
    failureReason: varchar("failure_reason", { length: 160 }),
    attemptedAt: timestamp("attempted_at", { withTimezone: true }).notNull().defaultNow(),
    riskScore: integer("risk_score").notNull().default(0),
  },
  (table) => ({
    tenantIdx: index("login_attempts_tenant_id_idx").on(table.tenantId),
    branchIdx: index("login_attempts_branch_id_idx").on(table.branchId),
    userIdx: index("login_attempts_user_id_idx").on(table.userId),
    identifierIdx: index("login_attempts_identifier_idx").on(table.identifier),
    outcomeIdx: index("login_attempts_outcome_idx").on(table.outcome),
    attemptedAtIdx: index("login_attempts_attempted_at_idx").on(table.attemptedAt),
    deletedAtIdx: index("login_attempts_deleted_at_idx").on(table.deletedAt),
  }),
);
