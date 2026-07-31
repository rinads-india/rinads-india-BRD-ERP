import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { auditColumns } from '../_base.js';

export const deliveryPlans = pgTable(
  'delivery_plans',
  {
    ...auditColumns(),
    deliveryPlanNumber: varchar('delivery_plan_number', { length: 64 }).notNull(),
    salesBookingId: uuid('sales_booking_id').notNull(),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id').notNull(),
    vin: varchar('vin', { length: 64 }).notNull(),
    plannedDeliveryDate: date('planned_delivery_date').notNull(),
    plannedDeliverySlot: varchar('planned_delivery_slot', { length: 48 }),
    deliveryType: varchar('delivery_type', { length: 48 }).default('showroom').notNull(),
    deliveryLocation: text('delivery_location'),
    assignedDeliveryAdvisorId: uuid('assigned_delivery_advisor_id'),
    pdiRequired: boolean('pdi_required').default(true).notNull(),
    rtoClearanceRequired: boolean('rto_clearance_required').default(true).notNull(),
    financeClearanceRequired: boolean('finance_clearance_required').default(false).notNull(),
    insuranceClearanceRequired: boolean('insurance_clearance_required').default(true).notNull(),
    readinessStatus: varchar('readiness_status', { length: 32 }).default('pending').notNull(),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_plans_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_plans_status_idx').on(table.status),
    bookingIdx: index('delivery_plans_booking_id_idx').on(table.salesBookingId),
    customerIdx: index('delivery_plans_customer_id_idx').on(table.customerId),
    vehicleIdx: index('delivery_plans_vehicle_id_idx').on(table.vehicleId),
    advisorIdx: index('delivery_plans_advisor_id_idx').on(table.assignedDeliveryAdvisorId),
    tenantStatusIdx: index('delivery_plans_tenant_status_idx').on(table.tenantId, table.status),
    planNumberUq: uniqueIndex('delivery_plans_tenant_number_uq').on(
      table.tenantId,
      table.deliveryPlanNumber,
    ),
  }),
);

export const deliveryAppointments = pgTable(
  'delivery_appointments',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    appointmentNumber: varchar('appointment_number', { length: 64 }).notNull(),
    scheduledStartAt: timestamp('scheduled_start_at', { withTimezone: true }).notNull(),
    scheduledEndAt: timestamp('scheduled_end_at', { withTimezone: true }).notNull(),
    confirmedAt: timestamp('confirmed_at', { withTimezone: true }),
    reminderSentAt: timestamp('reminder_sent_at', { withTimezone: true }),
    customerContactName: varchar('customer_contact_name', { length: 120 }),
    customerContactPhone: varchar('customer_contact_phone', { length: 24 }),
    appointmentLocation: text('appointment_location'),
    rescheduleCount: integer('reschedule_count').default(0).notNull(),
    cancellationReason: text('cancellation_reason'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_appointments_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_appointments_status_idx').on(table.status),
    planIdx: index('delivery_appointments_plan_id_idx').on(table.deliveryPlanId),
    tenantStatusIdx: index('delivery_appointments_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    appointmentNumberUq: uniqueIndex('delivery_appointments_tenant_number_uq').on(
      table.tenantId,
      table.appointmentNumber,
    ),
  }),
);

export const deliveryChecklists = pgTable(
  'delivery_checklists',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    checklistNumber: varchar('checklist_number', { length: 64 }).notNull(),
    checklistType: varchar('checklist_type', { length: 48 }).notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    completedBy: uuid('completed_by'),
    totalItems: integer('total_items').default(0).notNull(),
    passedItems: integer('passed_items').default(0).notNull(),
    failedItems: integer('failed_items').default(0).notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_checklists_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_checklists_status_idx').on(table.status),
    planIdx: index('delivery_checklists_plan_id_idx').on(table.deliveryPlanId),
    completedByIdx: index('delivery_checklists_completed_by_idx').on(table.completedBy),
    tenantStatusIdx: index('delivery_checklists_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    checklistNumberUq: uniqueIndex('delivery_checklists_tenant_number_uq').on(
      table.tenantId,
      table.checklistNumber,
    ),
  }),
);

