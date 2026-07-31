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

import { fixedAssets } from './register.js';
import { amount, assetTable, quantity } from './_helpers.js';

export const furnitureItems = assetTable(
  'furniture_items',
  'am_furn',
  {
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    furnitureCode: varchar('furniture_code', { length: 80 }).notNull(),
    furnitureType: varchar('furniture_type', { length: 48 }).notNull(),
    materialType: varchar('material_type', { length: 80 }),
    color: varchar('color', { length: 80 }),
    dimensions: varchar('dimensions', { length: 160 }),
    roomId: uuid('room_id'),
    assignedToUserId: uuid('assigned_to_user_id'),
    conditionGrade: varchar('condition_grade', { length: 32 }).default('good').notNull(),
    purchaseCost: amount('purchase_cost'),
  },
  (table) => ({
    codeUq: uniqueIndex('am_furn_code_uq').on(table.tenantId, table.furnitureCode),
  }),
);

export const equipmentItems = assetTable(
  'equipment_items',
  'am_equip',
  {
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    equipmentCode: varchar('equipment_code', { length: 80 }).notNull(),
    equipmentType: varchar('equipment_type', { length: 64 }).notNull(),
    manufacturerName: varchar('manufacturer_name', { length: 160 }),
    modelNumber: varchar('model_number', { length: 120 }),
    serialNumber: varchar('serial_number', { length: 120 }),
    installedOn: date('installed_on'),
    commissioningDate: date('commissioning_date'),
    capacityDescription: varchar('capacity_description', { length: 160 }),
    operatingLocationId: uuid('operating_location_id'),
    requiresCalibration: boolean('requires_calibration').default(false).notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('am_equip_code_uq').on(table.tenantId, table.equipmentCode),
  }),
);

export const equipmentCalibrations = assetTable(
  'equipment_calibrations',
  'am_calib',
  {
    equipmentId: uuid('equipment_id')
      .notNull()
      .references(() => equipmentItems.id),
    calibrationNumber: varchar('calibration_number', { length: 80 }).notNull(),
    calibrationType: varchar('calibration_type', { length: 48 }).notNull(),
    calibratedBy: varchar('calibrated_by', { length: 160 }),
    calibratedOn: date('calibrated_on').notNull(),
    nextDueOn: date('next_due_on'),
    certificateNumber: varchar('certificate_number', { length: 120 }),
    result: varchar('result', { length: 32 }).default('pass').notNull(),
    varianceObserved: varchar('variance_observed', { length: 160 }),
  },
  (table) => ({
    calibrationUq: uniqueIndex('am_calib_no_uq').on(table.tenantId, table.calibrationNumber),
  }),
);

export const equipmentMaintenance = assetTable(
  'equipment_maintenance',
  'am_equip_maint',
  {
    equipmentId: uuid('equipment_id')
      .notNull()
      .references(() => equipmentItems.id),
    maintenanceNumber: varchar('maintenance_number', { length: 80 }).notNull(),
    maintenanceType: varchar('maintenance_type', { length: 48 }).notNull(),
    openedAt: timestamp('opened_at', { withTimezone: true }).defaultNow().notNull(),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    downtimeMinutes: integer('downtime_minutes').default(0).notNull(),
    serviceProviderVendorId: uuid('service_provider_vendor_id'),
    partsCostAmount: amount('parts_cost_amount'),
    labourCostAmount: amount('labour_cost_amount'),
    remarks: text('remarks'),
  },
  (table) => ({
    maintenanceUq: uniqueIndex('am_equip_maint_no_uq').on(table.tenantId, table.maintenanceNumber),
  }),
);

export const furnitureAssignments = assetTable('furniture_assignments', 'am_furn_assign', {
  furnitureItemId: uuid('furniture_item_id')
    .notNull()
    .references(() => furnitureItems.id),
  assignedToUserId: uuid('assigned_to_user_id'),
  roomId: uuid('room_id'),
  assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
  returnedAt: timestamp('returned_at', { withTimezone: true }),
  conditionOut: varchar('condition_out', { length: 48 }),
  conditionIn: varchar('condition_in', { length: 48 }),
});

export const equipmentUsageLogs = assetTable('equipment_usage_logs', 'am_equip_usage', {
  equipmentId: uuid('equipment_id')
    .notNull()
    .references(() => equipmentItems.id),
  usedBy: uuid('used_by').notNull(),
  usageType: varchar('usage_type', { length: 48 }).notNull(),
  startedAt: timestamp('started_at', { withTimezone: true }).notNull(),
  endedAt: timestamp('ended_at', { withTimezone: true }),
  meterReadingStart: quantity('meter_reading_start'),
  meterReadingEnd: quantity('meter_reading_end'),
  outputQuantity: quantity('output_quantity'),
  remarks: text('remarks'),
});

export const equipmentSpareParts = assetTable(
  'equipment_spare_parts',
  'am_equip_spare',
  {
    equipmentId: uuid('equipment_id')
      .notNull()
      .references(() => equipmentItems.id),
    partCode: varchar('part_code', { length: 80 }).notNull(),
    partName: varchar('part_name', { length: 160 }).notNull(),
    installedQuantity: quantity('installed_quantity'),
    minimumStockQuantity: quantity('minimum_stock_quantity'),
    lastReplacementOn: date('last_replacement_on'),
    nextReplacementDueOn: date('next_replacement_due_on'),
  },
  (table) => ({
    spareUq: uniqueIndex('am_equip_spare_uq').on(table.tenantId, table.equipmentId, table.partCode),
  }),
);
