import { date, integer, text, timestamp, uniqueIndex, uuid, varchar } from 'drizzle-orm/pg-core';

import { itemMasters, procurementCategories } from './catalog.js';
import { amount, jsonRecord, procurementTable, quantity } from './_helpers.js';

export const purchaseRequisitions = procurementTable(
  'purchase_requisitions',
  'pr_req',
  {
    requisitionNumber: varchar('requisition_number', { length: 80 }).notNull(),
    requisitionType: varchar('requisition_type', { length: 48 }).notNull(),
    requestingDepartmentId: uuid('requesting_department_id'),
    requesterUserId: uuid('requester_user_id').notNull(),
    priority: varchar('priority', { length: 24 }).default('normal').notNull(),
    requiredBy: date('required_by'),
    budgetCode: varchar('budget_code', { length: 80 }),
    costCenterCode: varchar('cost_center_code', { length: 80 }),
    estimatedAmount: amount('estimated_amount'),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    businessJustification: text('business_justification'),
  },
  (table) => ({
    numberUq: uniqueIndex('pr_req_no_uq').on(table.tenantId, table.requisitionNumber),
  }),
);

export const prLines = procurementTable(
  'pr_lines',
  'pr_req_line',
  {
    requisitionId: uuid('requisition_id')
      .notNull()
      .references(() => purchaseRequisitions.id),
    lineNumber: integer('line_number').notNull(),
    itemId: uuid('item_id').references(() => itemMasters.id),
    categoryId: uuid('category_id').references(() => procurementCategories.id),
    itemDescription: text('item_description').notNull(),
    uomCode: varchar('uom_code', { length: 24 }).notNull(),
    quantity: quantity('quantity'),
    estimatedUnitPrice: amount('estimated_unit_price'),
    estimatedTaxAmount: amount('estimated_tax_amount'),
    preferredVendorId: uuid('preferred_vendor_id'),
    deliveryLocationId: uuid('delivery_location_id'),
    requiredBy: date('required_by'),
    specification: jsonRecord('specification'),
  },
  (table) => ({
    lineUq: uniqueIndex('pr_req_line_no_uq').on(
      table.tenantId,
      table.requisitionId,
      table.lineNumber,
    ),
  }),
);

export const prApprovals = procurementTable(
  'pr_approvals',
  'pr_req_appr',
  {
    requisitionId: uuid('requisition_id')
      .notNull()
      .references(() => purchaseRequisitions.id),
    approvalLevel: integer('approval_level').notNull(),
    approverUserId: uuid('approver_user_id').notNull(),
    approvalRole: varchar('approval_role', { length: 80 }).notNull(),
    decision: varchar('decision', { length: 32 }).default('pending').notNull(),
    decisionAt: timestamp('decision_at', { withTimezone: true }),
    delegatedTo: uuid('delegated_to'),
    remarks: text('remarks'),
  },
  (table) => ({
    approvalUq: uniqueIndex('pr_req_appr_uq').on(
      table.tenantId,
      table.requisitionId,
      table.approvalLevel,
    ),
  }),
);

export const prStatusHistory = procurementTable('pr_status_history', 'pr_req_hist', {
  requisitionId: uuid('requisition_id')
    .notNull()
    .references(() => purchaseRequisitions.id),
  fromStatus: varchar('from_status', { length: 32 }),
  toStatus: varchar('to_status', { length: 32 }).notNull(),
  changedBy: uuid('changed_by'),
  changedAt: timestamp('changed_at', { withTimezone: true }).defaultNow().notNull(),
  reasonCode: varchar('reason_code', { length: 80 }),
  remarks: text('remarks'),
});

export const prAttachments = procurementTable('pr_attachments', 'pr_req_att', {
  requisitionId: uuid('requisition_id')
    .notNull()
    .references(() => purchaseRequisitions.id),
  attachmentType: varchar('attachment_type', { length: 64 }).notNull(),
  fileName: varchar('file_name', { length: 240 }).notNull(),
  storageObjectId: uuid('storage_object_id').notNull(),
  uploadedBy: uuid('uploaded_by').notNull(),
  uploadedAt: timestamp('uploaded_at', { withTimezone: true }).defaultNow().notNull(),
  description: text('description'),
});

export const prBudgets = procurementTable(
  'pr_budgets',
  'pr_req_budget',
  {
    requisitionId: uuid('requisition_id')
      .notNull()
      .references(() => purchaseRequisitions.id),
    budgetCode: varchar('budget_code', { length: 80 }).notNull(),
    fiscalYear: varchar('fiscal_year', { length: 16 }).notNull(),
    budgetedAmount: amount('budgeted_amount'),
    consumedAmount: amount('consumed_amount'),
    blockedAmount: amount('blocked_amount'),
    releasedAmount: amount('released_amount'),
    budgetOwnerId: uuid('budget_owner_id'),
  },
  (table) => ({
    budgetUq: uniqueIndex('pr_req_budget_uq').on(
      table.tenantId,
      table.requisitionId,
      table.budgetCode,
    ),
  }),
);

export const prComments = procurementTable('pr_comments', 'pr_req_comment', {
  requisitionId: uuid('requisition_id')
    .notNull()
    .references(() => purchaseRequisitions.id),
  commentType: varchar('comment_type', { length: 48 }).default('internal').notNull(),
  commentedBy: uuid('commented_by').notNull(),
  commentedAt: timestamp('commented_at', { withTimezone: true }).defaultNow().notNull(),
  commentText: text('comment_text').notNull(),
  visibility: varchar('visibility', { length: 32 }).default('procurement').notNull(),
});

export const prLineDistributions = procurementTable(
  'pr_line_distributions',
  'pr_line_dist',
  {
    prLineId: uuid('pr_line_id')
      .notNull()
      .references(() => prLines.id),
    distributionNumber: integer('distribution_number').notNull(),
    costCenterCode: varchar('cost_center_code', { length: 80 }).notNull(),
    projectCode: varchar('project_code', { length: 80 }),
    departmentId: uuid('department_id'),
    allocationPercent: amount('allocation_percent'),
    allocationAmount: amount('allocation_amount'),
  },
  (table) => ({
    distributionUq: uniqueIndex('pr_line_dist_uq').on(
      table.tenantId,
      table.prLineId,
      table.distributionNumber,
    ),
  }),
);
