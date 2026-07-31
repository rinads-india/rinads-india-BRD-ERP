import {
  boolean,
  date,
  integer,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

import { vendors } from './vendors.js';
import { amount, jsonRecord, procurementTable, quantity, rate } from './_helpers.js';

export const procurementCategories = procurementTable(
  'procurement_categories',
  'pr_cat',
  {
    categoryCode: varchar('category_code', { length: 80 }).notNull(),
    categoryName: varchar('category_name', { length: 160 }).notNull(),
    parentCategoryId: uuid('parent_category_id'),
    categoryType: varchar('category_type', { length: 48 }).notNull(),
    buyerGroupCode: varchar('buyer_group_code', { length: 64 }),
    spendControlType: varchar('spend_control_type', { length: 48 }).default('budgeted').notNull(),
    approvalMatrixCode: varchar('approval_matrix_code', { length: 80 }),
    sortOrder: integer('sort_order').default(100).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('pr_cat_code_uq').on(table.tenantId, table.categoryCode),
  }),
);

export const itemMasters = procurementTable(
  'item_masters',
  'pr_item',
  {
    itemCode: varchar('item_code', { length: 80 }).notNull(),
    itemName: varchar('item_name', { length: 200 }).notNull(),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => procurementCategories.id),
    itemType: varchar('item_type', { length: 48 }).notNull(),
    oemPartNumber: varchar('oem_part_number', { length: 80 }),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }),
    defaultUomCode: varchar('default_uom_code', { length: 24 }).notNull(),
    reorderLevel: quantity('reorder_level'),
    reorderQuantity: quantity('reorder_quantity'),
    shelfLifeDays: integer('shelf_life_days'),
    valuationMethod: varchar('valuation_method', { length: 32 })
      .default('weighted_average')
      .notNull(),
    isStocked: boolean('is_stocked').default(true).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('pr_item_code_uq').on(table.tenantId, table.itemCode),
  }),
);

export const itemUoms = procurementTable(
  'item_uoms',
  'pr_item_uom',
  {
    itemId: uuid('item_id')
      .notNull()
      .references(() => itemMasters.id),
    uomCode: varchar('uom_code', { length: 24 }).notNull(),
    uomName: varchar('uom_name', { length: 80 }).notNull(),
    conversionFactor: quantity('conversion_factor'),
    decimalPlaces: integer('decimal_places').default(3).notNull(),
    isPurchaseUom: boolean('is_purchase_uom').default(false).notNull(),
    isStockUom: boolean('is_stock_uom').default(false).notNull(),
  },
  (table) => ({
    uomUq: uniqueIndex('pr_item_uom_uq').on(table.tenantId, table.itemId, table.uomCode),
  }),
);

export const preferredVendors = procurementTable(
  'preferred_vendors',
  'pr_pref_v',
  {
    itemId: uuid('item_id')
      .notNull()
      .references(() => itemMasters.id),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    vendorItemCode: varchar('vendor_item_code', { length: 80 }),
    preferenceRank: integer('preference_rank').default(1).notNull(),
    leadTimeDays: integer('lead_time_days').default(0).notNull(),
    minimumOrderQuantity: quantity('minimum_order_quantity'),
    lastQuotedPrice: amount('last_quoted_price'),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
  },
  (table) => ({
    vendorUq: uniqueIndex('pr_pref_v_uq').on(table.tenantId, table.itemId, table.vendorId),
  }),
);

export const priceLists = procurementTable(
  'price_lists',
  'pr_price',
  {
    priceListCode: varchar('price_list_code', { length: 80 }).notNull(),
    priceListName: varchar('price_list_name', { length: 160 }).notNull(),
    vendorId: uuid('vendor_id').references(() => vendors.id),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    validFrom: date('valid_from').notNull(),
    validTo: date('valid_to'),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    isDefault: boolean('is_default').default(false).notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('pr_price_code_uq').on(table.tenantId, table.priceListCode),
  }),
);

export const priceListItems = procurementTable(
  'price_list_items',
  'pr_price_item',
  {
    priceListId: uuid('price_list_id')
      .notNull()
      .references(() => priceLists.id),
    itemId: uuid('item_id')
      .notNull()
      .references(() => itemMasters.id),
    uomCode: varchar('uom_code', { length: 24 }).notNull(),
    listPrice: amount('list_price'),
    discountPercent: rate('discount_percent'),
    taxInclusive: boolean('tax_inclusive').default(false).notNull(),
    minimumQuantity: quantity('minimum_quantity'),
    maximumQuantity: quantity('maximum_quantity'),
  },
  (table) => ({
    itemUq: uniqueIndex('pr_price_item_uq').on(
      table.tenantId,
      table.priceListId,
      table.itemId,
      table.uomCode,
    ),
  }),
);

