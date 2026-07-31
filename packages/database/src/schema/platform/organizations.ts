import { boolean, index, integer, jsonb, numeric, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const companies = pgTable(
  "companies",
  {
    ...auditColumns(),
    code: varchar("code", { length: 40 }).notNull(),
    legalName: varchar("legal_name", { length: 240 }).notNull(),
    tradeName: varchar("trade_name", { length: 160 }).notNull(),
    gstin: varchar("gstin", { length: 15 }),
    pan: varchar("pan", { length: 10 }),
    cin: varchar("cin", { length: 21 }),
    registeredAddress: jsonb("registered_address").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
    incorporatedAt: timestamp("incorporated_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("companies_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("companies_tenant_id_idx").on(table.tenantId),
    branchIdx: index("companies_branch_id_idx").on(table.branchId),
    gstinIdx: index("companies_gstin_idx").on(table.gstin),
    statusIdx: index("companies_status_idx").on(table.status),
    deletedAtIdx: index("companies_deleted_at_idx").on(table.deletedAt),
  }),
);

export const oemBrands = pgTable(
  "oem_brands",
  {
    ...auditColumns(),
    code: varchar("code", { length: 40 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    manufacturerName: varchar("manufacturer_name", { length: 180 }).notNull(),
    dealerCodePrefix: varchar("dealer_code_prefix", { length: 30 }),
    countryCode: varchar("country_code", { length: 2 }).notNull().default("IN"),
    supportEmail: varchar("support_email", { length: 240 }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("oem_brands_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("oem_brands_tenant_id_idx").on(table.tenantId),
    branchIdx: index("oem_brands_branch_id_idx").on(table.branchId),
    statusIdx: index("oem_brands_status_idx").on(table.status),
    deletedAtIdx: index("oem_brands_deleted_at_idx").on(table.deletedAt),
  }),
);

export const brandChannels = pgTable(
  "brand_channels",
  {
    ...auditColumns(),
    brandId: uuid("brand_id").notNull(),
    code: varchar("code", { length: 40 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    channelType: varchar("channel_type", { length: 60 }).notNull(),
    salesFormat: varchar("sales_format", { length: 80 }),
    serviceEnabled: boolean("service_enabled").notNull().default(true),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("brand_channels_tenant_brand_code_uidx").on(table.tenantId, table.brandId, table.code),
    tenantIdx: index("brand_channels_tenant_id_idx").on(table.tenantId),
    branchIdx: index("brand_channels_branch_id_idx").on(table.branchId),
    brandIdx: index("brand_channels_brand_id_idx").on(table.brandId),
    statusIdx: index("brand_channels_status_idx").on(table.status),
    deletedAtIdx: index("brand_channels_deleted_at_idx").on(table.deletedAt),
  }),
);

export const regions = pgTable(
  "regions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 40 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    regionType: varchar("region_type", { length: 60 }).notNull().default("sales"),
    parentRegionId: uuid("parent_region_id"),
    stateCodes: jsonb("state_codes").$type<string[]>().notNull().default([]),
    managerUserId: uuid("manager_user_id"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("regions_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("regions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("regions_branch_id_idx").on(table.branchId),
    parentIdx: index("regions_parent_region_id_idx").on(table.parentRegionId),
    managerIdx: index("regions_manager_user_id_idx").on(table.managerUserId),
    statusIdx: index("regions_status_idx").on(table.status),
    deletedAtIdx: index("regions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const branches = pgTable(
  "branches",
  {
    ...auditColumns(),
    companyId: uuid("company_id").notNull(),
    regionId: uuid("region_id"),
    brandId: uuid("brand_id"),
    channelId: uuid("channel_id"),
    code: varchar("code", { length: 50 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    branchType: varchar("branch_type", { length: 60 }).notNull(),
    dealerCode: varchar("dealer_code", { length: 80 }),
    workshopCode: varchar("workshop_code", { length: 80 }),
    gstin: varchar("gstin", { length: 15 }),
    address: jsonb("address").$type<JsonRecord>().notNull().default({}),
    latitude: numeric("latitude", { precision: 10, scale: 7 }),
    longitude: numeric("longitude", { precision: 10, scale: 7 }),
    phone: varchar("phone", { length: 30 }),
    email: varchar("email", { length: 240 }),
    openingDate: timestamp("opening_date", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("branches_tenant_code_uidx").on(table.tenantId, table.code),
    dealerCodeUnique: uniqueIndex("branches_tenant_dealer_code_uidx").on(table.tenantId, table.dealerCode),
    tenantIdx: index("branches_tenant_id_idx").on(table.tenantId),
    branchIdx: index("branches_branch_id_idx").on(table.branchId),
    companyIdx: index("branches_company_id_idx").on(table.companyId),
    regionIdx: index("branches_region_id_idx").on(table.regionId),
    brandChannelIdx: index("branches_brand_channel_idx").on(table.brandId, table.channelId),
    statusIdx: index("branches_status_idx").on(table.status),
    deletedAtIdx: index("branches_deleted_at_idx").on(table.deletedAt),
  }),
);

export const warehouses = pgTable(
  "warehouses",
  {
    ...auditColumns(),
    branchRefId: uuid("branch_ref_id").notNull(),
    code: varchar("code", { length: 50 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    warehouseType: varchar("warehouse_type", { length: 60 }).notNull(),
    address: jsonb("address").$type<JsonRecord>().notNull().default({}),
    capacityUnits: integer("capacity_units").notNull().default(0),
    managerUserId: uuid("manager_user_id"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("warehouses_tenant_branch_code_uidx").on(table.tenantId, table.branchRefId, table.code),
    tenantIdx: index("warehouses_tenant_id_idx").on(table.tenantId),
    branchIdx: index("warehouses_branch_id_idx").on(table.branchId),
    branchRefIdx: index("warehouses_branch_ref_id_idx").on(table.branchRefId),
    managerIdx: index("warehouses_manager_user_id_idx").on(table.managerUserId),
    statusIdx: index("warehouses_status_idx").on(table.status),
    deletedAtIdx: index("warehouses_deleted_at_idx").on(table.deletedAt),
  }),
);

export const departments = pgTable(
  "departments",
  {
    ...auditColumns(),
    code: varchar("code", { length: 50 }).notNull(),
    name: varchar("name", { length: 140 }).notNull(),
    departmentType: varchar("department_type", { length: 60 }).notNull(),
    parentDepartmentId: uuid("parent_department_id"),
    headUserId: uuid("head_user_id"),
    costCenterId: uuid("cost_center_id"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("departments_tenant_branch_code_uidx").on(table.tenantId, table.branchId, table.code),
    tenantIdx: index("departments_tenant_id_idx").on(table.tenantId),
    branchIdx: index("departments_branch_id_idx").on(table.branchId),
    parentIdx: index("departments_parent_department_id_idx").on(table.parentDepartmentId),
    headIdx: index("departments_head_user_id_idx").on(table.headUserId),
    statusIdx: index("departments_status_idx").on(table.status),
    deletedAtIdx: index("departments_deleted_at_idx").on(table.deletedAt),
  }),
);

export const teams = pgTable(
  "teams",
  {
    ...auditColumns(),
    departmentId: uuid("department_id").notNull(),
    code: varchar("code", { length: 50 }).notNull(),
    name: varchar("name", { length: 140 }).notNull(),
    teamType: varchar("team_type", { length: 60 }).notNull(),
    leadUserId: uuid("lead_user_id"),
    rosterPolicy: jsonb("roster_policy").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("teams_tenant_department_code_uidx").on(table.tenantId, table.departmentId, table.code),
    tenantIdx: index("teams_tenant_id_idx").on(table.tenantId),
    branchIdx: index("teams_branch_id_idx").on(table.branchId),
    departmentIdx: index("teams_department_id_idx").on(table.departmentId),
    leadIdx: index("teams_lead_user_id_idx").on(table.leadUserId),
    statusIdx: index("teams_status_idx").on(table.status),
    deletedAtIdx: index("teams_deleted_at_idx").on(table.deletedAt),
  }),
);

export const costCenters = pgTable(
  "cost_centers",
  {
    ...auditColumns(),
    code: varchar("code", { length: 50 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    companyId: uuid("company_id").notNull(),
    departmentId: uuid("department_id"),
    accountingCode: varchar("accounting_code", { length: 80 }),
    budgetOwnerUserId: uuid("budget_owner_user_id"),
    annualBudget: numeric("annual_budget", { precision: 14, scale: 2 }),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("cost_centers_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("cost_centers_tenant_id_idx").on(table.tenantId),
    branchIdx: index("cost_centers_branch_id_idx").on(table.branchId),
    companyIdx: index("cost_centers_company_id_idx").on(table.companyId),
    departmentIdx: index("cost_centers_department_id_idx").on(table.departmentId),
    statusIdx: index("cost_centers_status_idx").on(table.status),
    deletedAtIdx: index("cost_centers_deleted_at_idx").on(table.deletedAt),
  }),
);

export const businessUnits = pgTable(
  "business_units",
  {
    ...auditColumns(),
    code: varchar("code", { length: 50 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    businessLine: varchar("business_line", { length: 80 }).notNull(),
    companyId: uuid("company_id").notNull(),
    brandId: uuid("brand_id"),
    headUserId: uuid("head_user_id"),
    operatingModel: varchar("operating_model", { length: 80 }).notNull().default("branch_led"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    codeUnique: uniqueIndex("business_units_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("business_units_tenant_id_idx").on(table.tenantId),
    branchIdx: index("business_units_branch_id_idx").on(table.branchId),
    companyIdx: index("business_units_company_id_idx").on(table.companyId),
    brandIdx: index("business_units_brand_id_idx").on(table.brandId),
    statusIdx: index("business_units_status_idx").on(table.status),
    deletedAtIdx: index("business_units_deleted_at_idx").on(table.deletedAt),
  }),
);
