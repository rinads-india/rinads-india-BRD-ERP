import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  time,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';
import { customers } from '../crm/customers.js';
import { enquiries } from '../crm/enquiries.js';
import { leads } from '../crm/leads.js';

export const testDriveVehicles = pgTable(
  'test_drive_vehicles',
  {
    ...auditColumns(),
    fleetCode: varchar('fleet_code', { length: 80 }).notNull(),
    vehicleId: uuid('vehicle_id'),
    registrationNumber: varchar('registration_number', { length: 30 }).notNull(),
    vin: varchar('vin', { length: 40 }),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantId: uuid('variant_id'),
    colorId: uuid('color_id'),
    fuelType: varchar('fuel_type', { length: 40 }),
    transmission: varchar('transmission', { length: 40 }),
    currentOdometer: integer('current_odometer').default(0).notNull(),
    vehicleStatus: varchar('vehicle_status', { length: 40 }).default('available').notNull(),
    homeLocationId: uuid('home_location_id'),
    insuranceExpiry: date('insurance_expiry'),
    pollutionExpiry: date('pollution_expiry'),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    fleetIdx: uniqueIndex('sales_td_vehicle_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.fleetCode,
    ),
    regIdx: uniqueIndex('sales_td_vehicle_reg_uidx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    statusIdx: index('sales_td_vehicle_status_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleStatus,
      table.isActive,
    ),
    modelIdx: index('sales_td_vehicle_model_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.modelCode,
    ),
  }),
);

export const testDriveRequests = pgTable(
  'test_drive_requests',
  {
    ...auditColumns(),
    requestNumber: varchar('request_number', { length: 40 }).notNull(),
    leadId: uuid('lead_id').references(() => leads.id),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    customerId: uuid('customer_id').references(() => customers.id),
    requestedBy: uuid('requested_by'),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantId: uuid('variant_id'),
    preferredLocation: varchar('preferred_location', { length: 180 }),
    pickupAddressId: uuid('pickup_address_id'),
    preferredDate: date('preferred_date').notNull(),
    preferredStartTime: time('preferred_start_time'),
    preferredEndTime: time('preferred_end_time'),
    requestSource: varchar('request_source', { length: 60 }).default('sales_executive').notNull(),
    status: varchar('status', { length: 40 }).default('requested').notNull(),
    specialInstructions: text('special_instructions'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_td_req_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.requestNumber,
    ),
    enquiryIdx: index('sales_td_req_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    customerIdx: index('sales_td_req_cust_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    preferredIdx: index('sales_td_req_pref_idx').on(
      table.tenantId,
      table.branchId,
      table.preferredDate,
      table.status,
    ),
  }),
);

export const testDriveSchedules = pgTable(
  'test_drive_schedules',
  {
    ...auditColumns(),
    requestId: uuid('request_id')
      .notNull()
      .references(() => testDriveRequests.id),
    vehicleId: uuid('vehicle_id').references(() => testDriveVehicles.id),
    driverUserId: uuid('driver_user_id'),
    salesExecutiveId: uuid('sales_executive_id'),
    scheduledStartAt: timestamp('scheduled_start_at', { withTimezone: true }).notNull(),
    scheduledEndAt: timestamp('scheduled_end_at', { withTimezone: true }).notNull(),
    routePlan: text('route_plan'),
    startLocation: varchar('start_location', { length: 180 }),
    endLocation: varchar('end_location', { length: 180 }),
    status: varchar('status', { length: 40 }).default('scheduled').notNull(),
    reminderSentAt: timestamp('reminder_sent_at', { withTimezone: true }),
    rescheduleCount: integer('reschedule_count').default(0).notNull(),
  },
  (table) => ({
    requestIdx: index('sales_td_sched_req_idx').on(table.tenantId, table.branchId, table.requestId),
    vehicleTimeIdx: index('sales_td_sched_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
      table.scheduledStartAt,
    ),
    execTimeIdx: index('sales_td_sched_exec_idx').on(
      table.tenantId,
      table.branchId,
      table.salesExecutiveId,
      table.scheduledStartAt,
    ),
  }),
);

export const driverAssignments = pgTable(
  'driver_assignments',
  {
    ...auditColumns(),
    scheduleId: uuid('schedule_id')
      .notNull()
      .references(() => testDriveSchedules.id),
    driverUserId: uuid('driver_user_id').notNull(),
    assignedBy: uuid('assigned_by'),
    assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('assigned').notNull(),
    notes: text('notes'),
  },
  (table) => ({
    scheduleIdx: index('sales_td_driver_sched_idx').on(
      table.tenantId,
      table.branchId,
      table.scheduleId,
    ),
    driverIdx: index('sales_td_driver_user_idx').on(
      table.tenantId,
      table.branchId,
      table.driverUserId,
      table.status,
    ),
  }),
);

export const testDrives = pgTable(
  'test_drives',
  {
    ...auditColumns(),
    testDriveNumber: varchar('test_drive_number', { length: 40 }).notNull(),
    requestId: uuid('request_id').references(() => testDriveRequests.id),
    scheduleId: uuid('schedule_id').references(() => testDriveSchedules.id),
    vehicleId: uuid('vehicle_id').references(() => testDriveVehicles.id),
    customerId: uuid('customer_id').references(() => customers.id),
    salesExecutiveId: uuid('sales_executive_id'),
    driverUserId: uuid('driver_user_id'),
    status: varchar('status', { length: 40 }).default('planned').notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    endedAt: timestamp('ended_at', { withTimezone: true }),
    startOdometer: integer('start_odometer'),
    endOdometer: integer('end_odometer'),
    routeDistanceKm: numeric('route_distance_km', { precision: 8, scale: 2 }),
    fuelUsedLitres: numeric('fuel_used_litres', { precision: 8, scale: 2 }),
    customerSignatureUrl: text('customer_signature_url'),
    licenseVerified: boolean('license_verified').default(false).notNull(),
    safetyBriefingCompleted: boolean('safety_briefing_completed').default(false).notNull(),
    incidentReported: boolean('incident_reported').default(false).notNull(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_td_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.testDriveNumber,
    ),
    requestIdx: index('sales_td_req_idx').on(table.tenantId, table.branchId, table.requestId),
    vehicleIdx: index('sales_td_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
      table.startedAt,
    ),
    customerIdx: index('sales_td_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
  }),
);

export const testDriveFeedback = pgTable(
  'test_drive_feedback',
  {
    ...auditColumns(),
    testDriveId: uuid('test_drive_id')
      .notNull()
      .references(() => testDrives.id),
    customerId: uuid('customer_id').references(() => customers.id),
    overallRating: integer('overall_rating').notNull(),
    vehicleRating: integer('vehicle_rating'),
    executiveRating: integer('executive_rating'),
    routeRating: integer('route_rating'),
    likes: text('likes'),
    dislikes: text('dislikes'),
    purchaseIntent: varchar('purchase_intent', { length: 40 }),
    nextStepPreference: varchar('next_step_preference', { length: 80 }),
    competitorComparison: jsonb('competitor_comparison').$type<Record<string, unknown>>(),
    feedbackSource: varchar('feedback_source', { length: 60 }).default('sales_app').notNull(),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    driveIdx: uniqueIndex('sales_td_feedback_drive_uidx').on(
      table.tenantId,
      table.branchId,
      table.testDriveId,
    ),
    ratingIdx: index('sales_td_feedback_rating_idx').on(
      table.tenantId,
      table.branchId,
      table.overallRating,
    ),
    intentIdx: index('sales_td_feedback_intent_idx').on(
      table.tenantId,
      table.branchId,
      table.purchaseIntent,
    ),
  }),
);