export const contracts = procurementTable(
  'contracts',
  'pr_contract',
  {
    contractNumber: varchar('contract_number', { length: 80 }).notNull(),
    vendorId: uuid('vendor_id')
      .notNull()
      .references(() => vendors.id),
    contractType: varchar('contract_type', { length: 48 }).notNull(),
    title: varchar('title', { length: 200 }).notNull(),
    startsOn: date('starts_on').notNull(),
    expiresOn: date('expires_on').notNull(),
    contractValue: amount('contract_value'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    ownerUserId: uuid('owner_user_id'),
    signedAt: timestamp('signed_at', { withTimezone: true }),
    renewalNoticeDays: integer('renewal_notice_days').default(30).notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_contract_no_uq').on(table.tenantId, table.contractNumber),
  }),
);

export const contractItems = procurementTable(
  'contract_items',
  'pr_contract_item',
  {
    contractId: uuid('contract_id')
      .notNull()
      .references(() => contracts.id),
    itemId: uuid('item_id')
      .notNull()
      .references(() => itemMasters.id),
    lineNumber: integer('line_number').notNull(),
    committedQuantity: quantity('committed_quantity'),
    consumedQuantity: quantity('consumed_quantity'),
    contractRate: amount('contract_rate'),
    tolerancePercent: rate('tolerance_percent'),
    priceEscalationClause: text('price_escalation_clause'),
  },
  (table) => ({
    lineUq: uniqueIndex('pr_contract_item_uq').on(
      table.tenantId,
      table.contractId,
      table.lineNumber,
    ),
  }),
);

export const contractSlas = procurementTable(
  'contract_slas',
  'pr_contract_sla',
  {
    contractId: uuid('contract_id')
      .notNull()
      .references(() => contracts.id),
    slaCode: varchar('sla_code', { length: 80 }).notNull(),
    metricName: varchar('metric_name', { length: 160 }).notNull(),
    targetValue: varchar('target_value', { length: 80 }).notNull(),
    measurementFrequency: varchar('measurement_frequency', { length: 48 }).notNull(),
    penaltyType: varchar('penalty_type', { length: 48 }).default('none').notNull(),
    penaltyAmount: amount('penalty_amount'),
  },
  (table) => ({
    slaUq: uniqueIndex('pr_contract_sla_uq').on(table.tenantId, table.contractId, table.slaCode),
  }),
);

export const procurementCategoryAttributes = procurementTable(
  'procurement_category_attributes',
  'pr_cat_attr',
  {
    categoryId: uuid('category_id')
      .notNull()
      .references(() => procurementCategories.id),
    attributeCode: varchar('attribute_code', { length: 80 }).notNull(),
    attributeName: varchar('attribute_name', { length: 160 }).notNull(),
    dataType: varchar('data_type', { length: 32 }).notNull(),
    isMandatory: boolean('is_mandatory').default(false).notNull(),
    validationRules: jsonRecord('validation_rules'),
  },
  (table) => ({
    attrUq: uniqueIndex('pr_cat_attr_uq').on(table.tenantId, table.categoryId, table.attributeCode),
  }),
);

export const itemTaxProfiles = procurementTable(
  'item_tax_profiles',
  'pr_item_tax',
  {
    itemId: uuid('item_id')
      .notNull()
      .references(() => itemMasters.id),
    taxRegime: varchar('tax_regime', { length: 48 }).default('gst').notNull(),
    hsnSacCode: varchar('hsn_sac_code', { length: 16 }).notNull(),
    gstRate: rate('gst_rate'),
    cessRate: rate('cess_rate'),
    reverseChargeApplicable: boolean('reverse_charge_applicable').default(false).notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
  },
  (table) => ({
    taxUq: uniqueIndex('pr_item_tax_uq').on(
      table.tenantId,
      table.itemId,
      table.taxRegime,
      table.effectiveFrom,
    ),
  }),
);

export const contractRebates = procurementTable(
  'contract_rebates',
  'pr_contract_rebate',
  {
    contractId: uuid('contract_id')
      .notNull()
      .references(() => contracts.id),
    rebateCode: varchar('rebate_code', { length: 80 }).notNull(),
    thresholdAmount: amount('threshold_amount'),
    rebatePercent: rate('rebate_percent'),
    settlementFrequency: varchar('settlement_frequency', { length: 48 }).notNull(),
    accruedAmount: amount('accrued_amount'),
    settledAmount: amount('settled_amount'),
  },
  (table) => ({
    rebateUq: uniqueIndex('pr_contract_rebate_uq').on(
      table.tenantId,
      table.contractId,
      table.rebateCode,
    ),
  }),
);
