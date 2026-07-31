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

export const customers = pgTable(
  'customers',
  {
    ...auditColumns(),
    customerNumber: varchar('customer_number', { length: 40 }).notNull(),
    customerType: varchar('customer_type', { length: 40 }).default('individual').notNull(),
    salutation: varchar('salutation', { length: 20 }),
    firstName: varchar('first_name', { length: 100 }),
    middleName: varchar('middle_name', { length: 100 }),
    lastName: varchar('last_name', { length: 100 }),
    displayName: varchar('display_name', { length: 180 }).notNull(),
    companyName: varchar('company_name', { length: 180 }),
    primaryMobile: varchar('primary_mobile', { length: 20 }).notNull(),
    alternateMobile: varchar('alternate_mobile', { length: 20 }),
    primaryEmail: varchar('primary_email', { length: 180 }),
    panNumber: varchar('pan_number', { length: 20 }),
    gstin: varchar('gstin', { length: 24 }),
    preferredLanguage: varchar('preferred_language', { length: 40 }).default('en-IN').notNull(),
    lifecycleStage: varchar('lifecycle_stage', { length: 40 }).default('prospect').notNull(),
    kycStatus: varchar('kyc_status', { length: 40 }).default('pending').notNull(),
    sourceLeadId: uuid('source_lead_id'),
    ownerUserId: uuid('owner_user_id'),
    firstPurchaseDate: date('first_purchase_date'),
    lastInteractionAt: timestamp('last_interaction_at', { withTimezone: true }),
    riskFlags: jsonb('risk_flags').$type<string[]>(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('crm_cust_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.customerNumber,
    ),
    mobileIdx: index('crm_cust_mobile_idx').on(table.tenantId, table.branchId, table.primaryMobile),
    emailIdx: index('crm_cust_email_idx').on(table.tenantId, table.branchId, table.primaryEmail),
    gstIdx: index('crm_cust_gst_idx').on(table.tenantId, table.branchId, table.gstin),
    lifecycleIdx: index('crm_cust_lifecycle_idx').on(
      table.tenantId,
      table.branchId,
      table.lifecycleStage,
      table.deletedAt,
    ),
  }),
);

export const customerProfiles = pgTable(
  'customer_profiles',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    dateOfBirth: date('date_of_birth'),
    anniversaryDate: date('anniversary_date'),
    gender: varchar('gender', { length: 30 }),
    occupation: varchar('occupation', { length: 120 }),
    employerName: varchar('employer_name', { length: 180 }),
    annualIncomeBand: varchar('annual_income_band', { length: 60 }),
    householdSize: integer('household_size'),
    drivingPattern: varchar('driving_pattern', { length: 80 }),
    preferredFuelType: varchar('preferred_fuel_type', { length: 40 }),
    preferredTransmission: varchar('preferred_transmission', { length: 40 }),
    lifestyleTags: jsonb('lifestyle_tags').$type<string[]>(),
    socialProfiles: jsonb('social_profiles').$type<Record<string, unknown>>(),
  },
  (table) => ({
    customerIdx: uniqueIndex('crm_cust_profile_uidx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    dobIdx: index('crm_cust_profile_dob_idx').on(table.tenantId, table.branchId, table.dateOfBirth),
  }),
);

export const customerAddresses = pgTable(
  'customer_addresses',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    addressType: varchar('address_type', { length: 40 }).notNull(),
    line1: varchar('line1', { length: 180 }).notNull(),
    line2: varchar('line2', { length: 180 }),
    landmark: varchar('landmark', { length: 160 }),
    city: varchar('city', { length: 100 }).notNull(),
    district: varchar('district', { length: 100 }),
    state: varchar('state', { length: 100 }).notNull(),
    pincode: varchar('pincode', { length: 12 }).notNull(),
    country: varchar('country', { length: 80 }).default('India').notNull(),
    latitude: numeric('latitude', { precision: 10, scale: 7 }),
    longitude: numeric('longitude', { precision: 10, scale: 7 }),
    isPrimary: boolean('is_primary').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
  },
  (table) => ({
    customerIdx: index('crm_cust_addr_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    pincodeIdx: index('crm_cust_addr_pin_idx').on(table.tenantId, table.branchId, table.pincode),
    primaryIdx: index('crm_cust_addr_primary_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.isPrimary,
    ),
  }),
);

export const customerContacts = pgTable(
  'customer_contacts',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    contactType: varchar('contact_type', { length: 40 }).notNull(),
    contactValue: varchar('contact_value', { length: 180 }).notNull(),
    countryCode: varchar('country_code', { length: 8 }).default('+91'),
    label: varchar('label', { length: 80 }),
    isPrimary: boolean('is_primary').default(false).notNull(),
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    doNotUse: boolean('do_not_use').default(false).notNull(),
  },
  (table) => ({
    customerIdx: index('crm_cust_contact_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    valueIdx: index('crm_cust_contact_value_idx').on(
      table.tenantId,
      table.branchId,
      table.contactType,
      table.contactValue,
    ),
  }),
);

export const customerFamilyMembers = pgTable(
  'customer_family_members',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    fullName: varchar('full_name', { length: 180 }).notNull(),
    relationship: varchar('relationship', { length: 60 }).notNull(),
    dateOfBirth: date('date_of_birth'),
    mobileNumber: varchar('mobile_number', { length: 20 }),
    email: varchar('email', { length: 180 }),
    occupation: varchar('occupation', { length: 120 }),
    isDecisionMaker: boolean('is_decision_maker').default(false).notNull(),
    influenceLevel: varchar('influence_level', { length: 40 }),
  },
  (table) => ({
    customerIdx: index('crm_cust_family_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    mobileIdx: index('crm_cust_family_mobile_idx').on(
      table.tenantId,
      table.branchId,
      table.mobileNumber,
    ),
  }),
);

