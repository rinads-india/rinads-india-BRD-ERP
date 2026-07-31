import {
  boolean,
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
import { jobCards } from './job_cards.js';

export const qualityInspectionTemplates = pgTable(
  'quality_inspection_templates',
  {
    ...auditColumns(),
    templateCode: varchar('template_code', { length: 80 }).notNull(),
    templateName: varchar('template_name', { length: 180 }).notNull(),
    templateType: varchar('template_type', { length: 48 }).notNull(),
    serviceCategory: varchar('service_category', { length: 64 }),
    versionNumber: integer('version_number').default(1).notNull(),
    effectiveFrom: timestamp('effective_from', { withTimezone: true }).defaultNow().notNull(),
    effectiveTo: timestamp('effective_to', { withTimezone: true }),
    isDefault: boolean('is_default').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    codeUq: uniqueIndex('wrk_qc_tpl_code_uq').on(
      table.tenantId,
      table.branchId,
      table.templateCode,
      table.versionNumber,
    ),
    typeIdx: index('wrk_qc_tpl_type_idx').on(table.tenantId, table.branchId, table.templateType),
    statusIdx: index('wrk_qc_tpl_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_qc_tpl_deleted_idx').on(table.deletedAt),
  }),
);

export const qualityInspectionTemplateItems = pgTable(
  'quality_inspection_template_items',
  {
    ...auditColumns(),
    qualityInspectionTemplateId: uuid('quality_inspection_template_id')
      .notNull()
      .references(() => qualityInspectionTemplates.id),
    itemCode: varchar('item_code', { length: 80 }).notNull(),
    itemName: varchar('item_name', { length: 180 }).notNull(),
    itemCategory: varchar('item_category', { length: 80 }).notNull(),
    expectedValue: text('expected_value'),
    mandatory: boolean('mandatory').default(true).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    scoringWeight: numeric('scoring_weight', { precision: 6, scale: 2 }).default('1').notNull(),
    status: varchar('status', { length: 32 }).default('active').notNull(),
  },
  (table) => ({
    itemUq: uniqueIndex('wrk_qc_tpl_item_uq').on(
      table.tenantId,
      table.branchId,
      table.qualityInspectionTemplateId,
      table.itemCode,
    ),
    templateIdx: index('wrk_qc_tpl_item_tpl_idx').on(
      table.tenantId,
      table.branchId,
      table.qualityInspectionTemplateId,
    ),
    categoryIdx: index('wrk_qc_tpl_item_cat_idx').on(
      table.tenantId,
      table.branchId,
      table.itemCategory,
    ),
    statusIdx: index('wrk_qc_tpl_item_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_qc_tpl_item_deleted_idx').on(table.deletedAt),
  }),
);

export const qualityInspections = pgTable(
  'quality_inspections',
  {
    ...auditColumns(),
    inspectionNumber: varchar('inspection_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    qualityInspectionTemplateId: uuid('quality_inspection_template_id').references(
      () => qualityInspectionTemplates.id,
    ),
    inspectionType: varchar('inspection_type', { length: 48 }).notNull(),
    inspectorUserId: uuid('inspector_user_id'),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    totalItems: integer('total_items').default(0).notNull(),
    passedItems: integer('passed_items').default(0).notNull(),
    failedItems: integer('failed_items').default(0).notNull(),
    scorePercent: numeric('score_percent', { precision: 5, scale: 2 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_qc_insp_no_uq').on(
      table.tenantId,
      table.branchId,
      table.inspectionNumber,
    ),
    jobCardIdx: index('wrk_qc_insp_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    inspectorIdx: index('wrk_qc_insp_user_idx').on(
      table.tenantId,
      table.branchId,
      table.inspectorUserId,
    ),
    statusIdx: index('wrk_qc_insp_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_qc_insp_deleted_idx').on(table.deletedAt),
  }),
);

export const qualityInspectionItems = pgTable(
  'quality_inspection_items',
  {
    ...auditColumns(),
    qualityInspectionId: uuid('quality_inspection_id')
      .notNull()
      .references(() => qualityInspections.id),
    templateItemId: uuid('template_item_id').references(() => qualityInspectionTemplateItems.id),
    itemCode: varchar('item_code', { length: 80 }).notNull(),
    itemName: varchar('item_name', { length: 180 }).notNull(),
    result: varchar('result', { length: 32 }).default('pending').notNull(),
    observedValue: text('observed_value'),
    defectSeverity: varchar('defect_severity', { length: 32 }),
    checkedBy: uuid('checked_by'),
    checkedAt: timestamp('checked_at', { withTimezone: true }),
    evidence: jsonb('evidence').$type<JsonRecord>().default({}).notNull(),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    itemUq: uniqueIndex('wrk_qc_insp_item_uq').on(
      table.tenantId,
      table.branchId,
      table.qualityInspectionId,
      table.itemCode,
    ),
    inspectionIdx: index('wrk_qc_insp_item_insp_idx').on(
      table.tenantId,
      table.branchId,
      table.qualityInspectionId,
    ),
    resultIdx: index('wrk_qc_insp_item_result_idx').on(
      table.tenantId,
      table.branchId,
      table.result,
    ),
    statusIdx: index('wrk_qc_insp_item_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_qc_insp_item_deleted_idx').on(table.deletedAt),
  }),
);

