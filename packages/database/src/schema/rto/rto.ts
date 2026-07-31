import {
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

export const rtoOffices = pgTable(
  'rto_offices',
  {
    ...auditColumns(),
    rtoCode: varchar('rto_code', { length: 16 }).notNull(),
    rtoName: varchar('rto_name', { length: 160 }).notNull(),
    stateCode: varchar('state_code', { length: 8 }).notNull(),
    stateName: varchar('state_name', { length: 80 }).notNull(),
    district: varchar('district', { length: 80 }),
    officeType: varchar('office_type', { length: 48 }).notNull(),
    addressLine1: text('address_line1'),
    city: varchar('city', { length: 80 }),
    pincode: varchar('pincode', { length: 12 }),
    contactPhone: varchar('contact_phone', { length: 24 }),
    contactEmail: varchar('contact_email', { length: 160 }),
    jurisdictionDescription: text('jurisdiction_description'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('rto_offices_tenant_idx').on(table.tenantId),
    statusIdx: index('rto_offices_status_idx').on(table.status),
    tenantStatusIdx: index('rto_offices_tenant_status_idx').on(table.tenantId, table.status),
    rtoCodeUq: uniqueIndex('rto_offices_tenant_code_uq').on(table.tenantId, table.rtoCode),
  }),
);

export const registrationApplications = pgTable(
  'registration_applications',
  {
    ...auditColumns(),
    applicationNumber: varchar('application_number', { length: 64 }).notNull(),
    salesBookingId: uuid('sales_booking_id'),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id').notNull(),
    rtoOfficeId: uuid('rto_office_id')
      .notNull()
      .references(() => rtoOffices.id),
    applicationType: varchar('application_type', { length: 48 }).notNull(),
    registrationType: varchar('registration_type', { length: 48 }).notNull(),
    vehicleClass: varchar('vehicle_class', { length: 48 }).notNull(),
    chassisNumber: varchar('chassis_number', { length: 64 }).notNull(),
    engineNumber: varchar('engine_number', { length: 64 }).notNull(),
    temporaryRegistrationNumber: varchar('temporary_registration_number', { length: 32 }),
    permanentRegistrationNumber: varchar('permanent_registration_number', { length: 32 }),
    applicationDate: date('application_date').notNull(),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    assignedAgentId: uuid('assigned_agent_id'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('registration_applications_tenant_idx').on(table.tenantId),
    statusIdx: index('registration_applications_status_idx').on(table.status),
    customerIdx: index('registration_applications_customer_id_idx').on(table.customerId),
    vehicleIdx: index('registration_applications_vehicle_id_idx').on(table.vehicleId),
    rtoOfficeIdx: index('registration_applications_rto_office_id_idx').on(table.rtoOfficeId),
    tenantStatusIdx: index('registration_applications_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    applicationNumberUq: uniqueIndex('registration_applications_tenant_number_uq').on(
      table.tenantId,
      table.applicationNumber,
    ),
  }),
);

export const registrationDocuments = pgTable(
  'registration_documents',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentNumber: varchar('document_number', { length: 80 }),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    mimeType: varchar('mime_type', { length: 96 }),
    fileSizeBytes: integer('file_size_bytes'),
    verificationStatus: varchar('verification_status', { length: 32 }).default('pending').notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
    status: varchar('status', { length: 32 }).default('uploaded').notNull(),
  },
  (table) => ({
    tenantIdx: index('registration_documents_tenant_idx').on(table.tenantId),
    statusIdx: index('registration_documents_status_idx').on(table.status),
    applicationIdx: index('registration_documents_application_id_idx').on(
      table.registrationApplicationId,
    ),
    tenantStatusIdx: index('registration_documents_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const hsrpOrders = pgTable(
  'hsrp_orders',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    orderNumber: varchar('order_number', { length: 96 }).notNull(),
    vendorCode: varchar('vendor_code', { length: 48 }),
    registrationNumber: varchar('registration_number', { length: 32 }),
    frontPlateSerialNumber: varchar('front_plate_serial_number', { length: 64 }),
    rearPlateSerialNumber: varchar('rear_plate_serial_number', { length: 64 }),
    stickerSerialNumber: varchar('sticker_serial_number', { length: 64 }),
    orderDate: date('order_date').notNull(),
    expectedFitmentDate: date('expected_fitment_date'),
    fittedAt: timestamp('fitted_at', { withTimezone: true }),
    fitmentLocation: text('fitment_location'),
    amount: numeric('amount', { precision: 14, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 32 }).default('ordered').notNull(),
  },
  (table) => ({
    tenantIdx: index('hsrp_orders_tenant_idx').on(table.tenantId),
    statusIdx: index('hsrp_orders_status_idx').on(table.status),
    applicationIdx: index('hsrp_orders_application_id_idx').on(table.registrationApplicationId),
    tenantStatusIdx: index('hsrp_orders_tenant_status_idx').on(table.tenantId, table.status),
    orderNumberUq: uniqueIndex('hsrp_orders_tenant_number_uq').on(
      table.tenantId,
      table.orderNumber,
    ),
  }),
);

export const smartCards = pgTable(
  'smart_cards',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    smartCardNumber: varchar('smart_card_number', { length: 96 }).notNull(),
    rcNumber: varchar('rc_number', { length: 32 }).notNull(),
    issuedDate: date('issued_date'),
    receivedAtDealerAt: timestamp('received_at_dealer_at', { withTimezone: true }),
    deliveredToCustomerAt: timestamp('delivered_to_customer_at', { withTimezone: true }),
    courierName: varchar('courier_name', { length: 80 }),
    courierTrackingNumber: varchar('courier_tracking_number', { length: 96 }),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    tenantIdx: index('smart_cards_tenant_idx').on(table.tenantId),
    statusIdx: index('smart_cards_status_idx').on(table.status),
    applicationIdx: index('smart_cards_application_id_idx').on(table.registrationApplicationId),
    tenantStatusIdx: index('smart_cards_tenant_status_idx').on(table.tenantId, table.status),
    smartCardNumberUq: uniqueIndex('smart_cards_tenant_number_uq').on(
      table.tenantId,
      table.smartCardNumber,
    ),
  }),
);