export const customerDocuments = pgTable(
  'customer_documents',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    documentType: varchar('document_type', { length: 80 }).notNull(),
    documentNumber: varchar('document_number', { length: 120 }),
    documentName: varchar('document_name', { length: 180 }).notNull(),
    fileUrl: text('file_url').notNull(),
    fileHash: varchar('file_hash', { length: 128 }),
    issuingAuthority: varchar('issuing_authority', { length: 160 }),
    issuedAt: date('issued_at'),
    expiresAt: date('expires_at'),
    verificationStatus: varchar('verification_status', { length: 40 }).default('pending').notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
  },
  (table) => ({
    customerIdx: index('crm_cust_doc_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    typeIdx: index('crm_cust_doc_type_idx').on(table.tenantId, table.branchId, table.documentType),
    statusIdx: index('crm_cust_doc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.verificationStatus,
    ),
  }),
);

export const customerPreferences = pgTable(
  'customer_preferences',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    preferenceScope: varchar('preference_scope', { length: 60 }).notNull(),
    preferenceKey: varchar('preference_key', { length: 100 }).notNull(),
    preferenceValue: jsonb('preference_value').$type<Record<string, unknown>>().notNull(),
    source: varchar('source', { length: 60 }).default('explicit').notNull(),
    confidenceScore: numeric('confidence_score', { precision: 5, scale: 2 }),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    preferenceIdx: uniqueIndex('crm_cust_pref_uidx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.preferenceScope,
      table.preferenceKey,
    ),
    scopeIdx: index('crm_cust_pref_scope_idx').on(
      table.tenantId,
      table.branchId,
      table.preferenceScope,
    ),
  }),
);

export const customerSegments = pgTable(
  'customer_segments',
  {
    ...auditColumns(),
    segmentCode: varchar('segment_code', { length: 80 }).notNull(),
    segmentName: varchar('segment_name', { length: 160 }).notNull(),
    segmentType: varchar('segment_type', { length: 60 }).notNull(),
    description: text('description'),
    ruleDefinition: jsonb('rule_definition').$type<Record<string, unknown>>(),
    refreshFrequency: varchar('refresh_frequency', { length: 40 }).default('manual').notNull(),
    lastRefreshedAt: timestamp('last_refreshed_at', { withTimezone: true }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('crm_cust_seg_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.segmentCode,
    ),
    typeIdx: index('crm_cust_seg_type_idx').on(
      table.tenantId,
      table.branchId,
      table.segmentType,
      table.isActive,
    ),
  }),
);

export const customerSegmentMembers = pgTable(
  'customer_segment_members',
  {
    ...auditColumns(),
    segmentId: uuid('segment_id')
      .notNull()
      .references(() => customerSegments.id),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    membershipSource: varchar('membership_source', { length: 60 }).default('rule').notNull(),
    score: numeric('score', { precision: 8, scale: 2 }),
    joinedAt: timestamp('joined_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    memberIdx: uniqueIndex('crm_cust_seg_member_uidx').on(
      table.tenantId,
      table.branchId,
      table.segmentId,
      table.customerId,
    ),
    customerIdx: index('crm_cust_seg_cust_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.isActive,
    ),
  }),
);

export const customerConsent = pgTable(
  'customer_consent',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    consentType: varchar('consent_type', { length: 80 }).notNull(),
    channel: varchar('channel', { length: 40 }).notNull(),
    consentStatus: varchar('consent_status', { length: 40 }).notNull(),
    consentTextVersion: varchar('consent_text_version', { length: 60 }),
    capturedAt: timestamp('captured_at', { withTimezone: true }).defaultNow().notNull(),
    capturedBy: uuid('captured_by'),
    captureSource: varchar('capture_source', { length: 80 }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    evidenceUrl: text('evidence_url'),
  },
  (table) => ({
    consentIdx: uniqueIndex('crm_cust_consent_uidx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.consentType,
      table.channel,
    ),
    statusIdx: index('crm_cust_consent_status_idx').on(
      table.tenantId,
      table.branchId,
      table.consentStatus,
    ),
  }),
);

export const customerVehiclesOwned = pgTable(
  'customer_vehicles_owned',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    ownershipType: varchar('ownership_type', { length: 40 }).default('owned').notNull(),
    make: varchar('make', { length: 80 }).notNull(),
    model: varchar('model', { length: 120 }).notNull(),
    variant: varchar('variant', { length: 120 }),
    registrationNumber: varchar('registration_number', { length: 30 }),
    vin: varchar('vin', { length: 40 }),
    purchaseDate: date('purchase_date'),
    purchaseDealer: varchar('purchase_dealer', { length: 180 }),
    odometerReading: integer('odometer_reading'),
    insuranceExpiry: date('insurance_expiry'),
    warrantyExpiry: date('warranty_expiry'),
    serviceDueDate: date('service_due_date'),
    isCurrentVehicle: boolean('is_current_vehicle').default(true).notNull(),
    notes: text('notes'),
  },
  (table) => ({
    customerIdx: index('crm_cust_vehicle_customer_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
    ),
    regIdx: index('crm_cust_vehicle_reg_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    vinIdx: index('crm_cust_vehicle_vin_idx').on(table.tenantId, table.branchId, table.vin),
  }),
);
