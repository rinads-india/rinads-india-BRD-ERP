import {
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

export const accessoryItems = pgTable(
  'accessory_items',
  {
    ...auditColumns(),
    itemCode: varchar('item_code', { length: 100 }).notNull(),
    itemName: varchar('item_name', { length: 180 }).notNull(),
    category: varchar('category', { length: 80 }).notNull(),
    subCategory: varchar('sub_category', { length: 80 }),
    partNumber: varchar('part_number', { length: 120 }),
    hsnCode: varchar('hsn_code', { length: 20 }),
    unitOfMeasure: varchar('unit_of_measure', { length: 24 }).default('EA').notNull(),
    brandCode: varchar('brand_code', { length: 60 }),
    compatibleModels: jsonb('compatible_models').$type<string[]>().default([]).notNull(),
    mrp: numeric('mrp', { precision: 14, scale: 2 }).default('0').notNull(),
    dealerCost: numeric('dealer_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('18').notNull(),
    warrantyMonths: integer('warranty_months').default(12).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('stock_acc_item_code_uidx').on(table.tenantId, table.itemCode),
    partIdx: index('stock_acc_item_part_idx').on(table.tenantId, table.partNumber),
    categoryIdx: index('stock_acc_item_category_idx').on(table.tenantId, table.category, table.status),
    statusIdx: index('stock_acc_item_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const accessoryStockLevels = pgTable(
  'accessory_stock_levels',
  {
    ...auditColumns(),
    accessoryItemId: uuid('accessory_item_id')
      .notNull()
      .references(() => accessoryItems.id),
    warehouseId: uuid('warehouse_id').notNull(),
    binLocation: varchar('bin_location', { length: 80 }),
    quantityOnHand: numeric('quantity_on_hand', { precision: 14, scale: 3 }).default('0').notNull(),
    quantityReserved: numeric('quantity_reserved', { precision: 14, scale: 3 }).default('0').notNull(),
    quantityAvailable: numeric('quantity_available', { precision: 14, scale: 3 }).default('0').notNull(),
    reorderPoint: numeric('reorder_point', { precision: 14, scale: 3 }).default('0').notNull(),
    reorderQuantity: numeric('reorder_quantity', { precision: 14, scale: 3 }).default('0').notNull(),
    averageCost: numeric('average_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    lastCountedAt: timestamp('last_counted_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    itemWarehouseIdx: uniqueIndex('stock_acc_level_item_wh_uidx').on(table.tenantId, table.accessoryItemId, table.warehouseId),
    warehouseIdx: index('stock_acc_level_wh_idx').on(table.tenantId, table.warehouseId, table.status),
    reorderIdx: index('stock_acc_level_reorder_idx').on(table.tenantId, table.warehouseId, table.quantityAvailable),
    statusIdx: index('stock_acc_level_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const accessoryStockMovements = pgTable(
  'accessory_stock_movements',
  {
    ...auditColumns(),
    movementNumber: varchar('movement_number', { length: 80 }).notNull(),
    accessoryItemId: uuid('accessory_item_id')
      .notNull()
      .references(() => accessoryItems.id),
    warehouseId: uuid('warehouse_id').notNull(),
    movementType: varchar('movement_type', { length: 60 }).notNull(),
    referenceType: varchar('reference_type', { length: 60 }),
    referenceId: uuid('reference_id'),
    movementDate: timestamp('movement_date', { withTimezone: true }).defaultNow().notNull(),
    quantity: numeric('quantity', { precision: 14, scale: 3 }).notNull(),
    unitCost: numeric('unit_cost', { precision: 14, scale: 2 }).default('0').notNull(),
    balanceAfter: numeric('balance_after', { precision: 14, scale: 3 }).notNull(),
    reasonCode: varchar('reason_code', { length: 80 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 40 }).default('posted').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_acc_mov_no_uidx').on(table.tenantId, table.movementNumber),
    itemIdx: index('stock_acc_mov_item_idx').on(table.tenantId, table.accessoryItemId, table.movementDate),
    warehouseIdx: index('stock_acc_mov_wh_idx').on(table.tenantId, table.warehouseId, table.movementDate),
    refIdx: index('stock_acc_mov_ref_idx').on(table.tenantId, table.referenceType, table.referenceId),
  }),
);

export const accessoryGrns = pgTable(
  'accessory_grns',
  {
    ...auditColumns(),
    grnNumber: varchar('grn_number', { length: 80 }).notNull(),
    warehouseId: uuid('warehouse_id').notNull(),
    supplierId: uuid('supplier_id'),
    supplierName: varchar('supplier_name', { length: 180 }).notNull(),
    purchaseOrderNumber: varchar('purchase_order_number', { length: 100 }),
    invoiceNumber: varchar('invoice_number', { length: 100 }),
    invoiceDate: date('invoice_date'),
    receivedAt: timestamp('received_at', { withTimezone: true }).defaultNow().notNull(),
    receivedBy: uuid('received_by'),
    totalItems: integer('total_items').default(0).notNull(),
    totalAmount: numeric('total_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    qcStatus: varchar('qc_status', { length: 40 }).default('pending').notNull(),
    status: varchar('status', { length: 40 }).default('received').notNull(),
    documents: jsonb('documents').$type<Record<string, unknown>[]>().default([]).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('stock_acc_grn_no_uidx').on(table.tenantId, table.grnNumber),
    warehouseIdx: index('stock_acc_grn_wh_idx').on(table.tenantId, table.warehouseId, table.receivedAt),
    supplierIdx: index('stock_acc_grn_supplier_idx').on(table.tenantId, table.supplierId),
    statusIdx: index('stock_acc_grn_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const accessoryGrnLines = pgTable(
  'accessory_grn_lines',
  {
    ...auditColumns(),
    accessoryGrnId: uuid('accessory_grn_id')
      .notNull()
      .references(() => accessoryGrns.id),
    accessoryItemId: uuid('accessory_item_id')
      .notNull()
      .references(() => accessoryItems.id),
    lineNumber: integer('line_number').notNull(),
    partNumber: varchar('part_number', { length: 120 }),
    batchNumber: varchar('batch_number', { length: 80 }),
    serialNumbers: jsonb('serial_numbers').$type<string[]>().default([]).notNull(),
    receivedQuantity: numeric('received_quantity', { precision: 14, scale: 3 }).notNull(),
    acceptedQuantity: numeric('accepted_quantity', { precision: 14, scale: 3 }).default('0').notNull(),
    rejectedQuantity: numeric('rejected_quantity', { precision: 14, scale: 3 }).default('0').notNull(),
    unitCost: numeric('unit_cost', { precision: 14, scale: 2 }).notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    lineTotal: numeric('line_total', { precision: 14, scale: 2 }).notNull(),
    expiryDate: date('expiry_date'),
    status: varchar('status', { length: 40 }).default('received').notNull(),
  },
  (table) => ({
    grnIdx: index('stock_acc_grn_line_grn_idx').on(table.tenantId, table.accessoryGrnId),
    itemIdx: index('stock_acc_grn_line_item_idx').on(table.tenantId, table.accessoryItemId),
    batchIdx: index('stock_acc_grn_line_batch_idx').on(table.tenantId, table.batchNumber),
    statusIdx: index('stock_acc_grn_line_status_idx').on(table.tenantId, table.status),
  }),
);