export const deliveryChecklistItems = pgTable(
  'delivery_checklist_items',
  {
    ...auditColumns(),
    deliveryChecklistId: uuid('delivery_checklist_id')
      .notNull()
      .references(() => deliveryChecklists.id),
    itemCode: varchar('item_code', { length: 48 }).notNull(),
    itemName: varchar('item_name', { length: 160 }).notNull(),
    itemCategory: varchar('item_category', { length: 64 }).notNull(),
    expectedValue: text('expected_value'),
    observedValue: text('observed_value'),
    result: varchar('result', { length: 32 }).default('pending').notNull(),
    mandatory: boolean('mandatory').default(true).notNull(),
    checkedBy: uuid('checked_by'),
    checkedAt: timestamp('checked_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_checklist_items_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_checklist_items_status_idx').on(table.status),
    checklistIdx: index('delivery_checklist_items_checklist_id_idx').on(table.deliveryChecklistId),
    checkedByIdx: index('delivery_checklist_items_checked_by_idx').on(table.checkedBy),
    tenantStatusIdx: index('delivery_checklist_items_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const deliveryEvents = pgTable(
  'delivery_events',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    eventType: varchar('event_type', { length: 64 }).notNull(),
    eventAt: timestamp('event_at', { withTimezone: true }).defaultNow().notNull(),
    eventBy: uuid('event_by'),
    location: text('location'),
    odometerReading: integer('odometer_reading'),
    notes: text('notes'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_events_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_events_status_idx').on(table.status),
    planIdx: index('delivery_events_plan_id_idx').on(table.deliveryPlanId),
    eventByIdx: index('delivery_events_event_by_idx').on(table.eventBy),
    tenantStatusIdx: index('delivery_events_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const deliveryHandovers = pgTable(
  'delivery_handovers',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    deliveryAppointmentId: uuid('delivery_appointment_id').references(
      () => deliveryAppointments.id,
    ),
    handoverNumber: varchar('handover_number', { length: 64 }).notNull(),
    handedOverAt: timestamp('handed_over_at', { withTimezone: true }),
    handedOverBy: uuid('handed_over_by'),
    receivedByName: varchar('received_by_name', { length: 160 }).notNull(),
    receivedByPhone: varchar('received_by_phone', { length: 24 }),
    relationshipToCustomer: varchar('relationship_to_customer', { length: 48 }),
    identityDocumentType: varchar('identity_document_type', { length: 48 }),
    identityDocumentNumber: varchar('identity_document_number', { length: 80 }),
    customerSignatureUrl: text('customer_signature_url'),
    odometerReading: integer('odometer_reading'),
    fuelLevelPercent: numeric('fuel_level_percent', { precision: 5, scale: 2 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_handovers_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_handovers_status_idx').on(table.status),
    planIdx: index('delivery_handovers_plan_id_idx').on(table.deliveryPlanId),
    appointmentIdx: index('delivery_handovers_appointment_id_idx').on(table.deliveryAppointmentId),
    handedOverByIdx: index('delivery_handovers_handed_over_by_idx').on(table.handedOverBy),
    tenantStatusIdx: index('delivery_handovers_tenant_status_idx').on(table.tenantId, table.status),
    handoverNumberUq: uniqueIndex('delivery_handovers_tenant_number_uq').on(
      table.tenantId,
      table.handoverNumber,
    ),
  }),
);

export const deliveryDocuments = pgTable(
  'delivery_documents',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    deliveryHandoverId: uuid('delivery_handover_id').references(() => deliveryHandovers.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentNumber: varchar('document_number', { length: 96 }),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    mimeType: varchar('mime_type', { length: 96 }),
    fileSizeBytes: integer('file_size_bytes'),
    customerVisible: boolean('customer_visible').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('uploaded').notNull(),
  },
  (table) => ({
    tenantIdx: index('delivery_documents_tenant_idx').on(table.tenantId),
    statusIdx: index('delivery_documents_status_idx').on(table.status),
    planIdx: index('delivery_documents_plan_id_idx').on(table.deliveryPlanId),
    handoverIdx: index('delivery_documents_handover_id_idx').on(table.deliveryHandoverId),
    tenantStatusIdx: index('delivery_documents_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const gatePasses = pgTable(
  'gate_passes',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    deliveryHandoverId: uuid('delivery_handover_id').references(() => deliveryHandovers.id),
    gatePassNumber: varchar('gate_pass_number', { length: 64 }).notNull(),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    issuedBy: uuid('issued_by'),
    securityClearedAt: timestamp('security_cleared_at', { withTimezone: true }),
    securityClearedBy: uuid('security_cleared_by'),
    exitGate: varchar('exit_gate', { length: 48 }),
    driverName: varchar('driver_name', { length: 120 }),
    driverPhone: varchar('driver_phone', { length: 24 }),
    vehicleNumber: varchar('vehicle_number', { length: 32 }),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    tenantIdx: index('gate_passes_tenant_idx').on(table.tenantId),
    statusIdx: index('gate_passes_status_idx').on(table.status),
    planIdx: index('gate_passes_plan_id_idx').on(table.deliveryPlanId),
    handoverIdx: index('gate_passes_handover_id_idx').on(table.deliveryHandoverId),
    issuedByIdx: index('gate_passes_issued_by_idx').on(table.issuedBy),
    tenantStatusIdx: index('gate_passes_tenant_status_idx').on(table.tenantId, table.status),
    gatePassNumberUq: uniqueIndex('gate_passes_tenant_number_uq').on(
      table.tenantId,
      table.gatePassNumber,
    ),
  }),
);

export const driverTrips = pgTable(
  'driver_trips',
  {
    ...auditColumns(),
    deliveryPlanId: uuid('delivery_plan_id')
      .notNull()
      .references(() => deliveryPlans.id),
    gatePassId: uuid('gate_pass_id').references(() => gatePasses.id),
    tripNumber: varchar('trip_number', { length: 64 }).notNull(),
    driverId: uuid('driver_id'),
    driverName: varchar('driver_name', { length: 120 }).notNull(),
    driverPhone: varchar('driver_phone', { length: 24 }),
    startLocation: text('start_location'),
    endLocation: text('end_location'),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    startOdometer: integer('start_odometer'),
    endOdometer: integer('end_odometer'),
    distanceKm: numeric('distance_km', { precision: 10, scale: 2 }),
    fuelExpenseAmount: numeric('fuel_expense_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    tollExpenseAmount: numeric('toll_expense_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    status: varchar('status', { length: 32 }).default('assigned').notNull(),
  },
  (table) => ({
    tenantIdx: index('driver_trips_tenant_idx').on(table.tenantId),
    statusIdx: index('driver_trips_status_idx').on(table.status),
    planIdx: index('driver_trips_plan_id_idx').on(table.deliveryPlanId),
    gatePassIdx: index('driver_trips_gate_pass_id_idx').on(table.gatePassId),
    driverIdx: index('driver_trips_driver_id_idx').on(table.driverId),
    tenantStatusIdx: index('driver_trips_tenant_status_idx').on(table.tenantId, table.status),
    tripNumberUq: uniqueIndex('driver_trips_tenant_number_uq').on(table.tenantId, table.tripNumber),
  }),
);
