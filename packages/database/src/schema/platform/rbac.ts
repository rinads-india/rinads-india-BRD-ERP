import { boolean, index, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const roles = pgTable(
  "roles",
  {
    ...auditColumns(),
    code: varchar("code", { length: 100 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    description: varchar("description", { length: 500 }),
    roleType: varchar("role_type", { length: 60 }).notNull().default("custom"),
    appliesTo: varchar("applies_to", { length: 80 }).notNull().default("tenant"),
    isSystem: boolean("is_system").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("roles_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("roles_tenant_id_idx").on(table.tenantId),
    branchIdx: index("roles_branch_id_idx").on(table.branchId),
    typeIdx: index("roles_role_type_idx").on(table.roleType),
    statusIdx: index("roles_status_idx").on(table.status),
    deletedAtIdx: index("roles_deleted_at_idx").on(table.deletedAt),
  }),
);

export const permissions = pgTable(
  "permissions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 160 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    domain: varchar("domain", { length: 80 }).notNull(),
    resource: varchar("resource", { length: 100 }).notNull(),
    action: varchar("action", { length: 80 }).notNull(),
    description: varchar("description", { length: 500 }),
    riskLevel: varchar("risk_level", { length: 40 }).notNull().default("normal"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("permissions_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("permissions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("permissions_branch_id_idx").on(table.branchId),
    domainResourceIdx: index("permissions_domain_resource_idx").on(table.domain, table.resource),
    statusIdx: index("permissions_status_idx").on(table.status),
    deletedAtIdx: index("permissions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const rolePermissions = pgTable(
  "role_permissions",
  {
    ...auditColumns(),
    roleId: uuid("role_id").notNull(),
    permissionId: uuid("permission_id").notNull(),
    effect: varchar("effect", { length: 20 }).notNull().default("allow"),
    condition: jsonb("condition").$type<JsonRecord>().notNull().default({}),
    grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
  },
  (table) => ({
    rolePermissionUnique: uniqueIndex("role_permissions_role_permission_uidx").on(table.roleId, table.permissionId, table.effect),
    tenantIdx: index("role_permissions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("role_permissions_branch_id_idx").on(table.branchId),
    roleIdx: index("role_permissions_role_id_idx").on(table.roleId),
    permissionIdx: index("role_permissions_permission_id_idx").on(table.permissionId),
    deletedAtIdx: index("role_permissions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const userRoles = pgTable(
  "user_roles",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    roleId: uuid("role_id").notNull(),
    scopeType: varchar("scope_type", { length: 60 }).notNull().default("tenant"),
    scopeId: uuid("scope_id"),
    assignedAt: timestamp("assigned_at", { withTimezone: true }).notNull().defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    userRoleUnique: uniqueIndex("user_roles_user_role_scope_uidx").on(table.userId, table.roleId, table.scopeType, table.scopeId),
    tenantIdx: index("user_roles_tenant_id_idx").on(table.tenantId),
    branchIdx: index("user_roles_branch_id_idx").on(table.branchId),
    userIdx: index("user_roles_user_id_idx").on(table.userId),
    roleIdx: index("user_roles_role_id_idx").on(table.roleId),
    statusIdx: index("user_roles_status_idx").on(table.status),
    deletedAtIdx: index("user_roles_deleted_at_idx").on(table.deletedAt),
  }),
);

export const userPermissions = pgTable(
  "user_permissions",
  {
    ...auditColumns(),
    userId: uuid("user_id").notNull(),
    permissionId: uuid("permission_id").notNull(),
    effect: varchar("effect", { length: 20 }).notNull(),
    scopeType: varchar("scope_type", { length: 60 }).notNull().default("tenant"),
    scopeId: uuid("scope_id"),
    reason: varchar("reason", { length: 500 }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    userPermissionUnique: uniqueIndex("user_permissions_user_permission_scope_uidx").on(table.userId, table.permissionId, table.effect, table.scopeType, table.scopeId),
    tenantIdx: index("user_permissions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("user_permissions_branch_id_idx").on(table.branchId),
    userIdx: index("user_permissions_user_id_idx").on(table.userId),
    permissionIdx: index("user_permissions_permission_id_idx").on(table.permissionId),
    statusIdx: index("user_permissions_status_idx").on(table.status),
    deletedAtIdx: index("user_permissions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const permissionScopes = pgTable(
  "permission_scopes",
  {
    ...auditColumns(),
    code: varchar("code", { length: 100 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    scopeType: varchar("scope_type", { length: 60 }).notNull(),
    resourcePattern: varchar("resource_pattern", { length: 240 }).notNull(),
    matcher: varchar("matcher", { length: 60 }).notNull().default("exact"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("permission_scopes_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("permission_scopes_tenant_id_idx").on(table.tenantId),
    branchIdx: index("permission_scopes_branch_id_idx").on(table.branchId),
    typeIdx: index("permission_scopes_scope_type_idx").on(table.scopeType),
    statusIdx: index("permission_scopes_status_idx").on(table.status),
    deletedAtIdx: index("permission_scopes_deleted_at_idx").on(table.deletedAt),
  }),
);
