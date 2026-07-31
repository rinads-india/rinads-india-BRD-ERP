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
import { vehicles } from './inventory.js';

export const transitShipments = pgTable(
  'transit_shipments',
  {
    ...auditColumns(),
    shipmentNumber: varchar('shipment_number', { length: 40 }).notNull(),
    oemDispatchRef: varchar('oem_dispatch_ref', { length: 120 }),
    transporterName: varchar('transporter_name', { length: 160 }).notNull(),
    transporterGstin: varchar('transporter_gstin', { length: 24 }),
    lrNumber: varchar('lr_number', { length: 80 }),
    truckNumber: varchar('truck_number', { length: 40 }),
    driverName: varchar('driver_name', { length: 120 }),
    driverMobile: varchar('driver_mobile', { length: 20 }),
    originLocation: varchar('origin_location', { length: 180 }).notNull(),
    destinationLocationId: uuid('destination_location_id'),
    dispatchedAt: timestamp('dispatched_at', { withTimezone: true }),
    expectedArrivalAt: timestamp('expected_arrival_at', { withTimezone: true }),
    arrivedAt: timestamp('arrived_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('in_transit').notNull(),
    totalVehicles: integer('total_vehicles').default(0).notNull(),
    freightAmount: numeric('freight_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    trackingUrl: text('tracking_url'),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_transit_ship_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.shipmentNumber,
    ),
    lrIdx: index('stock_transit_ship_lr_idx').on(table.tenantId, table.branchId, table.lrNumber),
    statusIdx: index('stock_transit_ship_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
    ),
    etaIdx: index('stock_transit_ship_eta_idx').on(
      table.tenantId,
      table.branchId,
      table.expectedArrivalAt,
    ),
  }),
);

export const transitVehicles = pgTable(
  'transit_vehicles',
  {
    ...auditColumns(),
    shipmentId: uuid('shipment_id')
      .notNull()
      .references(() => transitShipments.id),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id),
    vin: varchar('vin', { length: 40 }).notNull(),
    sequenceNumber: integer('sequence_number').notNull(),
    loadingPosition: varchar('loading_position', { length: 60 }),
    dispatchCondition: varchar('dispatch_condition', { length: 60 }).default('ok').notNull(),
    arrivalCondition: varchar('arrival_condition', { length: 60 }),
    receivedAt: timestamp('received_at', { withTimezone: true }),
    receivedBy: uuid('received_by'),
    status: varchar('status', { length: 40 }).default('in_transit').notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    lineIdx: uniqueIndex('stock_transit_vehicle_uidx').on(
      table.tenantId,
      table.branchId,
      table.shipmentId,
      table.sequenceNumber,
    ),
    vinIdx: index('stock_transit_vehicle_vin_idx').on(table.tenantId, table.branchId, table.vin),
    vehicleIdx: index('stock_transit_vehicle_id_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
  }),
);

export const damageRecords = pgTable(
  'damage_records',
  {
    ...auditColumns(),
    damageNumber: varchar('damage_number', { length: 40 }).notNull(),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id),
    transitVehicleId: uuid('transit_vehicle_id').references(() => transitVehicles.id),
    reportedAt: timestamp('reported_at', { withTimezone: true }).defaultNow().notNull(),
    reportedBy: uuid('reported_by'),
    damageSource: varchar('damage_source', { length: 60 }).notNull(),
    damageArea: varchar('damage_area', { length: 120 }).notNull(),
    damageType: varchar('damage_type', { length: 80 }).notNull(),
    severity: varchar('severity', { length: 40 }).default('minor').notNull(),
    estimatedRepairCost: numeric('estimated_repair_cost', { precision: 14, scale: 2 }),
    claimRequired: boolean('claim_required').default(false).notNull(),
    claimNumber: varchar('claim_number', { length: 120 }),
    repairStatus: varchar('repair_status', { length: 40 }).default('pending').notNull(),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    description: text('description'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_damage_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.damageNumber,
    ),
    vehicleIdx: index('stock_damage_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
    severityIdx: index('stock_damage_severity_idx').on(
      table.tenantId,
      table.branchId,
      table.severity,
      table.repairStatus,
    ),
  }),
);

