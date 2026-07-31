import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgTable,
  text,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';

export const insuranceCompanies = pgTable(
  'insurance_companies',
  {
    ...auditColumns(),
    companyCode: varchar('company_code', { length: 32 }).notNull(),
    companyName: varchar('company_name', { length: 160 }).notNull(),
    irdaRegistrationNumber: varchar('irda_registration_number', { length: 64 }).notNull(),
    companyType: varchar('company_type', { length: 48 }).notNull(),
    gstin: varchar('gstin', { length: 15 }),
    headquartersCity: varchar('headquarters_city', { length: 80 }),
    supportPhone: varchar('support_phone', { length: 24 }),
    supportEmail: varchar('support_email', { length: 160 }),
    portalUrl: text('portal_url'),
    apiIntegrationEnabled: boolean('api_integration_enabled').default(false).notNull(),
    priorityRank: integer('priority_rank').default(100).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_companies_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_companies_status_idx').on(table.status),
    tenantStatusIdx: index('insurance_companies_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    companyCodeUq: uniqueIndex('insurance_companies_tenant_code_uq').on(
      table.tenantId,
      table.companyCode,
    ),
  }),
);

export const insuranceProducts = pgTable(
  'insurance_products',
  {
    ...auditColumns(),
    insuranceCompanyId: uuid('insurance_company_id')
      .notNull()
      .references(() => insuranceCompanies.id),
    productCode: varchar('product_code', { length: 48 }).notNull(),
    productName: varchar('product_name', { length: 160 }).notNull(),
    productType: varchar('product_type', { length: 48 }).notNull(),
    policyCategory: varchar('policy_category', { length: 48 }).notNull(),
    vehicleCategory: varchar('vehicle_category', { length: 48 }).notNull(),
    coverageType: varchar('coverage_type', { length: 48 }).notNull(),
    minIdvPercent: numeric('min_idv_percent', { precision: 5, scale: 2 }),
    maxIdvPercent: numeric('max_idv_percent', { precision: 5, scale: 2 }),
    ownDamageTermYears: integer('own_damage_term_years').default(1).notNull(),
    thirdPartyTermYears: integer('third_party_term_years').default(3).notNull(),
    cashlessGarageNetwork: boolean('cashless_garage_network').default(true).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_products_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_products_status_idx').on(table.status),
    companyIdx: index('insurance_products_company_id_idx').on(table.insuranceCompanyId),
    tenantStatusIdx: index('insurance_products_tenant_status_idx').on(table.tenantId, table.status),
    productCodeUq: uniqueIndex('insurance_products_tenant_code_uq').on(
      table.tenantId,
      table.productCode,
    ),
  }),
);

export const insuranceAddons = pgTable(
  'insurance_addons',
  {
    ...auditColumns(),
    insuranceCompanyId: uuid('insurance_company_id')
      .notNull()
      .references(() => insuranceCompanies.id),
    insuranceProductId: uuid('insurance_product_id').references(() => insuranceProducts.id),
    addonCode: varchar('addon_code', { length: 48 }).notNull(),
    addonName: varchar('addon_name', { length: 160 }).notNull(),
    addonType: varchar('addon_type', { length: 48 }).notNull(),
    description: text('description'),
    vehicleCategory: varchar('vehicle_category', { length: 48 }),
    minVehicleAgeMonths: integer('min_vehicle_age_months'),
    maxVehicleAgeMonths: integer('max_vehicle_age_months'),
    premiumBasis: varchar('premium_basis', { length: 32 }).notNull(),
    premiumRate: numeric('premium_rate', { precision: 7, scale: 4 }),
    flatPremiumAmount: numeric('flat_premium_amount', { precision: 14, scale: 2 }),
    taxable: boolean('taxable').default(true).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_addons_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_addons_status_idx').on(table.status),
    companyIdx: index('insurance_addons_company_id_idx').on(table.insuranceCompanyId),
    productIdx: index('insurance_addons_product_id_idx').on(table.insuranceProductId),
    tenantStatusIdx: index('insurance_addons_tenant_status_idx').on(table.tenantId, table.status),
    addonCodeUq: uniqueIndex('insurance_addons_tenant_code_uq').on(table.tenantId, table.addonCode),
  }),
);

export const insuranceCommissionSlabs = pgTable(
  'insurance_commission_slabs',
  {
    ...auditColumns(),
    insuranceProductId: uuid('insurance_product_id')
      .notNull()
      .references(() => insuranceProducts.id),
    slabCode: varchar('slab_code', { length: 48 }).notNull(),
    policyCategory: varchar('policy_category', { length: 48 }),
    vehicleCategory: varchar('vehicle_category', { length: 48 }),
    premiumFrom: numeric('premium_from', { precision: 14, scale: 2 }).notNull(),
    premiumTo: numeric('premium_to', { precision: 14, scale: 2 }),
    commissionType: varchar('commission_type', { length: 24 }).notNull(),
    commissionRate: numeric('commission_rate', { precision: 7, scale: 4 }),
    flatAmount: numeric('flat_amount', { precision: 14, scale: 2 }),
    clawbackDays: integer('clawback_days').default(0).notNull(),
    payoutFrequency: varchar('payout_frequency', { length: 24 }).default('monthly').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('insurance_commission_slabs_tenant_idx').on(table.tenantId),
    statusIdx: index('insurance_commission_slabs_status_idx').on(table.status),
    productIdx: index('insurance_commission_slabs_product_id_idx').on(table.insuranceProductId),
    tenantStatusIdx: index('insurance_commission_slabs_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    slabCodeUq: uniqueIndex('insurance_commission_slabs_tenant_code_uq').on(
      table.tenantId,
      table.slabCode,
    ),
  }),
);
