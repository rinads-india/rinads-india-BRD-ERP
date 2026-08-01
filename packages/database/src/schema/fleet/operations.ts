import { sql } from 'drizzle-orm';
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

import { auditColumns, type JsonRecord } from '../_base.js';

const money = (name: string) => numeric(name, { precision: 14, scale: 2 }).default('0').notNull();
const rate = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const quantity = (name: string) =>
  numeric(name, { precision: 12, scale: 3 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name)
    .$type<JsonRecord>()
    .default(sql`'{}'::jsonb`)
    .notNull();

export const fleetTripStatusHistory = pgTable(
  'fleet_trip_status_history',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Trip Status History')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_trip_status_history_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_trip_status_history_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_trip_status_history_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_trip_status_history_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_trip_status_history_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetRouteOptimizationRuns = pgTable(
  'fleet_route_optimization_runs',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Route Optimization Runs')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_route_optimization_runs_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_route_optimization_runs_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_route_optimization_runs_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_route_optimization_runs_owner_idx').on(
      table.tenantId,
      table.ownerUserId,
    ),
    effectiveIdx: index('fleet_route_optimization_runs_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetRouteOptimizationStops = pgTable(
  'fleet_route_optimization_stops',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Route Optimization Stops')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_route_optimization_stops_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_route_optimization_stops_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_route_optimization_stops_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_route_optimization_stops_owner_idx').on(
      table.tenantId,
      table.ownerUserId,
    ),
    effectiveIdx: index('fleet_route_optimization_stops_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetDeliveryWindows = pgTable(
  'fleet_delivery_windows',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Delivery Windows')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_delivery_windows_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_delivery_windows_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_delivery_windows_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_delivery_windows_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_delivery_windows_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetPdiMovementPlans = pgTable(
  'fleet_pdi_movement_plans',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Pdi Movement Plans')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_pdi_movement_plans_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_pdi_movement_plans_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_pdi_movement_plans_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_pdi_movement_plans_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_pdi_movement_plans_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetPdiMovementSteps = pgTable(
  'fleet_pdi_movement_steps',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Pdi Movement Steps')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_pdi_movement_steps_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_pdi_movement_steps_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_pdi_movement_steps_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_pdi_movement_steps_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_pdi_movement_steps_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetEvChargingSessions = pgTable(
  'fleet_ev_charging_sessions',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Ev Charging Sessions')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_ev_charging_sessions_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_ev_charging_sessions_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_ev_charging_sessions_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_ev_charging_sessions_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_ev_charging_sessions_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetFastagAccounts = pgTable(
  'fleet_fastag_accounts',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Fastag Accounts')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_fastag_accounts_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_fastag_accounts_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_fastag_accounts_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_fastag_accounts_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_fastag_accounts_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetFastagRecharges = pgTable(
  'fleet_fastag_recharges',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Fastag Recharges')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_fastag_recharges_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_fastag_recharges_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_fastag_recharges_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_fastag_recharges_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_fastag_recharges_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetFastagStatements = pgTable(
  'fleet_fastag_statements',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Fastag Statements')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_fastag_statements_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_fastag_statements_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_fastag_statements_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_fastag_statements_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_fastag_statements_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetFuelPolicyRules = pgTable(
  'fleet_fuel_policy_rules',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Fuel Policy Rules')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_fuel_policy_rules_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_fuel_policy_rules_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_fuel_policy_rules_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_fuel_policy_rules_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_fuel_policy_rules_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetDriverDeviceAssignments = pgTable(
  'fleet_driver_device_assignments',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Driver Device Assignments')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_driver_device_assignments_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_driver_device_assignments_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_driver_device_assignments_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_driver_device_assignments_owner_idx').on(
      table.tenantId,
      table.ownerUserId,
    ),
    effectiveIdx: index('fleet_driver_device_assignments_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetSafetyChecklists = pgTable(
  'fleet_safety_checklists',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Safety Checklists')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_safety_checklists_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_safety_checklists_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_safety_checklists_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_safety_checklists_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_safety_checklists_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetSafetyChecklistItems = pgTable(
  'fleet_safety_checklist_items',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Safety Checklist Items')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_safety_checklist_items_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_safety_checklist_items_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_safety_checklist_items_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_safety_checklist_items_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_safety_checklist_items_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetEmergencyContacts = pgTable(
  'fleet_emergency_contacts',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Emergency Contacts')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_emergency_contacts_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_emergency_contacts_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_emergency_contacts_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_emergency_contacts_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_emergency_contacts_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetVendorSlaScorecards = pgTable(
  'fleet_vendor_sla_scorecards',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Vendor Sla Scorecards')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_vendor_sla_scorecards_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_vendor_sla_scorecards_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_vendor_sla_scorecards_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_vendor_sla_scorecards_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_vendor_sla_scorecards_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetCostAllocations = pgTable(
  'fleet_cost_allocations',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Cost Allocations')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_cost_allocations_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_cost_allocations_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_cost_allocations_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_cost_allocations_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_cost_allocations_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const fleetPermitRenewals = pgTable(
  'fleet_permit_renewals',
  {
    ...auditColumns(),
    businessCode: varchar('business_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 180 })
      .default('Fleet Permit Renewals')
      .notNull(),
    externalReference: varchar('external_reference', { length: 120 }),
    effectiveFrom: date('effective_from'),
    effectiveTo: date('effective_to'),
    operationCode: varchar('operation_code', { length: 80 }).notNull(),
    routeId: uuid('route_id'),
    driverId: uuid('driver_id'),
    vehicleId: uuid('vehicle_id'),
    runDate: date('run_date'),
    plannedStartAt: timestamp('planned_start_at', { withTimezone: true }),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    plannedDistanceKm: quantity('planned_distance_km'),
    actualDistanceKm: quantity('actual_distance_km'),
    costAmount: money('cost_amount'),
    slaScore: rate('sla_score'),
    ownerUserId: uuid('owner_user_id'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
    remarks: text('remarks'),
    details: jsonRecord('details'),
  },
  (table) => ({
    codeUq: uniqueIndex('fleet_permit_renewals_business_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.businessCode,
    ),
    tenantBranchIdx: index('fleet_permit_renewals_tenant_branch_idx').on(
      table.tenantId,
      table.branchId,
      table.deletedAt,
    ),
    statusIdx: index('fleet_permit_renewals_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    ownerIdx: index('fleet_permit_renewals_owner_idx').on(table.tenantId, table.ownerUserId),
    effectiveIdx: index('fleet_permit_renewals_effective_idx').on(
      table.tenantId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);
