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
import { vehicleColors, vehicleVariants } from './catalog.js';
import { vehicles } from './inventory.js';

export const oemAllocations = pgTable(
  'oem_allocations',
  {
    ...auditColumns(),
    allocationNumber: varchar('allocation_number', { length: 40 }).notNull(),
    oemAllocationRef: varchar('oem_allocation_ref', { length: 120 }),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    allocationMonth: date('allocation_month').notNull(),
    variantId: uuid('variant_id').references(() => vehicleVariants.id),
    colorId: uuid('color_id').references(() => vehicleColors.id),
    allocatedQuantity: integer('allocated_quantity').notNull(),
    receivedQuantity: integer('received_quantity').default(0).notNull(),
    pendingQuantity: integer('pending_quantity').default(0).notNull(),
    allocationStatus: varchar('allocation_status', { length: 40 }).default('open').notNull(),
    expectedDispatchDate: date('expected_dispatch_date'),
    expectedArrivalDate: date('expected_arrival_date'),
    oemRemarks: text('oem_remarks'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_oem_alloc_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.allocationNumber,
    ),
    monthIdx: index('stock_oem_alloc_month_idx').on(
      table.tenantId,
      table.branchId,
      table.allocationMonth,
      table.allocationStatus,
    ),
    variantIdx: index('stock_oem_alloc_variant_idx').on(
      table.tenantId,
      table.branchId,
      table.variantId,
      table.colorId,
    ),
  }),
);

export const allocationRequests = pgTable(
  'allocation_requests',
  {
    ...auditColumns(),
    requestNumber: varchar('request_number', { length: 40 }).notNull(),
    bookingId: uuid('booking_id'),
    customerId: uuid('customer_id'),
    requestedBy: uuid('requested_by'),
    requestType: varchar('request_type', { length: 60 }).default('booking').notNull(),
    variantId: uuid('variant_id').references(() => vehicleVariants.id),
    preferredColorId: uuid('preferred_color_id').references(() => vehicleColors.id),
    alternateColorIds: jsonb('alternate_color_ids').$type<string[]>(),
    requiredByDate: date('required_by_date'),
    priority: integer('priority').default(3).notNull(),
    priorityReason: varchar('priority_reason', { length: 160 }),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    fulfilmentBranchId: uuid('fulfilment_branch_id'),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_alloc_req_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.requestNumber,
    ),
    bookingIdx: index('stock_alloc_req_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
    variantIdx: index('stock_alloc_req_variant_idx').on(
      table.tenantId,
      table.branchId,
      table.variantId,
      table.preferredColorId,
    ),
    statusIdx: index('stock_alloc_req_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.priority,
    ),
  }),
);

export const vehicleAllocations = pgTable(
  'vehicle_allocations',
  {
    ...auditColumns(),
    allocationRequestId: uuid('allocation_request_id').references(() => allocationRequests.id),
    bookingId: uuid('booking_id'),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    allocationNumber: varchar('allocation_number', { length: 40 }).notNull(),
    allocationType: varchar('allocation_type', { length: 60 }).default('manual').notNull(),
    allocatedBy: uuid('allocated_by'),
    allocatedAt: timestamp('allocated_at', { withTimezone: true }).defaultNow().notNull(),
    allocationStatus: varchar('allocation_status', { length: 40 }).default('allocated').notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    releaseReason: varchar('release_reason', { length: 160 }),
    customerCommitmentDate: date('customer_commitment_date'),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_vehicle_alloc_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.allocationNumber,
    ),
    vehicleIdx: index('stock_vehicle_alloc_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
      table.allocationStatus,
    ),
    requestIdx: index('stock_vehicle_alloc_req_idx').on(
      table.tenantId,
      table.branchId,
      table.allocationRequestId,
    ),
    bookingIdx: index('stock_vehicle_alloc_booking_idx').on(
      table.tenantId,
      table.branchId,
      table.bookingId,
    ),
  }),
);