export const hypothecationRecords = pgTable(
  'hypothecation_records',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    lenderId: uuid('lender_id'),
    lenderType: varchar('lender_type', { length: 24 }),
    financerName: varchar('financer_name', { length: 160 }).notNull(),
    loanApplicationId: uuid('loan_application_id'),
    hypothecationType: varchar('hypothecation_type', { length: 48 }).notNull(),
    endorsementNumber: varchar('endorsement_number', { length: 96 }),
    startDate: date('start_date'),
    removalRequestedAt: timestamp('removal_requested_at', { withTimezone: true }),
    removedAt: timestamp('removed_at', { withTimezone: true }),
    nocDocumentUrl: text('noc_document_url'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('hypothecation_records_tenant_idx').on(table.tenantId),
    statusIdx: index('hypothecation_records_status_idx').on(table.status),
    applicationIdx: index('hypothecation_records_application_id_idx').on(
      table.registrationApplicationId,
    ),
    lenderIdx: index('hypothecation_records_lender_id_idx').on(table.lenderId),
    loanApplicationIdx: index('hypothecation_records_loan_application_id_idx').on(
      table.loanApplicationId,
    ),
    tenantStatusIdx: index('hypothecation_records_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
  }),
);

export const fastagIssuances = pgTable(
  'fastag_issuances',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    customerId: uuid('customer_id').notNull(),
    vehicleId: uuid('vehicle_id').notNull(),
    issuingBank: varchar('issuing_bank', { length: 120 }).notNull(),
    fastagSerialNumber: varchar('fastag_serial_number', { length: 96 }).notNull(),
    walletId: varchar('wallet_id', { length: 96 }),
    activationDate: date('activation_date'),
    initialRechargeAmount: numeric('initial_recharge_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    kycReference: varchar('kyc_reference', { length: 96 }),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    tenantIdx: index('fastag_issuances_tenant_idx').on(table.tenantId),
    statusIdx: index('fastag_issuances_status_idx').on(table.status),
    applicationIdx: index('fastag_issuances_application_id_idx').on(
      table.registrationApplicationId,
    ),
    customerIdx: index('fastag_issuances_customer_id_idx').on(table.customerId),
    vehicleIdx: index('fastag_issuances_vehicle_id_idx').on(table.vehicleId),
    tenantStatusIdx: index('fastag_issuances_tenant_status_idx').on(table.tenantId, table.status),
    fastagSerialUq: uniqueIndex('fastag_issuances_tenant_serial_uq').on(
      table.tenantId,
      table.fastagSerialNumber,
    ),
  }),
);