export const qualityDefects = pgTable(
  'quality_defects',
  {
    ...auditColumns(),
    defectNumber: varchar('defect_number', { length: 64 }).notNull(),
    qualityInspectionId: uuid('quality_inspection_id')
      .notNull()
      .references(() => qualityInspections.id),
    qualityInspectionItemId: uuid('quality_inspection_item_id').references(
      () => qualityInspectionItems.id,
    ),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    defectCategory: varchar('defect_category', { length: 80 }).notNull(),
    severity: varchar('severity', { length: 32 }).notNull(),
    description: text('description').notNull(),
    assignedToTechnicianId: uuid('assigned_to_technician_id'),
    targetResolutionAt: timestamp('target_resolution_at', { withTimezone: true }),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    resolutionNotes: text('resolution_notes'),
    status: varchar('status', { length: 32 }).default('open').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_qc_defect_no_uq').on(
      table.tenantId,
      table.branchId,
      table.defectNumber,
    ),
    jobCardIdx: index('wrk_qc_defect_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    inspectionIdx: index('wrk_qc_defect_insp_idx').on(
      table.tenantId,
      table.branchId,
      table.qualityInspectionId,
    ),
    severityIdx: index('wrk_qc_defect_sev_idx').on(table.tenantId, table.branchId, table.severity),
    statusIdx: index('wrk_qc_defect_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_qc_defect_deleted_idx').on(table.deletedAt),
  }),
);

export const qualityReworkOrders = pgTable(
  'quality_rework_orders',
  {
    ...auditColumns(),
    reworkNumber: varchar('rework_number', { length: 64 }).notNull(),
    qualityDefectId: uuid('quality_defect_id')
      .notNull()
      .references(() => qualityDefects.id),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    assignedTechnicianId: uuid('assigned_technician_id'),
    reworkInstructions: text('rework_instructions').notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    status: varchar('status', { length: 32 }).default('assigned').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_qc_rework_no_uq').on(
      table.tenantId,
      table.branchId,
      table.reworkNumber,
    ),
    defectIdx: index('wrk_qc_rework_defect_idx').on(
      table.tenantId,
      table.branchId,
      table.qualityDefectId,
    ),
    jobCardIdx: index('wrk_qc_rework_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    statusIdx: index('wrk_qc_rework_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_qc_rework_deleted_idx').on(table.deletedAt),
  }),
);

export const vehicleWashOrders = pgTable(
  'vehicle_wash_orders',
  {
    ...auditColumns(),
    washOrderNumber: varchar('wash_order_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    washType: varchar('wash_type', { length: 48 }).default('standard').notNull(),
    requestedBy: uuid('requested_by'),
    assignedTo: uuid('assigned_to'),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    bayCode: varchar('bay_code', { length: 48 }),
    remarks: text('remarks'),
    status: varchar('status', { length: 32 }).default('requested').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_wash_no_uq').on(
      table.tenantId,
      table.branchId,
      table.washOrderNumber,
    ),
    jobCardIdx: index('wrk_wash_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    assignedIdx: index('wrk_wash_assigned_idx').on(
      table.tenantId,
      table.branchId,
      table.assignedTo,
    ),
    statusIdx: index('wrk_wash_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_wash_deleted_idx').on(table.deletedAt),
  }),
);

export const roadTests = pgTable(
  'road_tests',
  {
    ...auditColumns(),
    roadTestNumber: varchar('road_test_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    driverUserId: uuid('driver_user_id').notNull(),
    routeName: varchar('route_name', { length: 120 }),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    startOdometer: integer('start_odometer'),
    endOdometer: integer('end_odometer'),
    distanceKm: numeric('distance_km', { precision: 8, scale: 2 }),
    findings: text('findings'),
    customerComplaintReproduced: boolean('customer_complaint_reproduced').default(false).notNull(),
    passed: boolean('passed').default(false).notNull(),
    status: varchar('status', { length: 32 }).default('planned').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_road_test_no_uq').on(
      table.tenantId,
      table.branchId,
      table.roadTestNumber,
    ),
    jobCardIdx: index('wrk_road_test_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    driverIdx: index('wrk_road_test_driver_idx').on(
      table.tenantId,
      table.branchId,
      table.driverUserId,
    ),
    statusIdx: index('wrk_road_test_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_road_test_deleted_idx').on(table.deletedAt),
  }),
);

export const finalInspections = pgTable(
  'final_inspections',
  {
    ...auditColumns(),
    finalInspectionNumber: varchar('final_inspection_number', { length: 64 }).notNull(),
    jobCardId: uuid('job_card_id')
      .notNull()
      .references(() => jobCards.id),
    qualityInspectionId: uuid('quality_inspection_id').references(() => qualityInspections.id),
    finalInspectorId: uuid('final_inspector_id').notNull(),
    inspectedAt: timestamp('inspected_at', { withTimezone: true }).defaultNow().notNull(),
    readyForInvoice: boolean('ready_for_invoice').default(false).notNull(),
    readyForDelivery: boolean('ready_for_delivery').default(false).notNull(),
    customerConcernsClosed: boolean('customer_concerns_closed').default(false).notNull(),
    washCompleted: boolean('wash_completed').default(false).notNull(),
    roadTestPassed: boolean('road_test_passed').default(false).notNull(),
    signoffRemarks: text('signoff_remarks'),
    status: varchar('status', { length: 32 }).default('pending').notNull(),
  },
  (table) => ({
    numberUq: uniqueIndex('wrk_final_insp_no_uq').on(
      table.tenantId,
      table.branchId,
      table.finalInspectionNumber,
    ),
    jobCardIdx: index('wrk_final_insp_job_idx').on(table.tenantId, table.branchId, table.jobCardId),
    inspectorIdx: index('wrk_final_insp_user_idx').on(
      table.tenantId,
      table.branchId,
      table.finalInspectorId,
    ),
    statusIdx: index('wrk_final_insp_status_idx').on(
      table.tenantId,
      table.branchId,
      table.status,
      table.deletedAt,
    ),
    deletedAtIdx: index('wrk_final_insp_deleted_idx').on(table.deletedAt),
  }),
);
