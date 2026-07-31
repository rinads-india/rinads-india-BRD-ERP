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
import { amount, assetTable, quantity } from './_helpers.js';

export const demoVehicles = assetTable(
  'demo_vehicles',
  'am_demo',
  {
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    vehicleNumber: varchar('vehicle_number', { length: 40 }).notNull(),
    registrationNumber: varchar('registration_number', { length: 24 }),
    vin: varchar('vin', { length: 32 }).notNull(),
    engineNumber: varchar('engine_number', { length: 80 }),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantCode: varchar('variant_code', { length: 80 }),
    colorCode: varchar('color_code', { length: 80 }),
    fuelType: varchar('fuel_type', { length: 40 }),
    transmission: varchar('transmission', { length: 40 }),
    currentLocationId: uuid('current_location_id').references(() => assetLocations.id),
    currentOdometer: integer('current_odometer').default(0).notNull(),
    demoStartDate: date('demo_start_date').notNull(),
    demoEndDate: date('demo_end_date'),
  },
  (table) => ({
    vinUq: uniqueIndex('am_demo_vin_uq').on(table.tenantId, table.vin),
    vehicleUq: uniqueIndex('am_demo_no_uq').on(table.tenantId, table.vehicleNumber),
  }),
);

export const demoVehicleAssignments = assetTable('demo_vehicle_assignments', 'am_demo_assign', {
  demoVehicleId: uuid('demo_vehicle_id')
    .notNull()
    .references(() => demoVehicles.id),
  assignedToUserId: uuid('assigned_to_user_id').notNull(),
  assignmentType: varchar('assignment_type', { length: 48 }).notNull(),
  assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
  expectedReturnAt: timestamp('expected_return_at', { withTimezone: true }),
  returnedAt: timestamp('returned_at', { withTimezone: true }),
  odometerOut: integer('odometer_out').notNull(),
  odometerIn: integer('odometer_in'),
  fuelLevelOutPercent: quantity('fuel_level_out_percent'),
  fuelLevelInPercent: quantity('fuel_level_in_percent'),
  remarks: text('remarks'),
});

export const demoVehicleUsages = assetTable('demo_vehicle_usages', 'am_demo_usage', {
  demoVehicleId: uuid('demo_vehicle_id')
    .notNull()
    .references(() => demoVehicles.id),
  assignmentId: uuid('assignment_id').references(() => demoVehicleAssignments.id),
  usageType: varchar('usage_type', { length: 48 }).notNull(),
  customerId: uuid('customer_id'),
  leadId: uuid('lead_id'),
  routeDescription: text('route_description'),
  startedAt: timestamp('started_at', { withTimezone: true }).notNull(),
  endedAt: timestamp('ended_at', { withTimezone: true }),
  startOdometer: integer('start_odometer').notNull(),
  endOdometer: integer('end_odometer'),
  distanceKm: quantity('distance_km'),
});

export const demoVehicleMaintenance = assetTable(
  'demo_vehicle_maintenance',
  'am_demo_maint',
  {
    demoVehicleId: uuid('demo_vehicle_id')
      .notNull()
      .references(() => demoVehicles.id),
    maintenanceNumber: varchar('maintenance_number', { length: 80 }).notNull(),
    maintenanceType: varchar('maintenance_type', { length: 48 }).notNull(),
    openedAt: timestamp('opened_at', { withTimezone: true }).defaultNow().notNull(),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    odometerReading: integer('odometer_reading'),
    serviceProvider: varchar('service_provider', { length: 160 }),
    estimatedAmount: amount('estimated_amount'),
    actualAmount: amount('actual_amount'),
    remarks: text('remarks'),
  },
  (table) => ({
    maintenanceUq: uniqueIndex('am_demo_maint_no_uq').on(table.tenantId, table.maintenanceNumber),
  }),
);

