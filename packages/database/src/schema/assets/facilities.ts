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

import { assetLocations, fixedAssets } from './register.js';
import { amount, assetTable, quantity, rate } from './_helpers.js';

export const buildings = assetTable(
  'buildings',
  'am_bldg',
  {
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    buildingCode: varchar('building_code', { length: 80 }).notNull(),
    buildingName: varchar('building_name', { length: 160 }).notNull(),
    locationId: uuid('location_id').references(() => assetLocations.id),
    ownershipType: varchar('ownership_type', { length: 48 }).notNull(),
    address: text('address'),
    builtUpAreaSqft: quantity('built_up_area_sqft'),
    rentableAreaSqft: quantity('rentable_area_sqft'),
    occupancyCapacity: integer('occupancy_capacity'),
    openedOn: date('opened_on'),
  },
  (table) => ({
    codeUq: uniqueIndex('am_bldg_code_uq').on(table.tenantId, table.buildingCode),
  }),
);

export const floors = assetTable(
  'floors',
  'am_floor',
  {
    buildingId: uuid('building_id')
      .notNull()
      .references(() => buildings.id),
    floorCode: varchar('floor_code', { length: 80 }).notNull(),
    floorName: varchar('floor_name', { length: 160 }).notNull(),
    floorNumber: integer('floor_number').notNull(),
    areaSqft: quantity('area_sqft'),
    occupancyCapacity: integer('occupancy_capacity'),
    emergencyExitCount: integer('emergency_exit_count').default(0).notNull(),
  },
  (table) => ({
    floorUq: uniqueIndex('am_floor_code_uq').on(table.tenantId, table.buildingId, table.floorCode),
  }),
);

export const rooms = assetTable(
  'rooms',
  'am_room',
  {
    floorId: uuid('floor_id')
      .notNull()
      .references(() => floors.id),
    roomCode: varchar('room_code', { length: 80 }).notNull(),
    roomName: varchar('room_name', { length: 160 }).notNull(),
    roomType: varchar('room_type', { length: 48 }).notNull(),
    areaSqft: quantity('area_sqft'),
    seatCapacity: integer('seat_capacity'),
    accessRestrictionLevel: varchar('access_restriction_level', { length: 32 })
      .default('standard')
      .notNull(),
    isBookable: boolean('is_bookable').default(false).notNull(),
  },
  (table) => ({
    roomUq: uniqueIndex('am_room_code_uq').on(table.tenantId, table.floorId, table.roomCode),
  }),
);

export const facilityLeases = assetTable(
  'facility_leases',
  'am_lease',
  {
    buildingId: uuid('building_id')
      .notNull()
      .references(() => buildings.id),
    leaseNumber: varchar('lease_number', { length: 80 }).notNull(),
    lessorName: varchar('lessor_name', { length: 200 }).notNull(),
    leaseType: varchar('lease_type', { length: 48 }).notNull(),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    monthlyRentAmount: amount('monthly_rent_amount'),
    securityDepositAmount: amount('security_deposit_amount'),
    escalationPercent: rate('escalation_percent'),
    renewalNoticeDays: integer('renewal_notice_days').default(60).notNull(),
  },
  (table) => ({
    leaseUq: uniqueIndex('am_lease_no_uq').on(table.tenantId, table.leaseNumber),
  }),
);

export const facilityUtilities = assetTable(
  'facility_utilities',
  'am_util',
  {
    buildingId: uuid('building_id')
      .notNull()
      .references(() => buildings.id),
    utilityCode: varchar('utility_code', { length: 80 }).notNull(),
    utilityType: varchar('utility_type', { length: 48 }).notNull(),
    providerName: varchar('provider_name', { length: 160 }).notNull(),
    consumerNumber: varchar('consumer_number', { length: 120 }).notNull(),
    meterNumber: varchar('meter_number', { length: 120 }),
    billingCycle: varchar('billing_cycle', { length: 48 }),
    averageMonthlyConsumption: quantity('average_monthly_consumption'),
  },
  (table) => ({
    utilityUq: uniqueIndex('am_util_code_uq').on(table.tenantId, table.utilityCode),
  }),
);

export const facilityUtilityBills = assetTable(
  'facility_utility_bills',
  'am_util_bill',
  {
    utilityId: uuid('utility_id')
      .notNull()
      .references(() => facilityUtilities.id),
    billNumber: varchar('bill_number', { length: 120 }).notNull(),
    billDate: date('bill_date').notNull(),
    dueDate: date('due_date'),
    periodStart: date('period_start').notNull(),
    periodEnd: date('period_end').notNull(),
    openingReading: quantity('opening_reading'),
    closingReading: quantity('closing_reading'),
    consumptionUnits: quantity('consumption_units'),
    billAmount: amount('bill_amount'),
    paidAt: timestamp('paid_at', { withTimezone: true }),
  },
  (table) => ({
    billUq: uniqueIndex('am_util_bill_uq').on(table.tenantId, table.utilityId, table.billNumber),
  }),
);