export const damagePhotos = pgTable(
  'damage_photos',
  {
    ...auditColumns(),
    damageRecordId: uuid('damage_record_id')
      .notNull()
      .references(() => damageRecords.id),
    photoType: varchar('photo_type', { length: 60 }).notNull(),
    fileUrl: text('file_url').notNull(),
    thumbnailUrl: text('thumbnail_url'),
    fileHash: varchar('file_hash', { length: 128 }),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
    capturedBy: uuid('captured_by'),
    geoLatitude: numeric('geo_latitude', { precision: 10, scale: 7 }),
    geoLongitude: numeric('geo_longitude', { precision: 10, scale: 7 }),
    annotationPayload: jsonb('annotation_payload').$type<Record<string, unknown>>(),
  },
  (table) => ({
    damageIdx: index('stock_damage_photo_damage_idx').on(
      table.tenantId,
      table.branchId,
      table.damageRecordId,
    ),
    typeIdx: index('stock_damage_photo_type_idx').on(
      table.tenantId,
      table.branchId,
      table.photoType,
    ),
  }),
);

export const pdiChecklists = pgTable(
  'pdi_checklists',
  {
    ...auditColumns(),
    checklistCode: varchar('checklist_code', { length: 80 }).notNull(),
    checklistName: varchar('checklist_name', { length: 180 }).notNull(),
    brandCode: varchar('brand_code', { length: 40 }),
    modelCode: varchar('model_code', { length: 80 }),
    checklistType: varchar('checklist_type', { length: 60 }).default('standard').notNull(),
    versionNumber: integer('version_number').default(1).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    checklistItems: jsonb('checklist_items').$type<Record<string, unknown>[]>().notNull(),
    mandatoryPassPercentage: numeric('mandatory_pass_percentage', { precision: 5, scale: 2 })
      .default('100')
      .notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_pdi_check_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.checklistCode,
      table.versionNumber,
    ),
    modelIdx: index('stock_pdi_check_model_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.modelCode,
    ),
    activeIdx: index('stock_pdi_check_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
    ),
  }),
);

export const pdiInspections = pgTable(
  'pdi_inspections',
  {
    ...auditColumns(),
    inspectionNumber: varchar('inspection_number', { length: 40 }).notNull(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    checklistId: uuid('checklist_id').references(() => pdiChecklists.id),
    inspectionType: varchar('inspection_type', { length: 60 }).default('receipt').notNull(),
    inspectorUserId: uuid('inspector_user_id'),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    passPercentage: numeric('pass_percentage', { precision: 5, scale: 2 }),
    overallResult: varchar('overall_result', { length: 40 }),
    odometerReading: integer('odometer_reading'),
    batteryVoltage: numeric('battery_voltage', { precision: 5, scale: 2 }),
    fuelLevelPercent: integer('fuel_level_percent'),
    checklistResponses: jsonb('checklist_responses').$type<Record<string, unknown>>(),
    remarks: text('remarks'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_pdi_inspect_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.inspectionNumber,
    ),
    vehicleIdx: index('stock_pdi_inspect_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
    statusIdx: index('stock_pdi_inspect_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.completedAt,
    ),
  }),
);

export const pdiDefects = pgTable(
  'pdi_defects',
  {
    ...auditColumns(),
    inspectionId: uuid('inspection_id')
      .notNull()
      .references(() => pdiInspections.id),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id),
    defectCode: varchar('defect_code', { length: 80 }).notNull(),
    defectCategory: varchar('defect_category', { length: 80 }).notNull(),
    defectDescription: text('defect_description').notNull(),
    severity: varchar('severity', { length: 40 }).default('minor').notNull(),
    isBlockingDelivery: boolean('is_blocking_delivery').default(false).notNull(),
    assignedTo: uuid('assigned_to'),
    targetResolutionAt: timestamp('target_resolution_at', { withTimezone: true }),
    resolutionStatus: varchar('resolution_status', { length: 40 }).default('open').notNull(),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    resolutionNotes: text('resolution_notes'),
    repairCost: numeric('repair_cost', { precision: 14, scale: 2 }),
  },
  (table) => ({
    inspectionIdx: index('stock_pdi_defect_inspect_idx').on(
      table.tenantId,
      table.branchId,
      table.inspectionId,
    ),
    vehicleIdx: index('stock_pdi_defect_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
    blockingIdx: index('stock_pdi_defect_block_idx').on(
      table.tenantId,
      table.branchId,
      table.isBlockingDelivery,
      table.resolutionStatus,
    ),
  }),
);
