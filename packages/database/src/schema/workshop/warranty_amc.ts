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
import { jobCards, jobCardLines } from './job_cards.js';
import { workshopPartsCatalog } from './parts.js';

export const warrantyClaims = pgTable(
  'warranty_claims',
  {
    ...auditColumns(),
    claimNumber: varchar('claim_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    customerId: uuid('customer_id'),
    vehicleId: uuid('vehicle_id'),
    registrationNumber: varchar('registration_number', { length: 24 }).notNull(),
    vin: varchar('vin', { length: 32 }).notNull(),
    oemClaimReference: varchar('oem_claim_reference', { length: 120 }),
    claimType: varchar('claim_type', { length: 48 }).notNull(),
    failureDate: date('failure_date'),
    failureOdometer: integer('failure_odometer'),
    symptomCode: varchar('symptom_code', { length: 80 }),
    diagnosis: text('diagnosis').notNull(),
    totalClaimAmount: numeric('total_claim_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    submittedBy: uuid('submitted_by'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
    status: varchar('status', { length: 32 }).default('draft').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_warr_claim_no_uq').on(
      table.tenantId,
      table.branchId,
      table.claimNumber,
    ),
    jobCardIdx: index('wrk_warr_claim_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    vehicleIdx: index('wrk_warr_claim_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    oemIdx: index('wrk_warr_claim_oem_idx').on(
      table.tenantId,
      table.branchId,
      table.oemClaimReference,
    ),
    statusIdx: index('wrk_warr_claim_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_warr_claim_deleted_idx').on(table.deletedAt),
  }),
);

export const warrantyClaimLines = pgTable(
  'warranty_claim_lines',
  {
    ...auditColumns(),
    warrantyClaimId: uuid('warranty_claim_id')
      .notNull()
      .references(() => warrantyClaims.id),
    jobCardLineId: uuid('job_card_line_id').references(() => jobCardLines.id),
    lineNumber: integer('line_number').notNull(),
    lineType: varchar('line_type', { length: 40 }).notNull(),
    operationCode: varchar('operation_code', { length: 80 }),
    workshopPartId: uuid('workshop_part_id').references(() => workshopPartsCatalog.id),
    partNumber: varchar('part_number', { length: 80 }),
    description: text('description').notNull(),
    claimedQuantity: numeric('claimed_quantity', { precision: 14, scale: 3 })
      .default('1')
      .notNull(),
    claimedAmount: numeric('claimed_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    approvedAmount: numeric('approved_amount', { precision: 14, scale: 2 }),
    rejectionReason: text('rejection_reason'),
    status: varchar('status', { length: 32 }).default('claimed').notNull(),
  },
  (table) => ({
    lineUq: uniqueIndex('wrk_warr_line_no_uq').on(
      table.tenantId,
      table.branchId,
      table.warrantyClaimId,
      table.lineNumber,
    ),
    claimIdx: index('wrk_warr_line_claim_idx').on(
      table.tenantId,
      table.branchId,
      table.warrantyClaimId,
    ),
    partIdx: index('wrk_warr_line_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    statusIdx: index('wrk_warr_line_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_warr_line_deleted_idx').on(table.deletedAt),
  }),
);

export const warrantyClaimDocuments = pgTable(
  'warranty_claim_documents',
  {
    ...auditColumns(),
    warrantyClaimId: uuid('warranty_claim_id')
      .notNull()
      .references(() => warrantyClaims.id),
    documentType: varchar('document_type', { length: 64 }).notNull(),
    documentNumber: varchar('document_number', { length: 80 }),
    fileName: varchar('file_name', { length: 240 }).notNull(),
    fileUrl: text('file_url').notNull(),
    uploadedBy: uuid('uploaded_by'),
    uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
    oemAccepted: boolean('oem_accepted').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    claimIdx: index('wrk_warr_doc_claim_idx').on(
      table.tenantId,
      table.branchId,
      table.warrantyClaimId,
    ),
    typeIdx: index('wrk_warr_doc_type_idx').on(table.tenantId, table.branchId, table.documentType),
    statusIdx: index('wrk_warr_doc_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_warr_doc_deleted_idx').on(table.deletedAt),
  }),
);

export const warrantyApprovals = pgTable(
  'warranty_approvals',
  {
    ...auditColumns(),
    warrantyClaimId: uuid('warranty_claim_id')
      .notNull()
      .references(() => warrantyClaims.id),
    approvalStage: varchar('approval_stage', { length: 48 }).notNull(),
    approverUserId: uuid('approver_user_id'),
    approverRole: varchar('approver_role', { length: 80 }).notNull(),
    decision: varchar('decision', { length: 32 }).notNull(),
    decisionAt: timestamp('decision_at', { withTimezone: true }).defaultNow().notNull(),
    approvedAmount: numeric('approved_amount', { precision: 14, scale: 2 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    claimIdx: index('wrk_warr_appr_claim_idx').on(
      table.tenantId,
      table.branchId,
      table.warrantyClaimId,
    ),
    stageIdx: index('wrk_warr_appr_stage_idx').on(
      table.tenantId,
      table.branchId,
      table.approvalStage,
    ),
    statusIdx: index('wrk_warr_appr_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_warr_appr_deleted_idx').on(table.deletedAt),
  }),
);

export const warrantyClaimStatusHistory = pgTable(
  'warranty_claim_status_history',
  {
    ...auditColumns(),
    warrantyClaimId: uuid('warranty_claim_id')
      .notNull()
      .references(() => warrantyClaims.id),
    fromStatus: varchar('from_status', { length: 32 }),
    toStatus: varchar('to_status', { length: 32 }).notNull(),
    changedBy: uuid('changed_by'),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
    oemResponsePayload: jsonb('oem_response_payload').$type<JsonRecord>().default({}).notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('recorded').notNull(),
  },
  (table) => ({
    claimIdx: index('wrk_warr_hist_claim_idx').on(
      table.tenantId,
      table.branchId,
      table.warrantyClaimId,
    ),
    changedIdx: index('wrk_warr_hist_changed_idx').on(
      table.tenantId,
      table.branchId,
      table.changedAt,
    ),
    statusIdx: index('wrk_warr_hist_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_warr_hist_deleted_idx').on(table.deletedAt),
  }),
);

export const warrantyPartsRecovery = pgTable(
  'warranty_parts_recovery',
  {
    ...auditColumns(),
    warrantyClaimId: uuid('warranty_claim_id')
      .notNull()
      .references(() => warrantyClaims.id),
    warrantyClaimLineId: uuid('warranty_claim_line_id').references(() => warrantyClaimLines.id),
    workshopPartId: uuid('workshop_part_id').references(() => workshopPartsCatalog.id),
    partNumber: varchar('part_number', { length: 80 }).notNull(),
    serialNumber: varchar('serial_number', { length: 120 }),
    recoveredQuantity: numeric('recovered_quantity', { precision: 14, scale: 3 })
      .default('1')
      .notNull(),
    packedAt: timestamp('packed_at', { withTimezone: true }),
    dispatchedAt: timestamp('dispatched_at', { withTimezone: true }),
    courierReference: varchar('courier_reference', { length: 120 }),
    oemReceivedAt: timestamp('oem_received_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('retained').notNull(),
  },
  (table) => ({
    claimIdx: index('wrk_warr_recovery_claim_idx').on(
      table.tenantId,
      table.branchId,
      table.warrantyClaimId,
    ),
    partIdx: index('wrk_warr_recovery_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    statusIdx: index('wrk_warr_recovery_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_warr_recovery_deleted_idx').on(table.deletedAt),
  }),
);

export const amcPackages = pgTable(
  'amc_packages',
  {
    ...auditColumns(),
    packageCode: varchar('package_code', { length: 80 }).notNull(),
    packageName: varchar('package_name', { length: 180 }).notNull(),
    packageType: varchar('package_type', { length: 48 }).notNull(),
    modelFamily: varchar('model_family', { length: 80 }),
    tenureMonths: integer('tenure_months').notNull(),
    maxVisits: integer('max_visits').notNull(),
    maxKilometers: integer('max_kilometers'),
    packagePrice: numeric('package_price', { precision: 14, scale: 2 }).default('0').notNull(),
    coverageRules: jsonb('coverage_rules').$type<JsonRecord>().default({}).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_amc_pkg_code_uq').on(
      table.tenantId,
      table.branchId,
      table.packageCode,
    ),
    typeIdx: index('wrk_amc_pkg_type_idx').on(table.tenantId, table.branchId, table.packageType),
    effectiveIdx: index('wrk_amc_pkg_eff_idx').on(
      table.tenantId,
      table.branchId,
      table.effectiveFrom,
    ),
    statusIdx: index('wrk_amc_pkg_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_amc_pkg_deleted_idx').on(table.deletedAt),
  }),
);

export const amcContracts = pgTable(
  'amc_contracts',
  {
    ...auditColumns(),
    contractNumber: varchar('contract_number', { length: 64 }).notNull(),
    amcPackageId: uuid('amc_package_id')
      .notNull()
      .references(() => amcPackages.id),
    customerId: uuid('customer_id'),
    vehicleId: uuid('vehicle_id'),
    registrationNumber: varchar('registration_number', { length: 24 }).notNull(),
    vin: varchar('vin', { length: 32 }).notNull(),
    soldBy: uuid('sold_by'),
    soldAt: timestamp('sold_at', { withTimezone: true }).defaultNow().notNull(),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    startOdometer: integer('start_odometer').default(0).notNull(),
    expiryOdometer: integer('expiry_odometer'),
    contractAmount: numeric('contract_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    visitsAllowed: integer('visits_allowed').notNull(),
    visitsConsumed: integer('visits_consumed').default(0).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_amc_contract_no_uq').on(
      table.tenantId,
      table.branchId,
      table.contractNumber,
    ),
    packageIdx: index('wrk_amc_contract_pkg_idx').on(
      table.tenantId,
      table.branchId,
      table.amcPackageId,
    ),
    vehicleIdx: index('wrk_amc_contract_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.registrationNumber,
    ),
    expiryIdx: index('wrk_amc_contract_expiry_idx').on(
      table.tenantId,
      table.branchId,
      table.expiresOn,
    ),
    statusIdx: index('wrk_amc_contract_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_amc_contract_deleted_idx').on(table.deletedAt),
  }),
);

export const amcContractVisits = pgTable(
  'amc_contract_visits',
  {
    ...auditColumns(),
    amcContractId: uuid('amc_contract_id')
      .notNull()
      .references(() => amcContracts.id),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    visitNumber: integer('visit_number').notNull(),
    visitType: varchar('visit_type', { length: 48 }).notNull(),
    consumedAt: timestamp('consumed_at', { withTimezone: true }).defaultNow().notNull(),
    odometerReading: integer('odometer_reading'),
    coveredAmount: numeric('covered_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    customerPayAmount: numeric('customer_pay_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('consumed').notNull(),
  },
  (table) => ({
    visitUq: uniqueIndex('wrk_amc_visit_no_uq').on(
      table.tenantId,
      table.branchId,
      table.amcContractId,
      table.visitNumber,
    ),
    contractIdx: index('wrk_amc_visit_contract_idx').on(
      table.tenantId,
      table.branchId,
      table.amcContractId,
    ),
    jobCardIdx: index('wrk_amc_visit_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    statusIdx: index('wrk_amc_visit_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_amc_visit_deleted_idx').on(table.deletedAt),
  }),
);

export const amcServiceEntitlements = pgTable(
  'amc_service_entitlements',
  {
    ...auditColumns(),
    amcPackageId: uuid('amc_package_id')
      .notNull()
      .references(() => amcPackages.id),
    entitlementCode: varchar('entitlement_code', { length: 80 }).notNull(),
    entitlementName: varchar('entitlement_name', { length: 180 }).notNull(),
    entitlementType: varchar('entitlement_type', { length: 48 }).notNull(),
    quantityAllowed: numeric('quantity_allowed', { precision: 12, scale: 3 }),
    amountLimit: numeric('amount_limit', { precision: 14, scale: 2 }),
    intervalKilometers: integer('interval_kilometers'),
    intervalMonths: integer('interval_months'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_amc_ent_code_uq').on(
      table.tenantId,
      table.branchId,
      table.amcPackageId,
      table.entitlementCode,
    ),
    packageIdx: index('wrk_amc_ent_pkg_idx').on(table.tenantId, table.branchId, table.amcPackageId),
    typeIdx: index('wrk_amc_ent_type_idx').on(
      table.tenantId,
      table.branchId,
      table.entitlementType,
    ),
    statusIdx: index('wrk_amc_ent_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_amc_ent_deleted_idx').on(table.deletedAt),
  }),
);

export const amcRenewals = pgTable(
  'amc_renewals',
  {
    ...auditColumns(),
    amcContractId: uuid('amc_contract_id')
      .notNull()
      .references(() => amcContracts.id),
    renewalNumber: varchar('renewal_number', { length: 64 }).notNull(),
    renewalPackageId: uuid('renewal_package_id').references(() => amcPackages.id),
    quotedAmount: numeric('quoted_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    dueDate: date('due_date').notNull(),
    contactedAt: timestamp('contacted_at', { withTimezone: true }),
    renewedContractId: uuid('renewed_contract_id').references(() => amcContracts.id),
    renewedAt: timestamp('renewed_at', { withTimezone: true }),
    lostReason: text('lost_reason'),
    status: varchar('status', { length: 32 }).default('due').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_amc_renew_no_uq').on(
      table.tenantId,
      table.branchId,
      table.renewalNumber,
    ),
    contractIdx: index('wrk_amc_renew_contract_idx').on(
      table.tenantId,
      table.branchId,
      table.amcContractId,
    ),
    dueIdx: index('wrk_amc_renew_due_idx').on(table.tenantId, table.branchId, table.dueDate),
    statusIdx: index('wrk_amc_renew_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_amc_renew_deleted_idx').on(table.deletedAt),
  }),
);
