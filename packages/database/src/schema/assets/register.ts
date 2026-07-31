import {
  boolean,
  date,
  integer,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { amount, assetTable, jsonRecord, quantity, rate } from './_helpers.js';

export const assetCategories = assetTable(
  'asset_categories',
  'am_cat',
  {
    categoryCode: varchar('category_code', { length: 80 }).notNull(),
    categoryName: varchar('category_name', { length: 160 }).notNull(),
    parentCategoryId: uuid('parent_category_id'),
    categoryType: varchar('category_type', { length: 48 }).notNull(),
    defaultUsefulLifeMonths: integer('default_useful_life_months').default(60).notNull(),
    defaultDepreciationMethod: varchar('default_depreciation_method', { length: 48 })
      .default('straight_line')
      .notNull(),
    capitalizationThreshold: amount('capitalization_threshold'),
    glAssetAccountCode: varchar('gl_asset_account_code', { length: 80 }),
    glDepreciationAccountCode: varchar('gl_depreciation_account_code', { length: 80 }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('am_cat_code_uq').on(table.tenantId, table.categoryCode),
  }),
);

export const assetLocations = assetTable(
  'asset_locations',
  'am_loc',
  {
    locationCode: varchar('location_code', { length: 80 }).notNull(),
    locationName: varchar('location_name', { length: 160 }).notNull(),
    locationType: varchar('location_type', { length: 48 }).notNull(),
    parentLocationId: uuid('parent_location_id'),
    branchRefId: uuid('branch_ref_id'),
    address: jsonRecord('address'),
    custodianUserId: uuid('custodian_user_id'),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('am_loc_code_uq').on(table.tenantId, table.locationCode),
  }),
);

export const fixedAssets = assetTable(
  'fixed_assets',
  'am_asset',
  {
    assetNumber: varchar('asset_number', { length: 80 }).notNull(),
    assetName: varchar('asset_name', { length: 200 }).notNull(),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => assetCategories.id),
    locationId: uuid('location_id').references(() => assetLocations.id),
    assetType: varchar('asset_type', { length: 48 }).notNull(),
    acquisitionMode: varchar('acquisition_mode', { length: 48 }).notNull(),
    acquisitionDate: date('acquisition_date').notNull(),
    capitalizationDate: date('capitalization_date'),
    purchaseOrderId: uuid('purchase_order_id'),
    vendorId: uuid('vendor_id'),
    serialNumber: varchar('serial_number', { length: 120 }),
    modelNumber: varchar('model_number', { length: 120 }),
    manufacturerName: varchar('manufacturer_name', { length: 160 }),
    originalCost: amount('original_cost'),
    residualValue: amount('residual_value'),
    usefulLifeMonths: integer('useful_life_months').default(60).notNull(),
    depreciationMethod: varchar('depreciation_method', { length: 48 })
      .default('straight_line')
      .notNull(),
    custodianUserId: uuid('custodian_user_id'),
    inServiceAt: timestamp('in_service_at', { withTimezone: true }),
  },
  (table) => ({
    numberUq: uniqueIndex('am_asset_no_uq').on(table.tenantId, table.assetNumber),
    serialUq: uniqueIndex('am_asset_serial_uq').on(table.tenantId, table.serialNumber),
  }),
);

export const assetComponents = assetTable(
  'asset_components',
  'am_comp',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    componentNumber: varchar('component_number', { length: 80 }).notNull(),
    componentName: varchar('component_name', { length: 160 }).notNull(),
    componentType: varchar('component_type', { length: 48 }).notNull(),
    serialNumber: varchar('serial_number', { length: 120 }),
    replacementCost: amount('replacement_cost'),
    installedOn: date('installed_on'),
    replacedOn: date('replaced_on'),
    warrantyExpiresOn: date('warranty_expires_on'),
  },
  (table) => ({
    componentUq: uniqueIndex('am_comp_no_uq').on(
      table.tenantId,
      table.assetId,
      table.componentNumber,
    ),
  }),
);

export const assetTags = assetTable(
  'asset_tags',
  'am_tag',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    tagNumber: varchar('tag_number', { length: 120 }).notNull(),
    tagType: varchar('tag_type', { length: 48 }).notNull(),
    encodedValue: varchar('encoded_value', { length: 240 }),
    issuedOn: date('issued_on').notNull(),
    deactivatedOn: date('deactivated_on'),
    isPrimary: boolean('is_primary').default(false).notNull(),
  },
  (table) => ({
    tagUq: uniqueIndex('am_tag_no_uq').on(table.tenantId, table.tagNumber),
  }),
);

export const assetStatusHistory = assetTable('asset_status_history', 'am_hist', {
  assetId: uuid('asset_id')
    .notNull()
    .references(() => fixedAssets.id),
  fromStatus: varchar('from_status', { length: 32 }),
  toStatus: varchar('to_status', { length: 32 }).notNull(),
  changedBy: uuid('changed_by'),
  changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
  reasonCode: varchar('reason_code', { length: 80 }),
  remarks: text('remarks'),
});

export const assetValuations = assetTable(
  'asset_valuations',
  'am_val',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    valuationNumber: varchar('valuation_number', { length: 80 }).notNull(),
    valuationDate: date('valuation_date').notNull(),
    valuationType: varchar('valuation_type', { length: 48 }).notNull(),
    fairMarketValue: amount('fair_market_value'),
    replacementValue: amount('replacement_value'),
    distressValue: amount('distress_value'),
    valuerName: varchar('valuer_name', { length: 160 }),
    valuerReference: varchar('valuer_reference', { length: 120 }),
    remarks: text('remarks'),
  },
  (table) => ({
    valuationUq: uniqueIndex('am_val_no_uq').on(table.tenantId, table.valuationNumber),
  }),
);

