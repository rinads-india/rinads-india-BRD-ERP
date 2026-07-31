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
import { customers } from '../crm/customers.js';
import { enquiries } from '../crm/enquiries.js';

export const priceLists = pgTable(
  'price_lists',
  {
    ...auditColumns(),
    priceListCode: varchar('price_list_code', { length: 80 }).notNull(),
    name: varchar('name', { length: 180 }).notNull(),
    brandCode: varchar('brand_code', { length: 40 }).notNull(),
    priceListType: varchar('price_list_type', { length: 60 }).default('retail').notNull(),
    regionCode: varchar('region_code', { length: 60 }),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    currencyCode: varchar('currency_code', { length: 3 }).default('INR').notNull(),
    taxInclusive: boolean('tax_inclusive').default(true).notNull(),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    oemReference: varchar('oem_reference', { length: 120 }),
  },
  (table) => ({
    codeIdx: uniqueIndex('sales_pl_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.priceListCode,
    ),
    brandIdx: index('sales_pl_brand_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.status,
    ),
    effectiveIdx: index('sales_pl_effective_idx').on(
      table.tenantId,
      table.branchId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const priceListItems = pgTable(
  'price_list_items',
  {
    ...auditColumns(),
    priceListId: uuid('price_list_id')
      .notNull()
      .references(() => priceLists.id),
    itemCode: varchar('item_code', { length: 100 }).notNull(),
    itemType: varchar('item_type', { length: 40 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }),
    variantId: uuid('variant_id'),
    colorId: uuid('color_id'),
    accessoryId: uuid('accessory_id'),
    exShowroomPrice: numeric('ex_showroom_price', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    roadTaxAmount: numeric('road_tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    insuranceAmount: numeric('insurance_amount', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    handlingCharges: numeric('handling_charges', { precision: 14, scale: 2 })
      .default('0')
      .notNull(),
    tcsAmount: numeric('tcs_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    gstRate: numeric('gst_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    cessRate: numeric('cess_rate', { precision: 5, scale: 2 }).default('0').notNull(),
    onRoadPrice: numeric('on_road_price', { precision: 14, scale: 2 }).default('0').notNull(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
  },
  (table) => ({
    itemIdx: uniqueIndex('sales_pli_item_uidx').on(
      table.tenantId,
      table.branchId,
      table.priceListId,
      table.itemCode,
    ),
    variantIdx: index('sales_pli_variant_idx').on(table.tenantId, table.branchId, table.variantId),
    effectiveIdx: index('sales_pli_effective_idx').on(
      table.tenantId,
      table.branchId,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const discounts = pgTable(
  'discounts',
  {
    ...auditColumns(),
    discountCode: varchar('discount_code', { length: 80 }).notNull(),
    discountName: varchar('discount_name', { length: 180 }).notNull(),
    brandCode: varchar('brand_code', { length: 40 }),
    modelCode: varchar('model_code', { length: 80 }),
    variantId: uuid('variant_id'),
    discountType: varchar('discount_type', { length: 40 }).notNull(),
    valueType: varchar('value_type', { length: 40 }).notNull(),
    valueAmount: numeric('value_amount', { precision: 14, scale: 2 }).notNull(),
    maxDiscountAmount: numeric('max_discount_amount', { precision: 14, scale: 2 }),
    fundingSource: varchar('funding_source', { length: 60 }).default('dealer').notNull(),
    eligibilityRules: jsonb('eligibility_rules').$type<Record<string, unknown>>(),
    effectiveFrom: date('effective_from').notNull(),
    effectiveTo: date('effective_to'),
    requiresApproval: boolean('requires_approval').default(false).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('sales_disc_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.discountCode,
    ),
    modelIdx: index('sales_disc_model_idx').on(
      table.tenantId,
      table.branchId,
      table.brandCode,
      table.modelCode,
    ),
    activeIdx: index('sales_disc_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.effectiveFrom,
      table.effectiveTo,
    ),
  }),
);

export const quotations = pgTable(
  'quotations',
  {
    ...auditColumns(),
    quotationNumber: varchar('quotation_number', { length: 40 }).notNull(),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    customerId: uuid('customer_id').references(() => customers.id),
    priceListId: uuid('price_list_id').references(() => priceLists.id),
    preparedBy: uuid('prepared_by').notNull(),
    assignedTo: uuid('assigned_to'),
    quotationType: varchar('quotation_type', { length: 40 }).default('retail').notNull(),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    versionNumber: integer('version_number').default(1).notNull(),
    validFrom: date('valid_from').notNull(),
    validUntil: date('valid_until').notNull(),
    subtotalAmount: numeric('subtotal_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    onRoadAmount: numeric('on_road_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    bookingRecommendedAmount: numeric('booking_recommended_amount', { precision: 14, scale: 2 }),
    financeSchemeId: uuid('finance_scheme_id'),
    exchangeEvaluationId: uuid('exchange_evaluation_id'),
    termsAndConditions: text('terms_and_conditions'),
    customerNotes: text('customer_notes'),
    internalNotes: text('internal_notes'),
    sharedAt: timestamp('shared_at', { withTimezone: true }),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_quote_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.quotationNumber,
    ),
    enquiryIdx: index('sales_quote_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    customerIdx: index('sales_quote_cust_idx').on(table.tenantId, table.branchId, table.customerId),
    statusIdx: index('sales_quote_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    preparedIdx: index('sales_quote_prepared_idx').on(
      table.tenantId,
      table.branchId,
      table.preparedBy,
    ),
  }),
);

export const quotationLines = pgTable(
  'quotation_lines',
  {
    ...auditColumns(),
    quotationId: uuid('quotation_id')
      .notNull()
      .references(() => quotations.id),
    lineNumber: integer('line_number').notNull(),
    lineType: varchar('line_type', { length: 40 }).notNull(),
    itemCode: varchar('item_code', { length: 100 }).notNull(),
    description: varchar('description', { length: 240 }).notNull(),
    modelCode: varchar('model_code', { length: 80 }),
    variantId: uuid('variant_id'),
    colorId: uuid('color_id'),
    accessoryId: uuid('accessory_id'),
    quantity: integer('quantity').default(1).notNull(),
    unitPrice: numeric('unit_price', { precision: 14, scale: 2 }).default('0').notNull(),
    discountAmount: numeric('discount_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxableAmount: numeric('taxable_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    taxAmount: numeric('tax_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    lineTotal: numeric('line_total', { precision: 14, scale: 2 }).default('0').notNull(),
    appliedDiscountId: uuid('applied_discount_id').references(() => discounts.id),
    isMandatory: boolean('is_mandatory').default(false).notNull(),
  },
  (table) => ({
    lineIdx: uniqueIndex('sales_quote_line_uidx').on(
      table.tenantId,
      table.branchId,
      table.quotationId,
      table.lineNumber,
    ),
    itemIdx: index('sales_quote_line_item_idx').on(table.tenantId, table.branchId, table.itemCode),
  }),
);

export const quotationVersions = pgTable(
  'quotation_versions',
  {
    ...auditColumns(),
    quotationId: uuid('quotation_id')
      .notNull()
      .references(() => quotations.id),
    versionNumber: integer('version_number').notNull(),
    changeSummary: text('change_summary').notNull(),
    snapshot: jsonb('snapshot').$type<Record<string, unknown>>().notNull(),
    subtotalAmount: numeric('subtotal_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    onRoadAmount: numeric('on_road_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    changedBy: uuid('changed_by').notNull(),
    changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    versionIdx: uniqueIndex('sales_quote_ver_uidx').on(
      table.tenantId,
      table.branchId,
      table.quotationId,
      table.versionNumber,
    ),
    changedIdx: index('sales_quote_ver_changed_idx').on(
      table.tenantId,
      table.branchId,
      table.changedAt,
    ),
  }),
);

export const quotationApprovals = pgTable(
  'quotation_approvals',
  {
    ...auditColumns(),
    quotationId: uuid('quotation_id')
      .notNull()
      .references(() => quotations.id),
    approvalType: varchar('approval_type', { length: 60 }).notNull(),
    approvalLevel: integer('approval_level').default(1).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    approverUserId: uuid('approver_user_id'),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    approvalNotes: text('approval_notes'),
    policySnapshot: jsonb('policy_snapshot').$type<Record<string, unknown>>(),
  },
  (table) => ({
    quoteIdx: index('sales_quote_appr_quote_idx').on(
      table.tenantId,
      table.branchId,
      table.quotationId,
    ),
    pendingIdx: index('sales_quote_appr_pending_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.approverUserId,
    ),
  }),
);

export const discountApprovals = pgTable(
  'discount_approvals',
  {
    ...auditColumns(),
    discountId: uuid('discount_id').references(() => discounts.id),
    quotationId: uuid('quotation_id').references(() => quotations.id),
    requestedDiscountAmount: numeric('requested_discount_amount', {
      precision: 14,
      scale: 2,
    }).notNull(),
    approvedDiscountAmount: numeric('approved_discount_amount', { precision: 14, scale: 2 }),
    approvalLevel: integer('approval_level').default(1).notNull(),
    requestedBy: uuid('requested_by').notNull(),
    approverUserId: uuid('approver_user_id'),
    status: varchar('status', { length: 40 }).default('pending').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
    reason: text('reason').notNull(),
    decisionNotes: text('decision_notes'),
  },
  (table) => ({
    quoteIdx: index('sales_disc_appr_quote_idx').on(
      table.tenantId,
      table.branchId,
      table.quotationId,
    ),
    discountIdx: index('sales_disc_appr_discount_idx').on(
      table.tenantId,
      table.branchId,
      table.discountId,
    ),
    pendingIdx: index('sales_disc_appr_pending_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.approverUserId,
    ),
  }),
);
