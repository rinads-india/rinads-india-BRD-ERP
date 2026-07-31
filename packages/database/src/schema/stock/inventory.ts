import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';
import { vehicleColors, vehicleVariants } from './catalog.js';

export const stockLocations = pgTable(
  'stock_locations',
  {
    ...auditColumns(),
    locationCode: varchar('location_code', { length: 80 }).notNull(),
    locationName: varchar('location_name', { length: 180 }).notNull(),
    locationType: varchar('location_type', { length: 60 }).notNull(),
    addressLine1: varchar('address_line1', { length: 180 }),
    city: varchar('city', { length: 100 }),
    state: varchar('state', { length: 100 }),
    pincode: varchar('pincode', { length: 12 }),
    capacityUnits: integer('capacity_units'),
    managerUserId: uuid('manager_user_id'),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_loc_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.locationCode,
    ),
    typeIdx: index('stock_loc_type_idx').on(
      table.tenantId,
      table.branchId,
      table.locationType,
      table.isActive,
    ),
  }),
);

export const vehicles = pgTable(
  'vehicles',
  {
    ...auditColumns(),
    stockNumber: varchar('stock_number', { length: 40 }).notNull(),
    variantId: uuid('variant_id')
      .notNull()
      .references(() => vehicleVariants.id),
    colorId: uuid('color_id').references(() => vehicleColors.id),
    vin: varchar('vin', { length: 40 }).notNull(),
    chassisNumber: varchar('chassis_number', { length: 60 }).notNull(),
    engineNumber: varchar('engine_number', { length: 60 }),
    keyNumber: varchar('key_number', { length: 40 }),
    manufacturingMonth: integer('manufacturing_month'),
    manufacturingYear: integer('manufacturing_year'),
    modelYear: integer('model_year'),
    invoiceNumber: varchar('invoice_number', { length: 80 }),
    invoiceDate: date('invoice_date'),
    invoiceValue: numeric('invoice_value', { precision: 14, scale: 2 }),
    landedCost: numeric('landed_cost', { precision: 14, scale: 2 }),
    stockStatus: varchar('stock_status', { length: 40 }).default('available').notNull(),
    ownershipStatus: varchar('ownership_status', { length: 40 }).default('dealer_owned').notNull(),
    currentLocationId: uuid('current_location_id').references(() => stockLocations.id),
    currentYardPositionId: uuid('current_yard_position_id'),
    allocatedBookingId: uuid('allocated_booking_id'),
    receivedAt: timestamp('received_at', { withTimezone: true }),
    availableAt: timestamp('available_at', { withTimezone: true }),
    blockedAt: timestamp('blocked_at', { withTimezone: true }),
    soldAt: timestamp('sold_at', { withTimezone: true }),
    pdiStatus: varchar('pdi_status', { length: 40 }).default('pending').notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    stockNoIdx: uniqueIndex('stock_vehicle_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.stockNumber,
    ),
    vinIdx: uniqueIndex('stock_vehicle_vin_uidx').on(table.tenantId, table.branchId, table.vin),
    chassisIdx: uniqueIndex('stock_vehicle_chassis_uidx').on(
      table.tenantId,
      table.branchId,
      table.chassisNumber,
    ),
    statusIdx: index('stock_vehicle_status_idx').on(
      table.tenantId,
      table.branchId,
      table.stockStatus,
      table.deletedAt,
    ),
    variantIdx: index('stock_vehicle_variant_idx').on(
      table.tenantId,
      table.branchId,
      table.variantId,
      table.colorId,
    ),
    locationIdx: index('stock_vehicle_location_idx').on(
      table.tenantId,
      table.branchId,
      table.currentLocationId,
    ),
  }),
);