export const facilityMaintenanceTickets = assetTable(
  'facility_maintenance_tickets',
  'am_fac_ticket',
  {
    ticketNumber: varchar('ticket_number', { length: 80 }).notNull(),
    buildingId: uuid('building_id').references(() => buildings.id),
    roomId: uuid('room_id').references(() => rooms.id),
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    issueType: varchar('issue_type', { length: 64 }).notNull(),
    priority: varchar('priority', { length: 24 }).default('normal').notNull(),
    reportedBy: uuid('reported_by').notNull(),
    reportedAt: timestamp('reported_at', { withTimezone: true }).defaultNow().notNull(),
    assignedTo: uuid('assigned_to'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    description: text('description').notNull(),
  },
  (table) => ({
    ticketUq: uniqueIndex('am_fac_ticket_no_uq').on(table.tenantId, table.ticketNumber),
  }),
);

export const facilityMaintenanceWorkOrders = assetTable(
  'facility_maintenance_work_orders',
  'am_fac_wo',
  {
    ticketId: uuid('ticket_id')
      .notNull()
      .references(() => facilityMaintenanceTickets.id),
    workOrderNumber: varchar('work_order_number', { length: 80 }).notNull(),
    workOrderType: varchar('work_order_type', { length: 48 }).notNull(),
    assignedVendorId: uuid('assigned_vendor_id'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    plannedEndAt: timestamp('planned_end_at', { withTimezone: true }),
    actualStartAt: timestamp('actual_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    estimatedAmount: amount('estimated_amount'),
    actualAmount: amount('actual_amount'),
    completionNotes: text('completion_notes'),
  },
  (table) => ({
    workOrderUq: uniqueIndex('am_fac_wo_no_uq').on(table.tenantId, table.workOrderNumber),
  }),
);

export const facilityServiceContracts = assetTable(
  'facility_service_contracts',
  'am_fac_contract',
  {
    buildingId: uuid('building_id')
      .notNull()
      .references(() => buildings.id),
    contractNumber: varchar('contract_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id'),
    serviceType: varchar('service_type', { length: 64 }).notNull(),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    contractAmount: amount('contract_amount'),
    slaHours: integer('sla_hours').default(24).notNull(),
  },
  (table) => ({
    contractUq: uniqueIndex('am_fac_contract_no_uq').on(table.tenantId, table.contractNumber),
  }),
);

export const facilityAccessCards = assetTable(
  'facility_access_cards',
  'am_access_card',
  {
    cardNumber: varchar('card_number', { length: 120 }).notNull(),
    assignedToUserId: uuid('assigned_to_user_id').notNull(),
    buildingId: uuid('building_id').references(() => buildings.id),
    accessLevel: varchar('access_level', { length: 48 }).notNull(),
    issuedOn: date('issued_on').notNull(),
    expiresOn: date('expires_on'),
    deactivatedOn: date('deactivated_on'),
    lostReportedAt: timestamp('lost_reported_at', { withTimezone: true }),
  },
  (table) => ({
    cardUq: uniqueIndex('am_access_card_uq').on(table.tenantId, table.cardNumber),
  }),
);

export const facilitySpaceAllocations = assetTable('facility_space_allocations', 'am_space_alloc', {
  roomId: uuid('room_id')
    .notNull()
    .references(() => rooms.id),
  departmentId: uuid('department_id'),
  teamId: uuid('team_id'),
  allocatedSeats: integer('allocated_seats').default(0).notNull(),
  allocatedAreaSqft: quantity('allocated_area_sqft'),
  effectiveFrom: date('effective_from').notNull(),
  effectiveTo: date('effective_to'),
  allocationPurpose: varchar('allocation_purpose', { length: 120 }),
});

export const facilitySafetyInspections = assetTable(
  'facility_safety_inspections',
  'am_safety',
  {
    inspectionNumber: varchar('inspection_number', { length: 80 }).notNull(),
    buildingId: uuid('building_id')
      .notNull()
      .references(() => buildings.id),
    inspectionType: varchar('inspection_type', { length: 48 }).notNull(),
    inspectedBy: uuid('inspected_by').notNull(),
    inspectedOn: date('inspected_on').notNull(),
    findingsCount: integer('findings_count').default(0).notNull(),
    criticalFindingsCount: integer('critical_findings_count').default(0).notNull(),
    nextInspectionOn: date('next_inspection_on'),
    remarks: text('remarks'),
  },
  (table) => ({
    inspectionUq: uniqueIndex('am_safety_no_uq').on(table.tenantId, table.inspectionNumber),
  }),
);

export const facilityEnergyMeters = assetTable(
  'facility_energy_meters',
  'am_energy_meter',
  {
    utilityId: uuid('utility_id')
      .notNull()
      .references(() => facilityUtilities.id),
    meterCode: varchar('meter_code', { length: 80 }).notNull(),
    meterType: varchar('meter_type', { length: 48 }).notNull(),
    installedOn: date('installed_on'),
    lastReadingAt: timestamp('last_reading_at', { withTimezone: true }),
    lastReadingValue: quantity('last_reading_value'),
    multiplierFactor: quantity('multiplier_factor'),
    isSmartMeter: boolean('is_smart_meter').default(false).notNull(),
  },
  (table) => ({
    meterUq: uniqueIndex('am_energy_meter_uq').on(table.tenantId, table.meterCode),
  }),
);