export const demoVehicleInsurance = assetTable(
  'demo_vehicle_insurance',
  'am_demo_ins',
  {
    demoVehicleId: uuid('demo_vehicle_id')
      .notNull()
      .references(() => demoVehicles.id),
    policyNumber: varchar('policy_number', { length: 120 }).notNull(),
    insurerName: varchar('insurer_name', { length: 160 }).notNull(),
    coverageType: varchar('coverage_type', { length: 48 }).notNull(),
    policyStartDate: date('policy_start_date').notNull(),
    policyEndDate: date('policy_end_date').notNull(),
    insuredDeclaredValue: amount('insured_declared_value'),
    premiumAmount: amount('premium_amount'),
    claimCount: integer('claim_count').default(0).notNull(),
  },
  (table) => ({
    policyUq: uniqueIndex('am_demo_ins_policy_uq').on(table.tenantId, table.policyNumber),
  }),
);

export const demoOdometerLogs = assetTable('demo_odometer_logs', 'am_demo_odo', {
  demoVehicleId: uuid('demo_vehicle_id')
    .notNull()
    .references(() => demoVehicles.id),
  loggedAt: timestamp('logged_at', { withTimezone: true }).defaultNow().notNull(),
  odometerReading: integer('odometer_reading').notNull(),
  sourceType: varchar('source_type', { length: 48 }).notNull(),
  sourceReferenceId: uuid('source_reference_id'),
  loggedBy: uuid('logged_by'),
  remarks: text('remarks'),
});

export const demoVehicleFuelCards = assetTable('demo_vehicle_fuel_cards', 'am_demo_fuel', {
  demoVehicleId: uuid('demo_vehicle_id')
    .notNull()
    .references(() => demoVehicles.id),
  cardNumberMasked: varchar('card_number_masked', { length: 40 }).notNull(),
  providerName: varchar('provider_name', { length: 120 }).notNull(),
  monthlyLimitAmount: amount('monthly_limit_amount'),
  issuedOn: date('issued_on').notNull(),
  expiresOn: date('expires_on'),
  isActive: boolean('is_active').default(true).notNull(),
});

export const demoVehicleTripExpenses = assetTable('demo_vehicle_trip_expenses', 'am_demo_exp', {
  usageId: uuid('usage_id')
    .notNull()
    .references(() => demoVehicleUsages.id),
  expenseType: varchar('expense_type', { length: 48 }).notNull(),
  expenseDate: date('expense_date').notNull(),
  amount: amount('amount'),
  paidBy: uuid('paid_by'),
  receiptObjectId: uuid('receipt_object_id'),
  reimbursedAt: timestamp('reimbursed_at', { withTimezone: true }),
});

export const demoVehicleDamageReports = assetTable(
  'demo_vehicle_damage_reports',
  'am_demo_damage',
  {
    demoVehicleId: uuid('demo_vehicle_id')
      .notNull()
      .references(() => demoVehicles.id),
    reportNumber: varchar('report_number', { length: 80 }).notNull(),
    reportedBy: uuid('reported_by').notNull(),
    reportedAt: timestamp('reported_at', { withTimezone: true }).defaultNow().notNull(),
    severity: varchar('severity', { length: 32 }).notNull(),
    damageDescription: text('damage_description').notNull(),
    estimatedRepairAmount: amount('estimated_repair_amount'),
    recoveredAmount: amount('recovered_amount'),
  },
  (table) => ({
    reportUq: uniqueIndex('am_demo_damage_no_uq').on(table.tenantId, table.reportNumber),
  }),
);

export const demoVehicleCleaningLogs = assetTable('demo_vehicle_cleaning_logs', 'am_demo_clean', {
  demoVehicleId: uuid('demo_vehicle_id')
    .notNull()
    .references(() => demoVehicles.id),
  cleanedAt: timestamp('cleaned_at', { withTimezone: true }).defaultNow().notNull(),
  cleaningType: varchar('cleaning_type', { length: 48 }).notNull(),
  performedBy: uuid('performed_by'),
  vendorId: uuid('vendor_id'),
  costAmount: amount('cost_amount'),
  nextDueAt: timestamp('next_due_at', { withTimezone: true }),
  remarks: text('remarks'),
});
