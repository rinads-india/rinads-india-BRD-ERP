import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';

export const vehicleMakes = pgTable(
  'vehicle_makes',
  {
    ...auditColumns(),
    makeCode: varchar('make_code', { length: 40 }).notNull(),
    makeName: varchar('make_name', { length: 120 }).notNull(),
    oemCode: varchar('oem_code', { length: 60 }),
    countryOfOrigin: varchar('country_of_origin', { length: 80 }).default('India').notNull(),
    logoUrl: text('logo_url'),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_make_code_uidx').on(table.tenantId, table.branchId, table.makeCode),
    activeIdx: index('stock_make_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.deletedAt,
    ),
  }),
);

export const vehicleFuelTypes = pgTable(
  'vehicle_fuel_types',
  {
    ...auditColumns(),
    fuelCode: varchar('fuel_code', { length: 40 }).notNull(),
    fuelName: varchar('fuel_name', { length: 80 }).notNull(),
    emissionCategory: varchar('emission_category', { length: 40 }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_fuel_code_uidx').on(table.tenantId, table.branchId, table.fuelCode),
    activeIdx: index('stock_fuel_active_idx').on(table.tenantId, table.branchId, table.isActive),
  }),
);

export const vehicleTransmissions = pgTable(
  'vehicle_transmissions',
  {
    ...auditColumns(),
    transmissionCode: varchar('transmission_code', { length: 40 }).notNull(),
    transmissionName: varchar('transmission_name', { length: 80 }).notNull(),
    transmissionType: varchar('transmission_type', { length: 40 }).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_trans_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.transmissionCode,
    ),
    typeIdx: index('stock_trans_type_idx').on(
      table.tenantId,
      table.branchId,
      table.transmissionType,
    ),
  }),
);

export const vehicleModels = pgTable(
  'vehicle_models',
  {
    ...auditColumns(),
    makeId: uuid('make_id')
      .notNull()
      .references(() => vehicleMakes.id),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    modelName: varchar('model_name', { length: 160 }).notNull(),
    modelFamily: varchar('model_family', { length: 100 }),
    brandChannel: varchar('brand_channel', { length: 40 }),
    bodyType: varchar('body_type', { length: 60 }),
    segment: varchar('segment', { length: 60 }),
    launchYear: integer('launch_year'),
    oemModelCode: varchar('oem_model_code', { length: 80 }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_model_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.modelCode,
    ),
    makeIdx: index('stock_model_make_idx').on(
      table.tenantId,
      table.branchId,
      table.makeId,
      table.isActive,
    ),
    familyIdx: index('stock_model_family_idx').on(
      table.tenantId,
      table.branchId,
      table.modelFamily,
    ),
  }),
);

export const vehicleColors = pgTable(
  'vehicle_colors',
  {
    ...auditColumns(),
    makeId: uuid('make_id').references(() => vehicleMakes.id),
    colorCode: varchar('color_code', { length: 60 }).notNull(),
    colorName: varchar('color_name', { length: 120 }).notNull(),
    oemColorCode: varchar('oem_color_code', { length: 80 }),
    hexCode: varchar('hex_code', { length: 12 }),
    colorFamily: varchar('color_family', { length: 60 }),
    finishType: varchar('finish_type', { length: 40 }),
    pricePremium: numeric('price_premium', { precision: 14, scale: 2 }).default('0').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_color_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.colorCode,
    ),
    makeIdx: index('stock_color_make_idx').on(
      table.tenantId,
      table.branchId,
      table.makeId,
      table.isActive,
    ),
  }),
);

export const vehicleVariants = pgTable(
  'vehicle_variants',
  {
    ...auditColumns(),
    modelId: uuid('model_id')
      .notNull()
      .references(() => vehicleModels.id),
    fuelTypeId: uuid('fuel_type_id').references(() => vehicleFuelTypes.id),
    transmissionId: uuid('transmission_id').references(() => vehicleTransmissions.id),
    variantCode: varchar('variant_code', { length: 100 }).notNull(),
    variantName: varchar('variant_name', { length: 180 }).notNull(),
    oemVariantCode: varchar('oem_variant_code', { length: 100 }),
    engineCc: integer('engine_cc'),
    batteryCapacityKwh: numeric('battery_capacity_kwh', { precision: 8, scale: 2 }),
    seatingCapacity: integer('seating_capacity'),
    mileageClaim: numeric('mileage_claim', { precision: 8, scale: 2 }),
    safetyRating: varchar('safety_rating', { length: 40 }),
    featureSummary: jsonb('feature_summary').$type<Record<string, unknown>>(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_variant_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.variantCode,
    ),
    modelIdx: index('stock_variant_model_idx').on(
      table.tenantId,
      table.branchId,
      table.modelId,
      table.isActive,
    ),
    fuelTransIdx: index('stock_variant_fuel_trans_idx').on(
      table.tenantId,
      table.branchId,
      table.fuelTypeId,
      table.transmissionId,
    ),
  }),
);

export const accessoriesCatalog = pgTable(
  'accessories_catalog',
  {
    ...auditColumns(),
    accessoryCode: varchar('accessory_code', { length: 100 }).notNull(),
    accessoryName: varchar('accessory_name', { length: 180 }).notNull(),
    category: varchar('category', { length: 80 }).notNull(),
    subCategory: varchar('sub_category', { length: 80 }),
    compatibleModelId: uuid('compatible_model_id').references(() => vehicleModels.id),
    compatibleVariantId: uuid('compatible_variant_id').references(() => vehicleVariants.id),
    partNumber: varchar('part_number', { length: 100 }),
    hsnCode: varchar('hsn_code', { length: 20 }),
    mrp: numeric('mrp', { precision: 14, scale: 2 }).default('0').notNull(),
    dealerPrice: numeric('dealer_price', { precision: 14, scale: 2 }).default('0').notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    installationRequired: boolean('installation_required').default(false).notNull(),
    warrantyMonths: integer('warranty_months'),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_acc_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.accessoryCode,
    ),
    categoryIdx: index('stock_acc_category_idx').on(
      table.tenantId,
      table.branchId,
      table.category,
      table.isActive,
    ),
    modelIdx: index('stock_acc_model_idx').on(
      table.tenantId,
      table.branchId,
      table.compatibleModelId,
    ),
  }),
);
