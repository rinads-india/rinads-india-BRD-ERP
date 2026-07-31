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

export const banks = pgTable(
  'banks',
  {
    ...auditColumns(),
    bankCode: varchar('bank_code', { length: 32 }).notNull(),
    bankName: varchar('bank_name', { length: 160 }).notNull(),
    rbiCode: varchar('rbi_code', { length: 32 }),
    bankCategory: varchar('bank_category', { length: 48 }).notNull(),
    ifscPrefix: varchar('ifsc_prefix', { length: 8 }),
    headquartersCity: varchar('headquarters_city', { length: 80 }),
    priorityRank: integer('priority_rank').default(100).notNull(),
    relationshipManagerName: varchar('relationship_manager_name', { length: 120 }),
    relationshipManagerPhone: varchar('relationship_manager_phone', { length: 24 }),
    relationshipManagerEmail: varchar('relationship_manager_email', { length: 160 }),
    portalUrl: text('portal_url'),
    isPreferred: boolean('is_preferred').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('banks_tenant_idx').on(table.tenantId),
    statusIdx: index('banks_status_idx').on(table.status),
    tenantStatusIdx: index('banks_tenant_status_idx').on(table.tenantId, table.status),
    deletedAtIdx: index('banks_deleted_at_idx').on(table.deletedAt),
    bankCodeUq: uniqueIndex('banks_tenant_bank_code_uq').on(table.tenantId, table.bankCode),
  }),
);

export const nbfcs = pgTable(
  'nbfcs',
  {
    ...auditColumns(),
    nbfcCode: varchar('nbfc_code', { length: 32 }).notNull(),
    nbfcName: varchar('nbfc_name', { length: 160 }).notNull(),
    cin: varchar('cin', { length: 32 }),
    rbiRegistrationNumber: varchar('rbi_registration_number', { length: 64 }),
    headquartersCity: varchar('headquarters_city', { length: 80 }),
    focusSegments: text('focus_segments'),
    priorityRank: integer('priority_rank').default(100).notNull(),
    relationshipManagerName: varchar('relationship_manager_name', { length: 120 }),
    relationshipManagerPhone: varchar('relationship_manager_phone', { length: 24 }),
    relationshipManagerEmail: varchar('relationship_manager_email', { length: 160 }),
    portalUrl: text('portal_url'),
    isPreferred: boolean('is_preferred').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('nbfcs_tenant_idx').on(table.tenantId),
    statusIdx: index('nbfcs_status_idx').on(table.status),
    tenantStatusIdx: index('nbfcs_tenant_status_idx').on(table.tenantId, table.status),
    deletedAtIdx: index('nbfcs_deleted_at_idx').on(table.deletedAt),
    nbfcCodeUq: uniqueIndex('nbfcs_tenant_nbfc_code_uq').on(table.tenantId, table.nbfcCode),
  }),
);

