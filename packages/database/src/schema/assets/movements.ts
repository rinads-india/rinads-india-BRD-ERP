import { date, integer, text, timestamp, uniqueIndex, uuid, varchar } from 'drizzle-orm/pg-core';

import { assetLocations, fixedAssets } from './register.js';
import { amount, assetTable, quantity } from './_helpers.js';

export const assetTransfers = assetTable(
  'asset_transfers',
  'am_transfer',
  {
    transferNumber: varchar('transfer_number', { length: 80 }).notNull(),
    transferType: varchar('transfer_type', { length: 48 }).notNull(),
    fromLocationId: uuid('from_location_id').references(() => assetLocations.id),
    toLocationId: uuid('to_location_id').references(() => assetLocations.id),
    fromCustodianId: uuid('from_custodian_id'),
    toCustodianId: uuid('to_custodian_id'),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    shippedAt: timestamp('shipped_at', { withTimezone: true }),
    receivedAt: timestamp('received_at', { withTimezone: true }),
    reason: text('reason').notNull(),
  },
  (table) => ({
    transferUq: uniqueIndex('am_transfer_no_uq').on(table.tenantId, table.transferNumber),
  }),
);

export const assetTransferLines = assetTable(
  'asset_transfer_lines',
  'am_transfer_line',
  {
    transferId: uuid('transfer_id')
      .notNull()
      .references(() => assetTransfers.id),
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    lineNumber: integer('line_number').notNull(),
    conditionOut: varchar('condition_out', { length: 48 }),
    conditionIn: varchar('condition_in', { length: 48 }),
    shippedAt: timestamp('shipped_at', { withTimezone: true }),
    receivedAt: timestamp('received_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    lineUq: uniqueIndex('am_transfer_line_uq').on(
      table.tenantId,
      table.transferId,
      table.lineNumber,
    ),
  }),
);

export const assetDisposals = assetTable(
  'asset_disposals',
  'am_disposal',
  {
    disposalNumber: varchar('disposal_number', { length: 80 }).notNull(),
    disposalType: varchar('disposal_type', { length: 48 }).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    disposalDate: date('disposal_date'),
    buyerName: varchar('buyer_name', { length: 200 }),
    saleAmount: amount('sale_amount'),
    taxAmount: amount('tax_amount'),
    netRealizationAmount: amount('net_realization_amount'),
    reason: text('reason').notNull(),
  },
  (table) => ({
    disposalUq: uniqueIndex('am_disposal_no_uq').on(table.tenantId, table.disposalNumber),
  }),
);

