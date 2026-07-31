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

export const workshopPartsCatalog = pgTable(
  'workshop_parts_catalog',
  {
    ...auditColumns(),
    partNumber: varchar('part_number', { length: 80 }).notNull(),
    partName: varchar('part_name', { length: 180 }).notNull(),
    partCategory: varchar('part_category', { length: 80 }).notNull(),
    oemPartNumber: varchar('oem_part_number', { length: 80 }),
    supersededByPartNumber: varchar('superseded_by_part_number', { length: 80 }),
    uom: varchar('uom', { length: 24 }).default('EA').notNull(),
    hsnCode: varchar('hsn_code', { length: 16 }).notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    mrp: numeric('mrp', { precision: 14, scale: 2 }).default('0').notNull(),
    dealerNetPrice: numeric('dealer_net_price', { precision: 14, scale: 2 }).default('0').notNull(),
    warrantyEligible: boolean('warranty_eligible').default(true).notNull(),
    hazardous: boolean('hazardous').default(false).notNull(),
    shelfLifeDays: integer('shelf_life_days'),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    partUq: uniqueIndex('wrk_part_catalog_no_uq').on(
      table.tenantId,
      table.branchId,
      table.partNumber,
    ),
    categoryIdx: index('wrk_part_catalog_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.partCategory,
    ),
    oemIdx: index('wrk_part_catalog_oem_idx').on(
      table.tenantId,
      table.branchId,
      table.oemPartNumber,
    ),
    statusIdx: index('wrk_part_catalog_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_catalog_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsBinLocations = pgTable(
  'workshop_parts_bin_locations',
  {
    ...auditColumns(),
    binCode: varchar('bin_code', { length: 64 }).notNull(),
    binName: varchar('bin_name', { length: 120 }).notNull(),
    storeCode: varchar('store_code', { length: 48 }).default('MAIN').notNull(),
    zoneCode: varchar('zone_code', { length: 48 }),
    rackCode: varchar('rack_code', { length: 48 }),
    binType: varchar('bin_type', { length: 48 }).default('regular').notNull(),
    capacityUnits: numeric('capacity_units', { precision: 12, scale: 3 }),
    isActive: boolean('is_active').default(true).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    binUq: uniqueIndex('wrk_part_bin_code_uq').on(table.tenantId, table.branchId, table.binCode),
    storeIdx: index('wrk_part_bin_store_idx').on(table.tenantId, table.branchId, table.storeCode),
    statusIdx: index('wrk_part_bin_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_bin_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsStock = pgTable(
  'workshop_parts_stock',
  {
    ...auditColumns(),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    binLocationId: uuid('bin_location_id').references(() => workshopPartsBinLocations.id),
    partNumber: varchar('part_number', { length: 80 }).notNull(),
    batchNumber: varchar('batch_number', { length: 80 }),
    quantityOnHand: numeric('quantity_on_hand', { precision: 14, scale: 3 }).default('0').notNull(),
    quantityReserved: numeric('quantity_reserved', { precision: 14, scale: 3 })
      .default('0')
      .notNull(),
    quantityAvailable: numeric('quantity_available', { precision: 14, scale: 3 })
      .default('0')
      .notNull(),
    reorderLevel: numeric('reorder_level', { precision: 14, scale: 3 }).default('0').notNull(),
    maxStockLevel: numeric('max_stock_level', { precision: 14, scale: 3 }),
    averageCost: numeric('average_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    lastReceiptAt: timestamp('last_receipt_at', { withTimezone: true }),
    stockCondition: varchar('stock_condition', { length: 32 }).default('good').notNull(),
    status: varchar('status', { length: 32 }).default('available').notNull(),
  },
  (table) => ({
    stockUq: uniqueIndex('wrk_part_stock_uq').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
      table.binLocationId,
      table.batchNumber,
    ),
    partIdx: index('wrk_part_stock_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    binIdx: index('wrk_part_stock_bin_idx').on(table.tenantId, table.branchId, table.binLocationId),
    statusIdx: index('wrk_part_stock_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_stock_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsReservations = pgTable(
  'workshop_parts_reservations',
  {
    ...auditColumns(),
    reservationNumber: varchar('reservation_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    jobCardLineId: uuid('job_card_line_id').references(() => jobCardLines.id),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    requestedQuantity: numeric('requested_quantity', { precision: 14, scale: 3 }).notNull(),
    reservedQuantity: numeric('reserved_quantity', { precision: 14, scale: 3 }).notNull(),
    reservedBy: uuid('reserved_by'),
    reservedAt: timestamp('reserved_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    releaseReason: text('release_reason'),
    status: varchar('status', { length: 32 }).default('reserved').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_part_res_no_uq').on(
      table.tenantId,
      table.branchId,
      table.reservationNumber,
    ),
    jobCardIdx: index('wrk_part_res_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    partIdx: index('wrk_part_res_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    statusIdx: index('wrk_part_res_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_res_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsIssues = pgTable(
  'workshop_parts_issues',
  {
    ...auditColumns(),
    issueNumber: varchar('issue_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    jobCardLineId: uuid('job_card_line_id').references(() => jobCardLines.id),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    reservationId: uuid('reservation_id').references(() => workshopPartsReservations.id),
    issuedQuantity: numeric('issued_quantity', { precision: 14, scale: 3 }).notNull(),
    unitCost: numeric('unit_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    unitSellingPrice: numeric('unit_selling_price', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    issuedBy: uuid('issued_by').notNull(),
    issuedToTechnicianId: uuid('issued_to_technician_id'),
    issuedAt: timestamp('issued_at', { withTimezone: true }).defaultNow().notNull(),
    status: varchar('status', { length: 32 }).default('issued').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_part_issue_no_uq').on(
      table.tenantId,
      table.branchId,
      table.issueNumber,
    ),
    jobCardIdx: index('wrk_part_issue_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    partIdx: index('wrk_part_issue_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    techIdx: index('wrk_part_issue_tech_idx').on(
      table.tenantId,
      table.branchId,
      table.issuedToTechnicianId,
    ),
    statusIdx: index('wrk_part_issue_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_issue_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsReturns = pgTable(
  'workshop_parts_returns',
  {
    ...auditColumns(),
    returnNumber: varchar('return_number', { length: 64 }).notNull(),
    partsIssueId: uuid('parts_issue_id')
      .notNull()
      .references(() => workshopPartsIssues.id),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    returnedQuantity: numeric('returned_quantity', { precision: 14, scale: 3 }).notNull(),
    returnCondition: varchar('return_condition', { length: 40 }).default('unused').notNull(),
    returnedByTechnicianId: uuid('returned_by_technician_id'),
    receivedBy: uuid('received_by').notNull(),
    returnedAt: timestamp('returned_at', { withTimezone: true }).defaultNow().notNull(),
    reason: text('reason'),
    status: varchar('status', { length: 32 }).default('returned').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_part_return_no_uq').on(
      table.tenantId,
      table.branchId,
      table.returnNumber,
    ),
    issueIdx: index('wrk_part_return_issue_idx').on(
      table.tenantId,
      table.branchId,
      table.partsIssueId,
    ),
    jobCardIdx: index('wrk_part_return_job_idx').on(
      table.tenantId,
      table.branchId,
      table.jobCardId,
    ),
    statusIdx: index('wrk_part_return_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_return_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsOrders = pgTable(
  'workshop_parts_orders',
  {
    ...auditColumns(),
    orderNumber: varchar('order_number', { length: 64 }).notNull(),
    supplierId: uuid('supplier_id'),
    supplierName: varchar('supplier_name', { length: 180 }).notNull(),
    orderType: varchar('order_type', { length: 48 }).default('stock_replenishment').notNull(),
    orderedAt: timestamp('ordered_at', { withTimezone: true }).defaultNow().notNull(),
    expectedReceiptDate: date('expected_receipt_date'),
    receivedAt: timestamp('received_at', { withTimezone: true }),
    orderedBy: uuid('ordered_by'),
    subtotalAmount: numeric('subtotal_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    oemOrderReference: varchar('oem_order_reference', { length: 120 }),
    status: varchar('status', { length: 32 }).default('ordered').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_part_order_no_uq').on(
      table.tenantId,
      table.branchId,
      table.orderNumber,
    ),
    supplierIdx: index('wrk_part_order_supplier_idx').on(
      table.tenantId,
      table.branchId,
      table.supplierId,
    ),
    expectedIdx: index('wrk_part_order_expected_idx').on(
      table.tenantId,
      table.branchId,
      table.expectedReceiptDate,
    ),
    statusIdx: index('wrk_part_order_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_order_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsOrderLines = pgTable(
  'workshop_parts_order_lines',
  {
    ...auditColumns(),
    partsOrderId: uuid('parts_order_id')
      .notNull()
      .references(() => workshopPartsOrders.id),
    lineNumber: integer('line_number').notNull(),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    orderedQuantity: numeric('ordered_quantity', { precision: 14, scale: 3 }).notNull(),
    receivedQuantity: numeric('received_quantity', { precision: 14, scale: 3 })
      .default('0')
      .notNull(),
    unitCost: numeric('unit_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    taxRate: numeric('tax_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    lineAmount: numeric('line_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    expectedReceiptDate: date('expected_receipt_date'),
    status: varchar('status', { length: 32 }).default('ordered').notNull(),
  },
  (table) => ({
    lineUq: uniqueIndex('wrk_part_order_line_uq').on(
      table.tenantId,
      table.branchId,
      table.partsOrderId,
      table.lineNumber,
    ),
    orderIdx: index('wrk_part_order_line_order_idx').on(
      table.tenantId,
      table.branchId,
      table.partsOrderId,
    ),
    partIdx: index('wrk_part_order_line_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    statusIdx: index('wrk_part_order_line_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_order_line_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsPriceHistory = pgTable(
  'workshop_parts_price_history',
  {
    ...auditColumns(),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    priceType: varchar('price_type', { length: 40 }).notNull(),
    oldPrice: numeric('old_price', { precision: 14, scale: 2 }),
    newPrice: numeric('new_price', { precision: 14, scale: 2 }).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    changedBy: uuid('changed_by'),
    changeReason: text('change_reason'),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    partIdx: index('wrk_part_price_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    effectiveIdx: index('wrk_part_price_eff_idx').on(
      table.tenantId,
      table.branchId,
      table.effectiveFrom,
    ),
    statusIdx: index('wrk_part_price_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_price_deleted_idx').on(table.deletedAt),
  }),
);

export const workshopPartsCycleCounts = pgTable(
  'workshop_parts_cycle_counts',
  {
    ...auditColumns(),
    countNumber: varchar('count_number', { length: 64 }).notNull(),
    workshopPartId: uuid('workshop_part_id')
      .notNull()
      .references(() => workshopPartsCatalog.id),
    binLocationId: uuid('bin_location_id').references(() => workshopPartsBinLocations.id),
    countedQuantity: numeric('counted_quantity', { precision: 14, scale: 3 }).notNull(),
    systemQuantity: numeric('system_quantity', { precision: 14, scale: 3 }).notNull(),
    varianceQuantity: numeric('variance_quantity', { precision: 14, scale: 3 }).notNull(),
    countedBy: uuid('counted_by').notNull(),
    countedAt: timestamp('counted_at', { withTimezone: true }).defaultNow().notNull(),
    adjustmentReference: varchar('adjustment_reference', { length: 120 }),
    varianceReason: text('variance_reason'),
    attachments: jsonb('attachments').$type<JsonRecord>().default({}).notNull(),
    status: varchar('status', { length: 32 }).default('counted').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_part_count_no_uq').on(
      table.tenantId,
      table.branchId,
      table.countNumber,
    ),
    partIdx: index('wrk_part_count_part_idx').on(
      table.tenantId,
      table.branchId,
      table.workshopPartId,
    ),
    binIdx: index('wrk_part_count_bin_idx').on(table.tenantId, table.branchId, table.binLocationId),
    statusIdx: index('wrk_part_count_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_part_count_deleted_idx').on(table.deletedAt),
  }),
);