export const rcTransfers = pgTable(
  'rc_transfers',
  {
    ...auditColumns(),
    transferNumber: varchar('transfer_number', { length: 64 }).notNull(),
    registrationApplicationId: uuid('registration_application_id').references(
      () => registrationApplications.id,
    ),
    rtoOfficeId: uuid('rto_office_id')
      .notNull()
      .references(() => rtoOffices.id),
    existingRegistrationNumber: varchar('existing_registration_number', { length: 32 }).notNull(),
    transferType: varchar('transfer_type', { length: 48 }).notNull(),
    sellerCustomerId: uuid('seller_customer_id'),
    buyerCustomerId: uuid('buyer_customer_id').notNull(),
    vehicleId: uuid('vehicle_id').notNull(),
    transferDate: date('transfer_date'),
    ownershipSerialNumber: integer('ownership_serial_number'),
    nocRequired: varchar('noc_required', { length: 8 }).default('no').notNull(),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    tenantIdx: index('rc_transfers_tenant_idx').on(table.tenantId),
    statusIdx: index('rc_transfers_status_idx').on(table.status),
    applicationIdx: index('rc_transfers_application_id_idx').on(table.registrationApplicationId),
    rtoOfficeIdx: index('rc_transfers_rto_office_id_idx').on(table.rtoOfficeId),
    buyerIdx: index('rc_transfers_buyer_customer_id_idx').on(table.buyerCustomerId),
    vehicleIdx: index('rc_transfers_vehicle_id_idx').on(table.vehicleId),
    tenantStatusIdx: index('rc_transfers_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const rtoFeePayments = pgTable(
  'rto_fee_payments',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    rtoOfficeId: uuid('rto_office_id')
      .notNull()
      .references(() => rtoOffices.id),
    challanNumber: varchar('challan_number', { length: 96 }).notNull(),
    feeType: varchar('fee_type', { length: 64 }).notNull(),
    feeAmount: numeric('fee_amount', { precision: 14, scale: 2 }).notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    penaltyAmount: numeric('penalty_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).notNull(),
    paymentMode: varchar('payment_mode', { length: 48 }),
    paymentReference: varchar('payment_reference', { length: 96 }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    receiptUrl: text('receipt_url'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    tenantIdx: index('rto_fee_payments_tenant_idx').on(table.tenantId),
    statusIdx: index('rto_fee_payments_status_idx').on(table.status),
    applicationIdx: index('rto_fee_payments_application_id_idx').on(
      table.registrationApplicationId,
    ),
    rtoOfficeIdx: index('rto_fee_payments_rto_office_id_idx').on(table.rtoOfficeId),
    tenantStatusIdx: index('rto_fee_payments_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const rtoStatusHistory = pgTable(
  'rto_status_history',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id').references(
      () => registrationApplications.id,
    ),
    rcTransferId: uuid('rc_transfer_id').references(() => rcTransfers.id),
    entityType: varchar('entity_type', { length: 32 }).notNull(),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    tenantIdx: index('rto_status_history_tenant_idx').on(table.tenantId),
    statusIdx: index('rto_status_history_status_idx').on(table.status),
    applicationIdx: index('rto_status_history_application_id_idx').on(
      table.registrationApplicationId,
    ),
    rcTransferIdx: index('rto_status_history_rc_transfer_id_idx').on(table.rcTransferId),
    tenantStatusIdx: index('rto_status_history_tenant_status_idx').on(table.tenantId, table.status),
  }),
);

export const temporaryRegistrations = pgTable(
  'temporary_registrations',
  {
    ...auditColumns(),
    registrationApplicationId: uuid('registration_application_id')
      .notNull()
      .references(() => registrationApplications.id),
    temporaryRegistrationNumber: varchar('temporary_registration_number', { length: 32 }).notNull(),
    rtoOfficeId: uuid('rto_office_id')
      .notNull()
      .references(() => rtoOffices.id),
    issueDate: date('issue_date').notNull(),
    expiryDate: date('expiry_date').notNull(),
    permitType: varchar('permit_type', { length: 48 }).notNull(),
    feeAmount: numeric('fee_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    certificateUrl: text('certificate_url'),
    extendedFromTemporaryRegistrationId: uuid('extended_from_temporary_registration_id'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    tenantIdx: index('temporary_registrations_tenant_idx').on(table.tenantId),
    statusIdx: index('temporary_registrations_status_idx').on(table.status),
    applicationIdx: index('temporary_registrations_application_id_idx').on(
      table.registrationApplicationId,
    ),
    rtoOfficeIdx: index('temporary_registrations_rto_office_id_idx').on(table.rtoOfficeId),
    tenantStatusIdx: index('temporary_registrations_tenant_status_idx').on(
      table.tenantId,
      table.status,
    ),
    tempRegNumberUq: uniqueIndex('temporary_registrations_tenant_number_uq').on(
      table.tenantId,
      table.temporaryRegistrationNumber,
    ),
  }),
);
