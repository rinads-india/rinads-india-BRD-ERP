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

export const serviceAppointments = pgTable(
  'service_appointments',
  {
    ...auditColumns(),
    appointmentNumber: varchar('appointment_number', { length: 64 }).notNull(),
    customerId: uuid('customer_id'),
    vehicleId: uuid('vehicle_id'),
    registrationNumber: varchar('registration_number', { length: 24 }).notNull(),
    vin: varchar('vin', { length: 32 }),
    customerName: varchar('customer_name', { length: 160 }).notNull(),
    customerPhone: varchar('customer_phone', { length: 24 }).notNull(),
    customerEmail: varchar('customer_email', { length: 180 }),
    serviceType: varchar('service_type', { length: 48 }).notNull(),
    serviceAdvisorId: uuid('service_advisor_id'),
    preferredTechnicianId: uuid('preferred_technician_id'),
    scheduledStartAt: timestamp('scheduled_start_at', { withTimezone: true }).notNull(),
    scheduledEndAt: timestamp('scheduled_end_at', { withTimezone: true }).notNull(),
    promisedReadyAt: timestamp('promised_ready_at', { withTimezone: true }),
    odometerReading: integer('odometer_reading'),
    pickupRequired: boolean('pickup_required').default(false).notNull(),
    dropRequired: boolean('drop_required').default(false).notNull(),
    waitingCustomer: boolean('waiting_customer').default(false).notNull(),
    sourceChannel: varchar('source_channel', { length: 48 }).default('walk_in').notNull(),
    bookingRemarks: text('booking_remarks'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_appt_number_uq').on(
      table.tenantId,
      table.branchId,
      table.appointmentNumber,
    ),
    tenantIdx: index('wrk_appt_tenant_idx').on(table.tenantId),
    branchIdx: index('wrk_appt_branch_idx').on(table.branchId),
    statusIdx: index('wrk_appt_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    scheduleIdx: index('wrk_appt_schedule_idx').on(
      table.tenantId,
      table.branchId,
      table.scheduledStartAt,
    ),
    vehicleIdx: index('wrk_appt_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    advisorIdx: index('wrk_appt_advisor_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAdvisorId,
    ),
    deletedAtIdx: index('wrk_appt_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentSlots = pgTable(
  'appointment_slots',
  {
    ...auditColumns(),
    slotCode: varchar('slot_code', { length: 64 }).notNull(),
    serviceDate: date('service_date').notNull(),
    startsAt: varchar('starts_at', { length: 8 }).notNull(),
    endsAt: varchar('ends_at', { length: 8 }).notNull(),
    serviceType: varchar('service_type', { length: 48 }).notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    maxAppointments: integer('max_appointments').default(0).notNull(),
    bookedAppointments: integer('booked_appointments').default(0).notNull(),
    waitlistCapacity: integer('waitlist_capacity').default(0).notNull(),
    isExpressSlot: boolean('is_express_slot').default(false).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    slotUq: uniqueIndex('wrk_appt_slots_code_uq').on(
      table.tenantId,
      table.branchId,
      table.slotCode,
    ),
    tenantIdx: index('wrk_appt_slots_tenant_idx').on(table.tenantId),
    branchIdx: index('wrk_appt_slots_branch_idx').on(table.branchId),
    dateIdx: index('wrk_appt_slots_date_idx').on(table.tenantId, table.branchId, table.serviceDate),
    statusIdx: index('wrk_appt_slots_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_slots_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentBayBookings = pgTable(
  'appointment_bay_bookings',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    appointmentSlotId: uuid('appointment_slot_id').references(() => appointmentSlots.id),
    bayId: uuid('bay_id').notNull(),
    bayCode: varchar('bay_code', { length: 48 }).notNull(),
    bookedStartAt: timestamp('booked_start_at', { withTimezone: true }).notNull(),
    bookedEndAt: timestamp('booked_end_at', { withTimezone: true }).notNull(),
    allocationType: varchar('allocation_type', { length: 48 }).default('planned').notNull(),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    releaseReason: text('release_reason'),
    status: varchar('status', { length: 32 }).default('booked').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_bay_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    bayTimeIdx: index('wrk_appt_bay_time_idx').on(
      table.tenantId,
      table.branchId,
      table.bayId,
      table.bookedStartAt,
    ),
    slotIdx: index('wrk_appt_bay_slot_idx').on(
      table.tenantId,
      table.branchId,
      table.appointmentSlotId,
    ),
    statusIdx: index('wrk_appt_bay_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_bay_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentReminders = pgTable(
  'appointment_reminders',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    reminderType: varchar('reminder_type', { length: 40 }).notNull(),
    channel: varchar('channel', { length: 40 }).notNull(),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    recipient: varchar('recipient', { length: 180 }).notNull(),
    templateCode: varchar('template_code', { length: 80 }),
    providerMessageId: varchar('provider_message_id', { length: 120 }),
    failureReason: text('failure_reason'),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_rem_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    scheduleIdx: index('wrk_appt_rem_schedule_idx').on(
      table.tenantId,
      table.branchId,
      table.scheduledAt,
    ),
    statusIdx: index('wrk_appt_rem_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_rem_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentNoShows = pgTable(
  'appointment_no_shows',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    markedAt: timestamp('marked_at', { withTimezone: true }).defaultNow().notNull(),
    markedBy: uuid('marked_by'),
    reasonCode: varchar('reason_code', { length: 64 }).notNull(),
    customerContactedAt: timestamp('customer_contacted_at', { withTimezone: true }),
    rescheduledAppointmentId: uuid('rescheduled_appointment_id').references(
      () => serviceAppointments.id,
    ),
    penaltyWaived: boolean('penalty_waived').default(true).notNull(),
    notes: text('notes'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_noshow_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    markedIdx: index('wrk_appt_noshow_marked_idx').on(
      table.tenantId,
      table.branchId,
      table.markedAt,
    ),
    statusIdx: index('wrk_appt_noshow_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_noshow_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentWaitlist = pgTable(
  'appointment_waitlist',
  {
    ...auditColumns(),
    waitlistNumber: varchar('waitlist_number', { length: 64 }).notNull(),
    customerId: uuid('customer_id'),
    vehicleId: uuid('vehicle_id'),
    registrationNumber: varchar('registration_number', { length: 24 }).notNull(),
    customerName: varchar('customer_name', { length: 160 }).notNull(),
    customerPhone: varchar('customer_phone', { length: 24 }).notNull(),
    requestedServiceType: varchar('requested_service_type', { length: 48 }).notNull(),
    requestedDateFrom: date('requested_date_from').notNull(),
    requestedDateTo: date('requested_date_to').notNull(),
    priorityScore: integer('priority_score').default(0).notNull(),
    convertedAppointmentId: uuid('converted_appointment_id').references(
      () => serviceAppointments.id,
    ),
    convertedAt: timestamp('converted_at', { withTimezone: true }),
    expiryAt: timestamp('expiry_at', { withTimezone: true }),
    notes: text('notes'),
    status: varchar('status', { length: 32 }).default('waiting').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_appt_wait_number_uq').on(
      table.tenantId,
      table.branchId,
      table.waitlistNumber,
    ),
    requestIdx: index('wrk_appt_wait_request_idx').on(
      table.tenantId,
      table.branchId,
      table.requestedDateFrom,
    ),
    vehicleIdx: index('wrk_appt_wait_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    statusIdx: index('wrk_appt_wait_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_wait_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentCancellations = pgTable(
  'appointment_cancellations',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }).defaultNow().notNull(),
    cancelledBy: uuid('cancelled_by'),
    cancelledByType: varchar('cancelled_by_type', { length: 40 }).notNull(),
    reasonCode: varchar('reason_code', { length: 64 }).notNull(),
    reasonNotes: text('reason_notes'),
    replacementAppointmentId: uuid('replacement_appointment_id').references(
      () => serviceAppointments.id,
    ),
    status: varchar('status', { length: 32 }).default('cancelled').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_cancel_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    cancelledIdx: index('wrk_appt_cancel_time_idx').on(
      table.tenantId,
      table.branchId,
      table.cancelledAt,
    ),
    statusIdx: index('wrk_appt_cancel_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_cancel_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentCustomerContacts = pgTable(
  'appointment_customer_contacts',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    contactChannel: varchar('contact_channel', { length: 40 }).notNull(),
    direction: varchar('direction', { length: 24 }).notNull(),
    contactedAt: timestamp('contacted_at', { withTimezone: true }).defaultNow().notNull(),
    contactedBy: uuid('contacted_by'),
    contactOutcome: varchar('contact_outcome', { length: 64 }).notNull(),
    summary: text('summary').notNull(),
    nextContactAt: timestamp('next_contact_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_contact_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    contactIdx: index('wrk_appt_contact_time_idx').on(
      table.tenantId,
      table.branchId,
      table.contactedAt,
    ),
    statusIdx: index('wrk_appt_contact_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_contact_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentPickupDropRequests = pgTable(
  'appointment_pickup_drop_requests',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    requestType: varchar('request_type', { length: 24 }).notNull(),
    address: jsonb('address').$type<JsonRecord>().default({}).notNull(),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }).notNull(),
    driverUserId: uuid('driver_user_id'),
    driverName: varchar('driver_name', { length: 160 }),
    driverPhone: varchar('driver_phone', { length: 24 }),
    odometerReading: integer('odometer_reading'),
    fuelLevelPercent: numeric('fuel_level_percent', { precision: 5, scale: 2 }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('requested').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_pickdrop_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    scheduleIdx: index('wrk_appt_pickdrop_schedule_idx').on(
      table.tenantId,
      table.branchId,
      table.scheduledAt,
    ),
    driverIdx: index('wrk_appt_pickdrop_driver_idx').on(
      table.tenantId,
      table.branchId,
      table.driverUserId,
    ),
    statusIdx: index('wrk_appt_pickdrop_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_pickdrop_deleted_idx').on(table.deletedAt),
  }),
);

export const appointmentConciergeNotes = pgTable(
  'appointment_concierge_notes',
  {
    ...auditColumns(),
    serviceAppointmentId: uuid('service_appointment_id')
      .notNull()
      .references(() => serviceAppointments.id),
    noteType: varchar('note_type', { length: 48 }).notNull(),
    noteText: text('note_text').notNull(),
    visibility: varchar('visibility', { length: 32 }).default('internal').notNull(),
    pinned: boolean('pinned').default(false).notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    appointmentIdx: index('wrk_appt_note_appt_idx').on(
      table.tenantId,
      table.branchId,
      table.serviceAppointmentId,
    ),
    noteTypeIdx: index('wrk_appt_note_type_idx').on(table.tenantId, table.branchId, table.noteType),
    statusIdx: index('wrk_appt_note_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_appt_note_deleted_idx').on(table.deletedAt),
  }),
);