export const lenderProducts = pgTable(
  'lender_products',
  {
    ...auditColumns(),
    lenderType: varchar('lender_type', { length: 24 }).notNull(),
    bankId: uuid('bank_id').references(() => banks.id),
    nbfcId: uuid('nbfc_id').references(() => nbfcs.id),
    productCode: varchar('product_code', { length: 48 }).notNull(),
    productName: varchar('product_name', { length: 160 }).notNull(),
    vehicleCategory: varchar('vehicle_category', { length: 48 }).notNull(),
    customerSegment: varchar('customer_segment', { length: 48 }).notNull(),
    borrowerProfile: varchar('borrower_profile', { length: 64 }),
    minLoanAmount: numeric('min_loan_amount', { precision: 14, scale: 2 }).notNull(),
    maxLoanAmount: numeric('max_loan_amount', { precision: 14, scale: 2 }).notNull(),
    minTenureMonths: integer('min_tenure_months').notNull(),
    maxTenureMonths: integer('max_tenure_months').notNull(),
    baseInterestRate: numeric('base_interest_rate', { precision: 5, scale: 2 }).notNull(),
    maxLtvPercent: numeric('max_ltv_percent', { precision: 5, scale: 2 }).notNull(),
    processingFeePercent: numeric('processing_fee_percent', { precision: 5, scale: 2 }),
    foreclosureChargePercent: numeric('foreclosure_charge_percent', { precision: 5, scale: 2 }),
    subventionEligible: boolean('subvention_eligible').default(false).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('lender_products_tenant_idx').on(table.tenantId),
    statusIdx: index('lender_products_status_idx').on(table.status),
    bankIdx: index('lender_products_bank_id_idx').on(table.bankId),
    nbfcIdx: index('lender_products_nbfc_id_idx').on(table.nbfcId),
    tenantStatusIdx: index('lender_products_tenant_status_idx').on(table.tenantId, table.status),
    productCodeUq: uniqueIndex('lender_products_tenant_code_uq').on(
      table.tenantId,
      table.productCode,
    ),
  }),
);

export const lenderBranchMappings = pgTable(
  'lender_branch_mappings',
  {
    ...auditColumns(),
    lenderProductId: uuid('lender_product_id')
      .notNull()
      .references(() => lenderProducts.id),
    dealerBranchId: uuid('dealer_branch_id').notNull(),
    lenderBranchCode: varchar('lender_branch_code', { length: 48 }).notNull(),
    lenderBranchName: varchar('lender_branch_name', { length: 160 }).notNull(),
    lenderIfscCode: varchar('lender_ifsc_code', { length: 16 }),
    city: varchar('city', { length: 80 }),
    state: varchar('state', { length: 80 }),
    contactName: varchar('contact_name', { length: 120 }),
    contactPhone: varchar('contact_phone', { length: 24 }),
    contactEmail: varchar('contact_email', { length: 160 }),
    tatHours: integer('tat_hours'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('lender_branch_mappings_tenant_idx').on(table.tenantId),
    statusIdx: index('lender_branch_mappings_status_idx').on(table.status),
    productIdx: index('lender_branch_mappings_product_id_idx').on(table.lenderProductId),
    dealerBranchIdx: index('lender_branch_mappings_dealer_branch_idx').on(table.dealerBranchId),
    tenantStatusIdx: index('lender_branch_mappings_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const lenderCommissionSlabs = pgTable(
  'lender_commission_slabs',
  {
    ...auditColumns(),
    lenderProductId: uuid('lender_product_id')
      .notNull()
      .references(() => lenderProducts.id),
    slabCode: varchar('slab_code', { length: 48 }).notNull(),
    vehicleCategory: varchar('vehicle_category', { length: 48 }),
    customerSegment: varchar('customer_segment', { length: 48 }),
    financeAmountFrom: numeric('finance_amount_from', { precision: 14, scale: 2 }).notNull(),
    financeAmountTo: numeric('finance_amount_to', { precision: 14, scale: 2 }),
    tenureFromMonths: integer('tenure_from_months'),
    tenureToMonths: integer('tenure_to_months'),
    commissionType: varchar('commission_type', { length: 24 }).notNull(),
    commissionRate: numeric('commission_rate', { precision: 7, scale: 4 }),
    flatAmount: numeric('flat_amount', { precision: 14, scale: 2 }),
    payoutFrequency: varchar('payout_frequency', { length: 24 }).default('monthly').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('lender_commission_slabs_tenant_idx').on(table.tenantId),
    statusIdx: index('lender_commission_slabs_status_idx').on(table.status),
    productIdx: index('lender_commission_slabs_product_id_idx').on(table.lenderProductId),
    tenantStatusIdx: index('lender_commission_slabs_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    slabCodeUq: uniqueIndex('lender_commission_slabs_tenant_code_uq').on(
      table.tenantId,
      table.slabCode,
    ),
  }),
);
