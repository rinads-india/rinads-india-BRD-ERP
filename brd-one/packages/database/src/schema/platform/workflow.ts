import { boolean, index, integer, jsonb, pgTable, timestamp, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const workflowDefinitions = pgTable(
  "workflow_definitions",
  {
    ...auditColumns(),
    code: varchar("code", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    domain: varchar("domain", { length: 80 }).notNull(),
    entityType: varchar("entity_type", { length: 100 }).notNull(),
    triggerType: varchar("trigger_type", { length: 80 }).notNull(),
    ownerTeamId: uuid("owner_team_id"),
    isSystem: boolean("is_system").notNull().default(false),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
  },
  (table) => ({
    codeUnique: uniqueIndex("workflow_definitions_tenant_code_uidx").on(table.tenantId, table.code),
    tenantIdx: index("workflow_definitions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_definitions_branch_id_idx").on(table.branchId),
    domainEntityIdx: index("workflow_definitions_domain_entity_idx").on(table.domain, table.entityType),
    statusIdx: index("workflow_definitions_status_idx").on(table.status),
    deletedAtIdx: index("workflow_definitions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowVersions = pgTable(
  "workflow_versions",
  {
    ...auditColumns(),
    workflowDefinitionId: uuid("workflow_definition_id").notNull(),
    versionNumber: integer("version_number").notNull(),
    definition: jsonb("definition").$type<JsonRecord>().notNull().default({}),
    changeSummary: varchar("change_summary", { length: 500 }),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    retiredAt: timestamp("retired_at", { withTimezone: true }),
  },
  (table) => ({
    versionUnique: uniqueIndex("workflow_versions_definition_version_uidx").on(table.workflowDefinitionId, table.versionNumber),
    tenantIdx: index("workflow_versions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_versions_branch_id_idx").on(table.branchId),
    definitionIdx: index("workflow_versions_definition_id_idx").on(table.workflowDefinitionId),
    statusIdx: index("workflow_versions_status_idx").on(table.status),
    deletedAtIdx: index("workflow_versions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowSteps = pgTable(
  "workflow_steps",
  {
    ...auditColumns(),
    workflowVersionId: uuid("workflow_version_id").notNull(),
    stepKey: varchar("step_key", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    stepType: varchar("step_type", { length: 80 }).notNull(),
    sequence: integer("sequence").notNull(),
    assigneeType: varchar("assignee_type", { length: 80 }),
    assigneeExpression: jsonb("assignee_expression").$type<JsonRecord>().notNull().default({}),
    dueInMinutes: integer("due_in_minutes"),
    config: jsonb("config").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    stepUnique: uniqueIndex("workflow_steps_version_step_uidx").on(table.workflowVersionId, table.stepKey),
    tenantIdx: index("workflow_steps_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_steps_branch_id_idx").on(table.branchId),
    versionIdx: index("workflow_steps_version_id_idx").on(table.workflowVersionId),
    typeIdx: index("workflow_steps_step_type_idx").on(table.stepType),
    statusIdx: index("workflow_steps_status_idx").on(table.status),
    deletedAtIdx: index("workflow_steps_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowTransitions = pgTable(
  "workflow_transitions",
  {
    ...auditColumns(),
    workflowVersionId: uuid("workflow_version_id").notNull(),
    fromStepId: uuid("from_step_id"),
    toStepId: uuid("to_step_id"),
    transitionKey: varchar("transition_key", { length: 120 }).notNull(),
    name: varchar("name", { length: 180 }).notNull(),
    eventName: varchar("event_name", { length: 120 }),
    guardExpression: jsonb("guard_expression").$type<JsonRecord>().notNull().default({}),
    actionConfig: jsonb("action_config").$type<JsonRecord>().notNull().default({}),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    transitionUnique: uniqueIndex("workflow_transitions_version_key_uidx").on(table.workflowVersionId, table.transitionKey),
    tenantIdx: index("workflow_transitions_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_transitions_branch_id_idx").on(table.branchId),
    versionIdx: index("workflow_transitions_version_id_idx").on(table.workflowVersionId),
    fromStepIdx: index("workflow_transitions_from_step_id_idx").on(table.fromStepId),
    toStepIdx: index("workflow_transitions_to_step_id_idx").on(table.toStepId),
    statusIdx: index("workflow_transitions_status_idx").on(table.status),
    deletedAtIdx: index("workflow_transitions_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowInstances = pgTable(
  "workflow_instances",
  {
    ...auditColumns(),
    workflowDefinitionId: uuid("workflow_definition_id").notNull(),
    workflowVersionId: uuid("workflow_version_id").notNull(),
    entityType: varchar("entity_type", { length: 100 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    businessKey: varchar("business_key", { length: 160 }),
    currentStepId: uuid("current_step_id"),
    initiatedBy: uuid("initiated_by"),
    status: varchar("status", { length: 40 }).notNull().default("running"),
    priority: varchar("priority", { length: 40 }).notNull().default("normal"),
    context: jsonb("context").$type<JsonRecord>().notNull().default({}),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    dueAt: timestamp("due_at", { withTimezone: true }),
  },
  (table) => ({
    entityUnique: uniqueIndex("workflow_instances_entity_definition_uidx").on(table.workflowDefinitionId, table.entityType, table.entityId),
    tenantIdx: index("workflow_instances_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_instances_branch_id_idx").on(table.branchId),
    definitionIdx: index("workflow_instances_definition_id_idx").on(table.workflowDefinitionId),
    entityIdx: index("workflow_instances_entity_idx").on(table.entityType, table.entityId),
    statusIdx: index("workflow_instances_status_idx").on(table.status),
    dueAtIdx: index("workflow_instances_due_at_idx").on(table.dueAt),
    deletedAtIdx: index("workflow_instances_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowInstanceSteps = pgTable(
  "workflow_instance_steps",
  {
    ...auditColumns(),
    workflowInstanceId: uuid("workflow_instance_id").notNull(),
    workflowStepId: uuid("workflow_step_id").notNull(),
    stepKey: varchar("step_key", { length: 120 }).notNull(),
    assigneeUserId: uuid("assignee_user_id"),
    assigneeTeamId: uuid("assignee_team_id"),
    status: varchar("status", { length: 40 }).notNull().default("pending"),
    inputPayload: jsonb("input_payload").$type<JsonRecord>().notNull().default({}),
    outputPayload: jsonb("output_payload").$type<JsonRecord>().notNull().default({}),
    startedAt: timestamp("started_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    dueAt: timestamp("due_at", { withTimezone: true }),
  },
  (table) => ({
    instanceStepUnique: uniqueIndex("workflow_instance_steps_instance_step_uidx").on(table.workflowInstanceId, table.workflowStepId),
    tenantIdx: index("workflow_instance_steps_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_instance_steps_branch_id_idx").on(table.branchId),
    instanceIdx: index("workflow_instance_steps_instance_id_idx").on(table.workflowInstanceId),
    assigneeIdx: index("workflow_instance_steps_assignee_user_id_idx").on(table.assigneeUserId),
    statusIdx: index("workflow_instance_steps_status_idx").on(table.status),
    dueAtIdx: index("workflow_instance_steps_due_at_idx").on(table.dueAt),
    deletedAtIdx: index("workflow_instance_steps_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowApprovals = pgTable(
  "workflow_approvals",
  {
    ...auditColumns(),
    workflowInstanceId: uuid("workflow_instance_id").notNull(),
    workflowInstanceStepId: uuid("workflow_instance_step_id").notNull(),
    approverUserId: uuid("approver_user_id").notNull(),
    approvalLevel: integer("approval_level").notNull().default(1),
    decision: varchar("decision", { length: 40 }).notNull().default("pending"),
    decisionReason: varchar("decision_reason", { length: 500 }),
    delegatedToUserId: uuid("delegated_to_user_id"),
    decidedAt: timestamp("decided_at", { withTimezone: true }),
    dueAt: timestamp("due_at", { withTimezone: true }),
  },
  (table) => ({
    approvalUnique: uniqueIndex("workflow_approvals_step_approver_uidx").on(table.workflowInstanceStepId, table.approverUserId, table.approvalLevel),
    tenantIdx: index("workflow_approvals_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_approvals_branch_id_idx").on(table.branchId),
    instanceIdx: index("workflow_approvals_instance_id_idx").on(table.workflowInstanceId),
    approverIdx: index("workflow_approvals_approver_user_id_idx").on(table.approverUserId),
    decisionIdx: index("workflow_approvals_decision_idx").on(table.decision),
    deletedAtIdx: index("workflow_approvals_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowEscalations = pgTable(
  "workflow_escalations",
  {
    ...auditColumns(),
    workflowInstanceId: uuid("workflow_instance_id").notNull(),
    workflowInstanceStepId: uuid("workflow_instance_step_id"),
    escalationLevel: integer("escalation_level").notNull().default(1),
    escalatedToUserId: uuid("escalated_to_user_id"),
    escalatedToRoleId: uuid("escalated_to_role_id"),
    reason: varchar("reason", { length: 500 }).notNull(),
    status: varchar("status", { length: 40 }).notNull().default("open"),
    escalatedAt: timestamp("escalated_at", { withTimezone: true }).notNull().defaultNow(),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  },
  (table) => ({
    tenantIdx: index("workflow_escalations_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_escalations_branch_id_idx").on(table.branchId),
    instanceIdx: index("workflow_escalations_instance_id_idx").on(table.workflowInstanceId),
    stepIdx: index("workflow_escalations_step_id_idx").on(table.workflowInstanceStepId),
    userIdx: index("workflow_escalations_user_id_idx").on(table.escalatedToUserId),
    statusIdx: index("workflow_escalations_status_idx").on(table.status),
    deletedAtIdx: index("workflow_escalations_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowSlas = pgTable(
  "workflow_slas",
  {
    ...auditColumns(),
    workflowDefinitionId: uuid("workflow_definition_id").notNull(),
    workflowStepId: uuid("workflow_step_id"),
    slaName: varchar("sla_name", { length: 160 }).notNull(),
    durationMinutes: integer("duration_minutes").notNull(),
    calendarCode: varchar("calendar_code", { length: 80 }).notNull().default("business_hours"),
    breachAction: varchar("breach_action", { length: 80 }).notNull().default("escalate"),
    warningThresholdPercent: integer("warning_threshold_percent").notNull().default(80),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    slaUnique: uniqueIndex("workflow_slas_definition_step_name_uidx").on(table.workflowDefinitionId, table.workflowStepId, table.slaName),
    tenantIdx: index("workflow_slas_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_slas_branch_id_idx").on(table.branchId),
    definitionIdx: index("workflow_slas_definition_id_idx").on(table.workflowDefinitionId),
    stepIdx: index("workflow_slas_step_id_idx").on(table.workflowStepId),
    statusIdx: index("workflow_slas_status_idx").on(table.status),
    deletedAtIdx: index("workflow_slas_deleted_at_idx").on(table.deletedAt),
  }),
);

export const workflowComments = pgTable(
  "workflow_comments",
  {
    ...auditColumns(),
    workflowInstanceId: uuid("workflow_instance_id").notNull(),
    workflowInstanceStepId: uuid("workflow_instance_step_id"),
    authorUserId: uuid("author_user_id").notNull(),
    commentText: varchar("comment_text", { length: 2000 }).notNull(),
    visibility: varchar("visibility", { length: 40 }).notNull().default("internal"),
    parentCommentId: uuid("parent_comment_id"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    tenantIdx: index("workflow_comments_tenant_id_idx").on(table.tenantId),
    branchIdx: index("workflow_comments_branch_id_idx").on(table.branchId),
    instanceIdx: index("workflow_comments_instance_id_idx").on(table.workflowInstanceId),
    stepIdx: index("workflow_comments_step_id_idx").on(table.workflowInstanceStepId),
    authorIdx: index("workflow_comments_author_user_id_idx").on(table.authorUserId),
    statusIdx: index("workflow_comments_status_idx").on(table.status),
    deletedAtIdx: index("workflow_comments_deleted_at_idx").on(table.deletedAt),
  }),
);