export const assetWriteOffs = assetTable(
  'asset_write_offs',
  'am_writeoff',
  {
    assetId: uuid('asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    writeOffNumber: varchar('write_off_number', { length: 80 }).notNull(),
    writeOffDate: date('write_off_date').notNull(),
    writeOffReason: varchar('write_off_reason', { length: 120 }).notNull(),
    grossBookValue: amount('gross_book_value'),
    accumulatedDepreciation: amount('accumulated_depreciation'),
    netBookValue: amount('net_book_value'),
    approvedBy: uuid('approved_by'),
    postedAt: timestamp('posted_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    writeOffUq: uniqueIndex('am_writeoff_no_uq').on(table.tenantId, table.writeOffNumber),
  }),
);

export const assetAudits = assetTable(
  'asset_audits',
  'am_audit',
  {
    auditNumber: varchar('audit_number', { length: 80 }).notNull(),
    auditType: varchar('audit_type', { length: 48 }).notNull(),
    locationId: uuid('location_id').references(() => assetLocations.id),
    plannedStartDate: date('planned_start_date').notNull(),
    plannedEndDate: date('planned_end_date'),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    auditLeadUserId: uuid('audit_lead_user_id').notNull(),
    expectedAssetCount: integer('expected_asset_count').default(0).notNull(),
    verifiedAssetCount: integer('verified_asset_count').default(0).notNull(),
    discrepancyCount: integer('discrepancy_count').default(0).notNull(),
  },
  (table) => ({
    auditUq: uniqueIndex('am_audit_no_uq').on(table.tenantId, table.auditNumber),
  }),
);

export const assetAuditItems = assetTable('asset_audit_items', 'am_audit_item', {
  auditId: uuid('audit_id')
    .notNull()
    .references(() => assetAudits.id),
  assetId: uuid('asset_id')
    .notNull()
    .references(() => fixedAssets.id),
  expectedLocationId: uuid('expected_location_id').references(() => assetLocations.id),
  foundLocationId: uuid('found_location_id').references(() => assetLocations.id),
  expectedCustodianId: uuid('expected_custodian_id'),
  foundCustodianId: uuid('found_custodian_id'),
  verificationResult: varchar('verification_result', { length: 48 }).default('pending').notNull(),
  verifiedAt: timestamp('verified_at', { withTimezone: true }),
  verifiedBy: uuid('verified_by'),
  remarks: text('remarks'),
});

export const assetCustodyLogs = assetTable('asset_custody_logs', 'am_custody', {
  assetId: uuid('asset_id')
    .notNull()
    .references(() => fixedAssets.id),
  custodianUserId: uuid('custodian_user_id').notNull(),
  custodyType: varchar('custody_type', { length: 48 }).notNull(),
  custodyStartedAt: timestamp('custody_started_at', { withTimezone: true }).defaultNow().notNull(),
  custodyEndedAt: timestamp('custody_ended_at', { withTimezone: true }),
  handoverCondition: varchar('handover_condition', { length: 48 }),
  returnCondition: varchar('return_condition', { length: 48 }),
  handoverDocumentId: uuid('handover_document_id'),
  remarks: text('remarks'),
});

export const assetTransferApprovals = assetTable(
  'asset_transfer_approvals',
  'am_transfer_appr',
  {
    transferId: uuid('transfer_id')
      .notNull()
      .references(() => assetTransfers.id),
    approvalLevel: integer('approval_level').notNull(),
    approverUserId: uuid('approver_user_id').notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decisionAt: timestamp('decision_at', { withTimezone: true }),
    remarks: text('remarks'),
  },
  (table) => ({
    approvalUq: uniqueIndex('am_transfer_appr_uq').on(
      table.tenantId,
      table.transferId,
      table.approvalLevel,
    ),
  }),
);

export const assetDisposalBids = assetTable(
  'asset_disposal_bids',
  'am_disposal_bid',
  {
    disposalId: uuid('disposal_id')
      .notNull()
      .references(() => assetDisposals.id),
    bidNumber: varchar('bid_number', { length: 80 }).notNull(),
    bidderName: varchar('bidder_name', { length: 200 }).notNull(),
    bidderContact: varchar('bidder_contact', { length: 160 }),
    bidAmount: amount('bid_amount'),
    bidReceivedAt: timestamp('bid_received_at', { withTimezone: true }).defaultNow().notNull(),
    evaluationScore: quantity('evaluation_score'),
    selectedAt: timestamp('selected_at', { withTimezone: true }),
  },
  (table) => ({
    bidUq: uniqueIndex('am_disposal_bid_no_uq').on(table.tenantId, table.bidNumber),
  }),
);

export const assetAuditDiscrepancies = assetTable('asset_audit_discrepancies', 'am_audit_disc', {
  auditItemId: uuid('audit_item_id')
    .notNull()
    .references(() => assetAuditItems.id),
  discrepancyType: varchar('discrepancy_type', { length: 64 }).notNull(),
  severity: varchar('severity', { length: 32 }).notNull(),
  expectedValue: text('expected_value'),
  observedValue: text('observed_value'),
  correctiveAction: text('corrective_action'),
  resolvedBy: uuid('resolved_by'),
  resolvedAt: timestamp('resolved_at', { withTimezone: true }),
});