export const assetDepreciationSchedules = assetTable(
  'asset_depreciation_schedules',
  'am_dep_sched',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    scheduleCode: varchar('schedule_code', { length: 80 }).notNull(),
    bookCode: varchar('book_code', { length: 48 }).default('company').notNull(),
    method: varchar('method', { length: 48 }).notNull(),
    depreciationRate: rate('depreciation_rate'),
    usefulLifeMonths: integer('useful_life_months').notNull(),
    startsOn: date('starts_on').notNull(),
    endsOn: date('ends_on'),
    salvageValue: amount('salvage_value'),
  },
  (table) => ({
    scheduleUq: uniqueIndex('am_dep_sched_uq').on(table.tenantId, table.assetId, table.bookCode),
  }),
);

export const assetDepreciationEntries = assetTable(
  'asset_depreciation_entries',
  'am_dep_entry',
  {
    scheduleId: uuid('schedule_id')
      .notNull()
      .references(() => assetDepreciationSchedules.id),
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    periodCode: varchar('period_code', { length: 24 }).notNull(),
    periodStart: date('period_start').notNull(),
    periodEnd: date('period_end').notNull(),
    openingBookValue: amount('opening_book_value'),
    depreciationAmount: amount('depreciation_amount'),
    closingBookValue: amount('closing_book_value'),
    postedAt: timestamp('posted_at', { withTimezone: true }),
  },
  (table) => ({
    entryUq: uniqueIndex('am_dep_entry_uq').on(table.tenantId, table.scheduleId, table.periodCode),
  }),
);

export const assetBookValues = assetTable(
  'asset_book_values',
  'am_book',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    bookCode: varchar('book_code', { length: 48 }).notNull(),
    asOfDate: date('as_of_date').notNull(),
    grossValue: amount('gross_value'),
    accumulatedDepreciation: amount('accumulated_depreciation'),
    impairmentAmount: amount('impairment_amount'),
    netBookValue: amount('net_book_value'),
    revaluationReserve: amount('revaluation_reserve'),
  },
  (table) => ({
    bookUq: uniqueIndex('am_book_uq').on(
      table.tenantId,
      table.assetId,
      table.bookCode,
      table.asOfDate,
    ),
  }),
);

export const assetPhysicalVerifications = assetTable(
  'asset_physical_verifications',
  'am_verify',
  {
    verificationNumber: varchar('verification_number', { length: 80 }).notNull(),
    verificationDate: date('verification_date').notNull(),
    locationId: uuid('location_id').references(() => assetLocations.id),
    verifiedBy: uuid('verified_by').notNull(),
    totalAssetsExpected: integer('total_assets_expected').default(0).notNull(),
    totalAssetsVerified: integer('total_assets_verified').default(0).notNull(),
    discrepancyCount: integer('discrepancy_count').default(0).notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    verificationUq: uniqueIndex('am_verify_no_uq').on(table.tenantId, table.verificationNumber),
  }),
);

export const assetMaintenancePlans = assetTable(
  'asset_maintenance_plans',
  'am_maint_plan',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    planCode: varchar('plan_code', { length: 80 }).notNull(),
    maintenanceType: varchar('maintenance_type', { length: 48 }).notNull(),
    frequencyUnit: varchar('frequency_unit', { length: 24 }).notNull(),
    frequencyValue: integer('frequency_value').notNull(),
    nextDueOn: date('next_due_on'),
    nextDueMeterReading: quantity('next_due_meter_reading'),
    serviceProviderVendorId: uuid('service_provider_vendor_id'),
  },
  (table) => ({
    planUq: uniqueIndex('am_maint_plan_uq').on(table.tenantId, table.assetId, table.planCode),
  }),
);

export const assetDocuments = assetTable('asset_documents', 'am_doc', {
  assetId: uuid('asset_id')
    .notNull()
    .references(() => fixedAssets.id),
  documentType: varchar('document_type', { length: 64 }).notNull(),
  documentNumber: varchar('document_number', { length: 120 }),
  storageObjectId: uuid('storage_object_id').notNull(),
  issuedOn: date('issued_on'),
  expiresOn: date('expires_on'),
  uploadedBy: uuid('uploaded_by').notNull(),
  uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
});

export const assetCostCenters = assetTable(
  'asset_cost_centers',
  'am_cost',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    costCenterCode: varchar('cost_center_code', { length: 80 }).notNull(),
    allocationPercent: rate('allocation_percent'),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    ownerUserId: uuid('owner_user_id'),
  },
  (table) => ({
    costUq: uniqueIndex('am_cost_uq').on(
      table.tenantId,
      table.assetId,
      table.costCenterCode,
      table.effectiveFrom,
    ),
  }),
);

export const assetReservations = assetTable(
  'asset_reservations',
  'am_reserve',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    reservationNumber: varchar('reservation_number', { length: 80 }).notNull(),
    reservedBy: uuid('reserved_by').notNull(),
    reservedForUserId: uuid('reserved_for_user_id'),
    purpose: text('purpose').notNull(),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
    releasedAt: timestamp('released_at', { withTimezone: true }),
  },
  (table) => ({
    reserveUq: uniqueIndex('am_reserve_no_uq').on(table.tenantId, table.reservationNumber),
  }),
);
