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
const score = (name: string) => numeric(name, { precision: 7, scale: 2 }).default('0').notNull();
const jsonRecord = (name: string) =>
  jsonb(name).$type<JsonRecord>().default(sql`'{}'::jsonb`).notNull();

export const marketingEvents = pgTable(
  'marketing_events',
  {
    ...auditColumns(),
    eventCode: varchar('event_code', { length: 64 }).notNull(),
    eventName: varchar('event_name', { length: 180 }).notNull(),
    eventType: varchar('event_type', { length: 64 }).notNull(),
    campaignId: uuid('campaign_id'),
    brandCode: varchar('brand_code', { length: 32 }).default('MSIL').notNull(),
    channelCode: varchar('channel_code', { length: 32 }).default('NEXA').notNull(),
    city: varchar('city', { length: 80 }).notNull(),
    stateCode: varchar('state_code', { length: 8 }).default('KL').notNull(),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
    expectedFootfall: integer('expected_footfall').default(0).notNull(),
    expectedLeads: integer('expected_leads').default(0).notNull(),
    eventManagerId: uuid('event_manager_id').notNull(),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_events_code_uq').on(table.tenantId, table.branchId, table.eventCode),
    campaignIdx: index('mkt_events_campaign_idx').on(table.tenantId, table.campaignId),
    periodIdx: index('mkt_events_period_idx').on(table.tenantId, table.startsAt, table.endsAt),
    statusIdx: index('mkt_events_status_idx').on(table.tenantId, table.branchId, table.status, table.deletedAt),
  }),
);

export const eventVenues = pgTable(
  'event_venues',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    venueCode: varchar('venue_code', { length: 64 }).notNull(),
    venueName: varchar('venue_name', { length: 180 }).notNull(),
    venueType: varchar('venue_type', { length: 64 }).notNull(),
    addressLine1: varchar('address_line1', { length: 180 }).notNull(),
    city: varchar('city', { length: 80 }).notNull(),
    pincode: varchar('pincode', { length: 12 }).notNull(),
    contactName: varchar('contact_name', { length: 120 }),
    contactPhone: varchar('contact_phone', { length: 24 }),
    capacity: integer('capacity').default(0).notNull(),
    rentalAmount: money('rental_amount'),
    status: varchar('status', { length: 32 }).default('booked').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_event_venues_code_uq').on(table.tenantId, table.branchId, table.venueCode),
    eventIdx: index('mkt_event_venues_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    cityIdx: index('mkt_event_venues_city_idx').on(table.tenantId, table.city),
  }),
);

export const eventBudgets = pgTable(
  'event_budgets',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    budgetLineCode: varchar('budget_line_code', { length: 64 }).notNull(),
    budgetCategory: varchar('budget_category', { length: 80 }).notNull(),
    plannedAmount: money('planned_amount'),
    approvedAmount: money('approved_amount'),
    committedAmount: money('committed_amount'),
    spentAmount: money('spent_amount'),
    vendorName: varchar('vendor_name', { length: 160 }),
    approvedBy: uuid('approved_by'),
    status: varchar('status', { length: 32 }).default('proposed').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_event_budgets_code_uq').on(table.tenantId, table.branchId, table.budgetLineCode),
    eventIdx: index('mkt_event_budgets_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    categoryIdx: index('mkt_event_budgets_category_idx').on(table.tenantId, table.budgetCategory),
  }),
);