export const allocationBlocks = pgTable(
  'allocation_blocks',
  {
    ...auditColumns(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    blockNumber: varchar('block_number', { length: 40 }).notNull(),
    blockType: varchar('block_type', { length: 60 }).notNull(),
    blockedBy: uuid('blocked_by').notNull(),
    blockedAt: timestamp('blocked_at', { withTimezone: true }).defaultNow().notNull(),
    blockUntil: timestamp('block_until', { withTimezone: true }),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    reasonNotes: text('reason_notes'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    referenceType: varchar('reference_type', { length: 60 }),
    referenceId: uuid('reference_id'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_alloc_block_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.blockNumber,
    ),
    vehicleIdx: index('stock_alloc_block_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
      table.status,
    ),
    untilIdx: index('stock_alloc_block_until_idx').on(
      table.tenantId,
      table.branchId,
      table.blockUntil,
    ),
  }),
);

export const allocationReleases = pgTable(
  'allocation_releases',
  {
    ...auditColumns(),
    vehicleAllocationId: uuid('vehicle_allocation_id').references(() => vehicleAllocations.id),
    allocationBlockId: uuid('allocation_block_id').references(() => allocationBlocks.id),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id),
    releaseNumber: varchar('release_number', { length: 40 }).notNull(),
    releaseType: varchar('release_type', { length: 60 }).notNull(),
    releasedBy: uuid('released_by').notNull(),
    releasedAt: timestamp('released_at', { withTimezone: true }).defaultNow().notNull(),
    reasonCode: varchar('reason_code', { length: 80 }).notNull(),
    notes: text('notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_alloc_release_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.releaseNumber,
    ),
    vehicleIdx: index('stock_alloc_release_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
    allocationIdx: index('stock_alloc_release_alloc_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleAllocationId,
    ),
  }),
);

export const allocationPriorityRules = pgTable(
  'allocation_priority_rules',
  {
    ...auditColumns(),
    ruleCode: varchar('rule_code', { length: 80 }).notNull(),
    ruleName: varchar('rule_name', { length: 180 }).notNull(),
    brandCode: varchar('brand_code', { length: 40 }),
    modelCode: varchar('model_code', { length: 80 }),
    variantId: uuid('variant_id').references(() => vehicleVariants.id),
    ruleScope: varchar('rule_scope', { length: 60 }).default('branch').notNull(),
    priorityWeight: numeric('priority_weight', { precision: 8, scale: 2 }).default('1').notNull(),
    ruleDefinition: jsonb('rule_definition').$type<Record<string, unknown>>().notNull(),
    effectiveFrom: timestamp('effective_from', { withTimezone: true }).defaultNow().notNull(),
    effectiveTo: timestamp('effective_to', { withTimezone: true }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_alloc_rule_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.ruleCode,
    ),
    activeIdx: index('stock_alloc_rule_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.priorityWeight,
    ),
    variantIdx: index('stock_alloc_rule_variant_idx').on(
      table.tenantId,
      table.branchId,
      table.variantId,
    ),
  }),
);

export const allocationAiSuggestions = pgTable(
  'allocation_ai_suggestions',
  {
    ...auditColumns(),
    allocationRequestId: uuid('allocation_request_id').references(() => allocationRequests.id),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id),
    suggestionBatchId: uuid('suggestion_batch_id').notNull(),
    suggestionRank: integer('suggestion_rank').notNull(),
    matchScore: numeric('match_score', { precision: 6, scale: 2 }).notNull(),
    confidenceScore: numeric('confidence_score', { precision: 5, scale: 2 }),
    recommendation: varchar('recommendation', { length: 80 }).notNull(),
    rationale: text('rationale').notNull(),
    constraintsMatched: jsonb('constraints_matched').$type<Record<string, unknown>>(),
    generatedByModel: varchar('generated_by_model', { length: 120 }).notNull(),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    acceptedBy: uuid('accepted_by'),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
  },
  (table) => ({
    batchIdx: index('stock_alloc_ai_batch_idx').on(
      table.tenantId,
      table.branchId,
      table.suggestionBatchId,
      table.suggestionRank,
    ),
    requestIdx: index('stock_alloc_ai_req_idx').on(
      table.tenantId,
      table.branchId,
      table.allocationRequestId,
    ),
    vehicleIdx: index('stock_alloc_ai_vehicle_idx').on(
      table.tenantId,
      table.branchId,
      table.vehicleId,
    ),
    scoreIdx: index('stock_alloc_ai_score_idx').on(
      table.tenantId,
      table.branchId,
      table.matchScore,
    ),
  }),
);