export const vehicleVins = pgTable(
  'vehicle_vins',
  {
    ...auditColumns(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    vin: varchar('vin', { length: 40 }).notNull(),
    chassisNumber: varchar('chassis_number', { length: 60 }).notNull(),
    engineNumber: varchar('engine_number', { length: 60 }),
    barcodeValue: varchar('barcode_value', { length: 120 }),
    qrCodeUrl: text('qr_code_url'),
    verificationStatus: varchar('verification_status', { length: 40 })
      .default('unverified')
      .notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
  },
  (table) => ({
    vehicleIdx: uniqueIndex('stock_vin_vehicle_uidx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
    vinIdx: uniqueIndex('stock_vin_vin_uidx').on(table.tenantId, table.branchId, table.vin),
    chassisIdx: uniqueIndex('stock_vin_chassis_uidx').on(
      table.tenantId,
      table.branchId,
      table.chassisNumber,
    ),
  }),
);

export const stockReceipts = pgTable(
  'stock_receipts',
  {
    ...auditColumns(),
    receiptNumber: varchar('receipt_number', { length: 40 }).notNull(),
    receiptType: varchar('receipt_type', { length: 60 }).notNull(),
    sourceType: varchar('source_type', { length: 60 }).notNull(),
    sourceReference: varchar('source_reference', { length: 120 }),
    oemInvoiceNumber: varchar('oem_invoice_number', { length: 80 }),
    transporterName: varchar('transporter_name', { length: 160 }),
    lrNumber: varchar('lr_number', { length: 80 }),
    receivedLocationId: uuid('received_location_id').references(() => stockLocations.id),
    receivedBy: uuid('received_by'),
    receivedAt: timestamp('received_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    totalVehicles: integer('total_vehicles').default(0).notNull(),
    acceptedVehicles: integer('accepted_vehicles').default(0).notNull(),
    damagedVehicles: integer('damaged_vehicles').default(0).notNull(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_receipt_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.receiptNumber,
    ),
    locationIdx: index('stock_receipt_loc_idx').on(
      table.tenantId,
      table.branchId,
      table.receivedLocationId,
    ),
    statusIdx: index('stock_receipt_status_idx').on(table.tenantId, table.branchId, table.status),
    receivedAtIdx: index('stock_receipt_time_idx').on(
      table.tenantId,
      table.branchId,
      table.receivedAt,
    ),
  }),
);

export const stockReceiptLines = pgTable(
  'stock_receipt_lines',
  {
    ...auditColumns(),
    receiptId: uuid('receipt_id')
      .notNull()
      .references(() => stockReceipts.id),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id),
    lineNumber: integer('line_number').notNull(),
    vin: varchar('vin', { length: 40 }).notNull(),
    variantId: uuid('variant_id').references(() => vehicleVariants.id),
    colorId: uuid('color_id').references(() => vehicleColors.id),
    invoiceValue: numeric('invoice_value', { precision: 14, scale: 2 }),
    freightAmount: numeric('freight_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    acceptanceStatus: varchar('acceptance_status', { length: 40 }).default('pending').notNull(),
    damageReported: boolean('damage_reported').default(false).notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    lineIdx: uniqueIndex('stock_receipt_line_uidx').on(
      table.tenantId,
      table.branchId,
      table.receiptId,
      table.lineNumber,
    ),
    vinIdx: index('stock_receipt_line_vin_idx').on(table.tenantId, table.branchId, table.vin),
    vehicleIdx: index('stock_receipt_line_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
  }),
);

export const yardPositions = pgTable(
  'yard_positions',
  {
    ...auditColumns(),
    locationId: uuid('location_id')
      .notNull()
      .references(() => stockLocations.id),
    positionCode: varchar('position_code', { length: 80 }).notNull(),
    zoneCode: varchar('zone_code', { length: 40 }),
    rowCode: varchar('row_code', { length: 40 }),
    bayNumber: varchar('bay_number', { length: 40 }),
    currentVehicleId: uuid('current_vehicle_id').references(() => vehicles.id),
    capacityUnits: integer('capacity_units').default(1).notNull(),
    isOccupied: boolean('is_occupied').default(false).notNull(),
    isBlocked: boolean('is_blocked').default(false).notNull(),
    blockReason: varchar('block_reason', { length: 160 }),
  },
  (table) => ({
    positionIdx: uniqueIndex('stock_yard_pos_uidx').on(
      table.tenantId,
      table.branchId,
      table.locationId,
      table.positionCode,
    ),
    occupancyIdx: index('stock_yard_occupancy_idx').on(
      table.tenantId,
      table.branchId,
      table.locationId,
      table.isOccupied,
    ),
    vehicleIdx: index('stock_yard_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.currentVehicleId,
    ),
  }),
);

export const stockMovements = pgTable(
  'stock_movements',
  {
    ...auditColumns(),
    movementNumber: varchar('movement_number', { length: 40 }).notNull(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    movementType: varchar('movement_type', { length: 60 }).notNull(),
    fromLocationId: uuid('from_location_id').references(() => stockLocations.id),
    toLocationId: uuid('to_location_id').references(() => stockLocations.id),
    fromYardPositionId: uuid('from_yard_position_id').references(() => yardPositions.id),
    toYardPositionId: uuid('to_yard_position_id').references(() => yardPositions.id),
    requestedBy: uuid('requested_by'),
    movedBy: uuid('moved_by'),
    movedAt: timestamp('moved_at', { withTimezone: true }).defaultNow().notNull(),
    movementReason: varchar('movement_reason', { length: 160 }),
    referenceType: varchar('reference_type', { length: 60 }),
    referenceId: uuid('reference_id'),
    odometerReading: integer('odometer_reading'),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_move_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.movementNumber,
    ),
    vehicleIdx: index('stock_move_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
      table.movedAt,
    ),
    typeIdx: index('stock_move_type_idx').on(table.tenantId, table.branchId, table.movementType),
    refIdx: index('stock_move_ref_idx').on(
      table.tenantId,
      table.branchId,
      table.referenceType,
      table.referenceId,
    ),
  }),
);

export const stockAgingSnapshots = pgTable(
  'stock_aging_snapshots',
  {
    ...auditColumns(),
    snapshotDate: date('snapshot_date').notNull(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    variantId: uuid('variant_id').references(() => vehicleVariants.id),
    colorId: uuid('color_id').references(() => vehicleColors.id),
    locationId: uuid('location_id').references(() => stockLocations.id),
    stockStatus: varchar('stock_status', { length: 40 }).notNull(),
    daysInStock: integer('days_in_stock').notNull(),
    agingBucket: varchar('aging_bucket', { length: 40 }).notNull(),
    invoiceValue: numeric('invoice_value', { precision: 14, scale: 2 }),
    carryingCost: numeric('carrying_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    discountRecommended: numeric('discount_recommended', { precision: 14, scale: 2 }),
    riskLevel: varchar('risk_level', { length: 40 }).default('normal').notNull(),
  },
  (table) => ({
    snapshotIdx: uniqueIndex('stock_aging_snapshot_uidx').on(
      table.tenantId,
      table.branchId,
      table.snapshotDate,
      table.vehicleId,
    ),
    bucketIdx: index('stock_aging_bucket_idx').on(
      table.tenantId,
      table.branchId,
      table.agingBucket,
    ),
    locationIdx: index('stock_aging_location_idx').on(
      table.tenantId,
      table.branchId,
      table.locationId,
      table.daysInStock,
    ),
  }),
);
