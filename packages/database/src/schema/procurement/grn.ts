import { date, integer, text, timestamp, uniqueIndex, uuid, varchar } from 'drizzle-orm/pg-core';

import { itemMasters } from './catalog.js';
import { poLines, purchaseOrders } from './orders.js';
import { vendors } from './vendors.js';
import { amount, jsonRecord, procurementTable, quantity } from './_helpers.js';

export const goodsReceiptNotes = procurementTable(
  'goods_receipt_notes',
  'pr_grn',
  {
    grnNumber: varchar('grn_number', { length: 80 }).notNull(),
    poId: uuid('po_id')
      .notNull()
      .references(() => purchaseOrders.id),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    receiptDate: date('receipt_date').notNull(),
    receivedAt: timestamp('received_at', { withTimezone: true }).defaultNow().notNull(),
    receivedBy: uuid('received_by').notNull(),
    warehouseId: uuid('warehouse_id'),
    deliveryChallanNumber: varchar('delivery_challan_number', { length: 80 }),
    invoiceNumber: varchar('invoice_number', { length: 80 }),
    transporterName: varchar('transporter_name', { length: 160 }),
    vehicleNumber: varchar('vehicle_number', { length: 32 }),
    remarks: text('remarks'),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_grn_no_uq').on(table.tenantId, table.grnNumber),
  }),
);

export const grnLines = procurementTable(
  'grn_lines',
  'pr_grn_line',
  {
    grnId: uuid('grn_id')
      .notNull()
      .references(() => goodsReceiptNotes.id),
    poLineId: uuid('po_line_id')
      .notNull()
      .references(() => poLines.id),
    itemId: uuid('item_id').references(() => itemMasters.id),
    lineNumber: integer('line_number').notNull(),
    receivedQuantity: quantity('received_quantity'),
    acceptedQuantity: quantity('accepted_quantity'),
    rejectedQuantity: quantity('rejected_quantity'),
    damagedQuantity: quantity('damaged_quantity'),
    uomCode: varchar('uom_code', { length: 24 }).notNull(),
    unitPrice: amount('unit_price'),
    batchNumber: varchar('batch_number', { length: 80 }),
    expiryDate: date('expiry_date'),
  },
  (table) => ({
    lineUq: uniqueIndex('pr_grn_line_uq').on(table.tenantId, table.grnId, table.lineNumber),
  }),
);

export const grnInspections = procurementTable(
  'grn_inspections',
  'pr_grn_insp',
  {
    grnId: uuid('grn_id')
      .notNull()
      .references(() => goodsReceiptNotes.id),
    inspectionNumber: varchar('inspection_number', { length: 80 }).notNull(),
    inspectionType: varchar('inspection_type', { length: 48 }).notNull(),
    inspectorUserId: uuid('inspector_user_id').notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    overallResult: varchar('overall_result', { length: 32 }).default('pending').notNull(),
    remarks: text('remarks'),
  },
  (table) => ({
    inspectionUq: uniqueIndex('pr_grn_insp_uq').on(table.tenantId, table.inspectionNumber),
  }),
);

export const grnInspectionItems = procurementTable(
  'grn_inspection_items',
  'pr_grn_insp_item',
  {
    inspectionId: uuid('inspection_id')
      .notNull()
      .references(() => grnInspections.id),
    grnLineId: uuid('grn_line_id')
      .notNull()
      .references(() => grnLines.id),
    checklistCode: varchar('checklist_code', { length: 80 }).notNull(),
    checklistName: varchar('checklist_name', { length: 160 }).notNull(),
    result: varchar('result', { length: 32 }).default('pending').notNull(),
    measuredValue: varchar('measured_value', { length: 80 }),
    remarks: text('remarks'),
  },
  (table) => ({
    itemUq: uniqueIndex('pr_grn_insp_item_uq').on(
      table.tenantId,
      table.inspectionId,
      table.checklistCode,
    ),
  }),
);