export const marketingEventRegistrations = pgTable(
  'marketing_event_registrations',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    registrationNumber: varchar('registration_number', { length: 64 }).notNull(),
    customerName: varchar('customer_name', { length: 160 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    email: varchar('email', { length: 180 }),
    city: varchar('city', { length: 80 }),
    interestedModelCode: varchar('interested_model_code', { length: 80 }),
    attendeeType: varchar('attendee_type', { length: 48 }).default('prospect').notNull(),
    registeredAt: timestamp('registered_at', { withTimezone: true }).defaultNow().notNull(),
    consentCaptured: boolean('consent_captured').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('registered').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('mkt_event_regs_number_uq').on(table.tenantId, table.branchId, table.registrationNumber),
    eventIdx: index('mkt_event_regs_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    mobileIdx: index('mkt_event_regs_mobile_idx').on(table.tenantId, table.mobileNumber),
    statusIdx: index('mkt_event_regs_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const eventCheckins = pgTable(
  'event_checkins',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    eventRegistrationId: uuid('event_registration_id').references(() => marketingEventRegistrations.id),
    checkinCode: varchar('checkin_code', { length: 80 }).notNull(),
    checkinMethod: varchar('checkin_method', { length: 48 }).notNull(),
    checkedInAt: timestamp('checked_in_at', { withTimezone: true }).defaultNow().notNull(),
    checkedInBy: uuid('checked_in_by'),
    attendeeBadgeNumber: varchar('attendee_badge_number', { length: 80 }),
    guestCount: integer('guest_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('checked_in').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_event_checkins_code_uq').on(table.tenantId, table.branchId, table.checkinCode),
    eventIdx: index('mkt_event_checkins_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    checkedIdx: index('mkt_event_checkins_checked_idx').on(table.tenantId, table.checkedInAt),
  }),
);

export const eventLeads = pgTable(
  'event_leads',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    leadId: uuid('lead_id'),
    eventRegistrationId: uuid('event_registration_id').references(() => marketingEventRegistrations.id),
    leadCaptureNumber: varchar('lead_capture_number', { length: 64 }).notNull(),
    customerName: varchar('customer_name', { length: 160 }).notNull(),
    mobileNumber: varchar('mobile_number', { length: 24 }).notNull(),
    interestedModelCode: varchar('interested_model_code', { length: 80 }),
    buyingTimeline: varchar('buying_timeline', { length: 48 }),
    assignedTo: uuid('assigned_to'),
    leadScore: integer('lead_score').default(0).notNull(),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('captured').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('mkt_event_leads_number_uq').on(table.tenantId, table.branchId, table.leadCaptureNumber),
    eventIdx: index('mkt_event_leads_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    leadIdx: index('mkt_event_leads_lead_idx').on(table.tenantId, table.leadId),
    assigneeIdx: index('mkt_event_leads_assignee_idx').on(table.tenantId, table.assignedTo, table.status),
  }),
);

export const eventSponsors = pgTable(
  'event_sponsors',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    sponsorCode: varchar('sponsor_code', { length: 64 }).notNull(),
    sponsorName: varchar('sponsor_name', { length: 160 }).notNull(),
    sponsorType: varchar('sponsor_type', { length: 64 }).notNull(),
    contributionAmount: money('contribution_amount'),
    benefitsCommitted: jsonRecord('benefits_committed'),
    agreementDocumentId: uuid('agreement_document_id'),
    contactName: varchar('contact_name', { length: 120 }),
    contactPhone: varchar('contact_phone', { length: 24 }),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_event_sponsors_code_uq').on(table.tenantId, table.branchId, table.sponsorCode),
    eventIdx: index('mkt_event_sponsors_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    typeIdx: index('mkt_event_sponsors_type_idx').on(table.tenantId, table.sponsorType, table.status),
  }),
);

export const eventSessions = pgTable(
  'event_sessions',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    sessionCode: varchar('session_code', { length: 64 }).notNull(),
    sessionName: varchar('session_name', { length: 160 }).notNull(),
    sessionType: varchar('session_type', { length: 64 }).notNull(),
    presenterName: varchar('presenter_name', { length: 120 }),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
    capacity: integer('capacity').default(0).notNull(),
    attendedCount: integer('attended_count').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('scheduled').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_event_sessions_code_uq').on(table.tenantId, table.branchId, table.sessionCode),
    eventIdx: index('mkt_event_sessions_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    timeIdx: index('mkt_event_sessions_time_idx').on(table.tenantId, table.startsAt, table.endsAt),
  }),
);

export const eventStaffAssignments = pgTable(
  'event_staff_assignments',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    staffUserId: uuid('staff_user_id').notNull(),
    assignmentRole: varchar('assignment_role', { length: 80 }).notNull(),
    shiftStartsAt: timestamp('shift_starts_at', { withTimezone: true }).notNull(),
    shiftEndsAt: timestamp('shift_ends_at', { withTimezone: true }).notNull(),
    briefingCompleted: boolean('briefing_completed').default(false).notNull(),
    leadsTarget: integer('leads_target').default(0).notNull(),
    leadsCaptured: integer('leads_captured').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('assigned').notNull(),
  },
  (table) => ({
    staffUq: uniqueIndex('mkt_event_staff_user_role_uq').on(table.tenantId, table.branchId, table.marketingEventId, table.staffUserId, table.assignmentRole),
    eventIdx: index('mkt_event_staff_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    userIdx: index('mkt_event_staff_user_idx').on(table.tenantId, table.staffUserId, table.status),
  }),
);

export const eventFeedback = pgTable(
  'event_feedback',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    eventRegistrationId: uuid('event_registration_id').references(() => marketingEventRegistrations.id),
    leadId: uuid('lead_id'),
    rating: integer('rating').notNull(),
    npsScore: integer('nps_score'),
    productInterestScore: score('product_interest_score'),
    comments: text('comments'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('submitted').notNull(),
  },
  (table) => ({
    eventIdx: index('mkt_event_feedback_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    leadIdx: index('mkt_event_feedback_lead_idx').on(table.tenantId, table.leadId),
    submittedIdx: index('mkt_event_feedback_submitted_idx').on(table.tenantId, table.submittedAt),
  }),
);

export const eventVehicleDisplays = pgTable(
  'event_vehicle_displays',
  {
    ...auditColumns(),
    marketingEventId: uuid('marketing_event_id').notNull().references(() => marketingEvents.id),
    displayCode: varchar('display_code', { length: 64 }).notNull(),
    vehicleStockId: uuid('vehicle_stock_id'),
    vin: varchar('vin', { length: 32 }),
    modelCode: varchar('model_code', { length: 80 }).notNull(),
    variantCode: varchar('variant_code', { length: 80 }),
    colorName: varchar('color_name', { length: 80 }),
    displayLocation: varchar('display_location', { length: 120 }),
    demoDriveEnabled: boolean('demo_drive_enabled').default(false).notNull(),
    enquiriesGenerated: integer('enquiries_generated').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('displayed').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('mkt_event_vehicle_displays_code_uq').on(table.tenantId, table.branchId, table.displayCode),
    eventIdx: index('mkt_event_vehicle_displays_event_idx').on(table.tenantId, table.branchId, table.marketingEventId),
    modelIdx: index('mkt_event_vehicle_displays_model_idx').on(table.tenantId, table.modelCode, table.status),
  }),
);