export const grnDiscrepancies = procurementTable('grn_discrepancies', 'pr_grn_disc', {
  grnId: uuid('grn_id')
    .notNull()
    .references(() => goodsReceiptNotes.id),
  grnLineId: uuid('grn_line_id').references(() => grnLines.id),
  discrepancyType: varchar('discrepancy_type', { length: 48 }).notNull(),
  discrepancyQuantity: quantity('discrepancy_quantity'),
  estimatedImpactAmount: amount('estimated_impact_amount'),
  raisedBy: uuid('raised_by').notNull(),
  raisedAt: timestamp('raised_at', { withTimezone: true }).defaultNow().notNull(),
  resolutionAction: varchar('resolution_action', { length: 80 }),
  resolvedAt: timestamp('resolved_at', { withTimezone: true }),
  remarks: text('remarks'),
});

export const stockPutaways = procurementTable(
  'stock_putaways',
  'pr_putaway',
  {
    grnLineId: uuid('grn_line_id')
      .notNull()
      .references(() => grnLines.id),
    putawayNumber: varchar('putaway_number', { length: 80 }).notNull(),
    warehouseId: uuid('warehouse_id').notNull(),
    binLocationCode: varchar('bin_location_code', { length: 80 }).notNull(),
    quantityPutaway: quantity('quantity_putaway'),
    putawayBy: uuid('putaway_by').notNull(),
    putawayAt: timestamp('putaway_at', { withTimezone: true }).defaultNow().notNull(),
    handlingUnitCode: varchar('handling_unit_code', { length: 80 }),
  },
  (table) => ({
    putawayUq: uniqueIndex('pr_putaway_no_uq').on(table.tenantId, table.putawayNumber),
  }),
);

export const grnPackages = procurementTable(
  'grn_packages',
  'pr_grn_pkg',
  {
    grnId: uuid('grn_id')
      .notNull()
      .references(() => goodsReceiptNotes.id),
    packageNumber: varchar('package_number', { length: 80 }).notNull(),
    packageType: varchar('package_type', { length: 48 }).notNull(),
    grossWeightKg: quantity('gross_weight_kg'),
    netWeightKg: quantity('net_weight_kg'),
    sealNumber: varchar('seal_number', { length: 80 }),
    conditionAtReceipt: varchar('condition_at_receipt', { length: 48 }).default('good').notNull(),
  },
  (table) => ({
    packageUq: uniqueIndex('pr_grn_pkg_uq').on(table.tenantId, table.grnId, table.packageNumber),
  }),
);

export const grnLotSerials = procurementTable(
  'grn_lot_serials',
  'pr_grn_serial',
  {
    grnLineId: uuid('grn_line_id')
      .notNull()
      .references(() => grnLines.id),
    lotNumber: varchar('lot_number', { length: 80 }),
    serialNumber: varchar('serial_number', { length: 120 }),
    manufacturedOn: date('manufactured_on'),
    expiresOn: date('expires_on'),
    traceabilityData: jsonRecord('traceability_data'),
  },
  (table) => ({
    serialUq: uniqueIndex('pr_grn_serial_uq').on(
      table.tenantId,
      table.grnLineId,
      table.serialNumber,
    ),
  }),
);

export const grnReturns = procurementTable(
  'grn_returns',
  'pr_grn_return',
  {
    grnId: uuid('grn_id')
      .notNull()
      .references(() => goodsReceiptNotes.id),
    returnNumber: varchar('return_number', { length: 80 }).notNull(),
    returnReason: varchar('return_reason', { length: 120 }).notNull(),
    returnDate: date('return_date').notNull(),
    returnAmount: amount('return_amount'),
    authorizedBy: uuid('authorized_by'),
    dispatchReference: varchar('dispatch_reference', { length: 120 }),
    remarks: text('remarks'),
  },
  (table) => ({
    returnUq: uniqueIndex('pr_grn_return_no_uq').on(table.tenantId, table.returnNumber),
  }),
);
