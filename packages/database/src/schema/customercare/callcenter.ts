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

import { auditColumns } from '../_base.js';

export const callQueues = pgTable(
  'call_queues',
  {
    ...auditColumns(),
    queueCode: varchar('queue_code', { length: 80 }).notNull(),
    queueName: varchar('queue_name', { length: 160 }).notNull(),
    queueType: varchar('queue_type', { length: 60 }).notNull(),
    phoneNumber: varchar('phone_number', { length: 30 }),
    defaultLanguage: varchar('default_language', { length: 20 }).default('en-IN').notNull(),
    serviceLevelSeconds: integer('service_level_seconds').default(30).notNull(),
    maxWaitSeconds: integer('max_wait_seconds').default(300).notNull(),
    overflowQueueId: uuid('overflow_queue_id'),
    businessHoursPolicy: jsonb('business_hours_policy').$type<Record<string, unknown>>().default({}).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('care_call_queue_code_uidx').on(table.tenantId, table.queueCode),
    typeIdx: index('care_call_queue_type_idx').on(table.tenantId, table.queueType, table.status),
    branchIdx: index('care_call_queue_branch_idx').on(table.tenantId, table.branchId),
    statusIdx: index('care_call_queue_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const callAgents = pgTable(
  'call_agents',
  {
    ...auditColumns(),
    userId: uuid('user_id').notNull(),
    agentCode: varchar('agent_code', { length: 80 }).notNull(),
    displayName: varchar('display_name', { length: 160 }).notNull(),
    primaryQueueId: uuid('primary_queue_id').references(() => callQueues.id),
    extensionNumber: varchar('extension_number', { length: 20 }),
    skillTags: jsonb('skill_tags').$type<string[]>().default([]).notNull(),
    languages: jsonb('languages').$type<string[]>().default(['en-IN']).notNull(),
    maxConcurrentChats: integer('max_concurrent_chats').default(3).notNull(),
    currentPresence: varchar('current_presence', { length: 40 }).default('offline').notNull(),
    lastPresenceAt: timestamp('last_presence_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('care_call_agent_code_uidx').on(table.tenantId, table.agentCode),
    userIdx: uniqueIndex('care_call_agent_user_uidx').on(table.tenantId, table.userId),
    queueIdx: index('care_call_agent_queue_idx').on(table.tenantId, table.primaryQueueId, table.status),
    presenceIdx: index('care_call_agent_presence_idx').on(table.tenantId, table.currentPresence),
  }),
);

export const callAssignments = pgTable(
  'call_assignments',
  {
    ...auditColumns(),
    assignmentNumber: varchar('assignment_number', { length: 80 }).notNull(),
    queueId: uuid('queue_id')
      .notNull()
      .references(() => callQueues.id),
    agentId: uuid('agent_id').references(() => callAgents.id),
    customerId: uuid('customer_id'),
    leadId: uuid('lead_id'),
    complaintId: uuid('complaint_id'),
    callDirection: varchar('call_direction', { length: 40 }).notNull(),
    callerNumber: varchar('caller_number', { length: 30 }).notNull(),
    priority: integer('priority').default(3).notNull(),
    assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
    answeredAt: timestamp('answered_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    dispositionCode: varchar('disposition_code', { length: 80 }),
    recordingUrl: text('recording_url'),
    status: varchar('status', { length: 40 }).default('queued').notNull(),
    context: jsonb('context').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('care_call_assign_no_uidx').on(table.tenantId, table.assignmentNumber),
    queueIdx: index('care_call_assign_queue_idx').on(table.tenantId, table.queueId, table.status),
    agentIdx: index('care_call_assign_agent_idx').on(table.tenantId, table.agentId, table.assignedAt),
    callerIdx: index('care_call_assign_caller_idx').on(table.tenantId, table.callerNumber),
  }),
);

export const knowledgeCategories = pgTable(
  'knowledge_categories',
  {
    ...auditColumns(),
    categoryCode: varchar('category_code', { length: 80 }).notNull(),
    categoryName: varchar('category_name', { length: 160 }).notNull(),
    parentCategoryId: uuid('parent_category_id'),
    ownerModule: varchar('owner_module', { length: 60 }).default('customercare').notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    visibility: varchar('visibility', { length: 40 }).default('internal').notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('care_kb_category_code_uidx').on(table.tenantId, table.categoryCode),
    parentIdx: index('care_kb_category_parent_idx').on(table.tenantId, table.parentCategoryId),
    visibilityIdx: index('care_kb_category_visibility_idx').on(table.tenantId, table.visibility, table.status),
    statusIdx: index('care_kb_category_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const knowledgeArticles = pgTable(
  'knowledge_articles',
  {
    ...auditColumns(),
    articleNumber: varchar('article_number', { length: 80 }).notNull(),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => knowledgeCategories.id),
    title: varchar('title', { length: 220 }).notNull(),
    summary: text('summary'),
    bodyMarkdown: text('body_markdown').notNull(),
    keywords: jsonb('keywords').$type<string[]>().default([]).notNull(),
    articleType: varchar('article_type', { length: 60 }).default('how_to').notNull(),
    versionNumber: integer('version_number').default(1).notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    ownerUserId: uuid('owner_user_id'),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('care_kb_article_no_uidx').on(table.tenantId, table.articleNumber),
    categoryIdx: index('care_kb_article_category_idx').on(table.tenantId, table.categoryId, table.status),
    ownerIdx: index('care_kb_article_owner_idx').on(table.tenantId, table.ownerUserId),
    statusIdx: index('care_kb_article_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const csiQuestions = pgTable(
  'csi_questions',
  {
    ...auditColumns(),
    questionCode: varchar('question_code', { length: 80 }).notNull(),
    surveyType: varchar('survey_type', { length: 60 }).notNull(),
    questionText: text('question_text').notNull(),
    responseType: varchar('response_type', { length: 40 }).notNull(),
    scaleMin: integer('scale_min'),
    scaleMax: integer('scale_max'),
    weight: numeric('weight', { precision: 6, scale: 3 }).default('1').notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isMandatory: boolean('is_mandatory').default(true).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('care_csi_question_code_uidx').on(table.tenantId, table.questionCode),
    surveyIdx: index('care_csi_question_survey_idx').on(table.tenantId, table.surveyType, table.status),
    sortIdx: index('care_csi_question_sort_idx').on(table.tenantId, table.surveyType, table.sortOrder),
  }),
);

export const csiAnswers = pgTable(
  'csi_answers',
  {
    ...auditColumns(),
    responseNumber: varchar('response_number', { length: 80 }).notNull(),
    questionId: uuid('question_id')
      .notNull()
      .references(() => csiQuestions.id),
    customerId: uuid('customer_id'),
    bookingId: uuid('booking_id'),
    deliveryId: uuid('delivery_id'),
    complaintId: uuid('complaint_id'),
    scoreValue: numeric('score_value', { precision: 8, scale: 2 }),
    answerText: text('answer_text'),
    sentiment: varchar('sentiment', { length: 40 }),
    answeredAt: timestamp('answered_at', { withTimezone: true }).defaultNow().notNull(),
    capturedBy: uuid('captured_by'),
    status: varchar('status', { length: 40 }).default('recorded').notNull(),
  },
  (table) => ({
    responseIdx: uniqueIndex('care_csi_answer_resp_uidx').on(table.tenantId, table.responseNumber, table.questionId),
    questionIdx: index('care_csi_answer_question_idx').on(table.tenantId, table.questionId),
    customerIdx: index('care_csi_answer_customer_idx').on(table.tenantId, table.customerId),
    sentimentIdx: index('care_csi_answer_sentiment_idx').on(table.tenantId, table.sentiment, table.answeredAt),
  }),
);

export const escalationMatrices = pgTable(
  'escalation_matrices',
  {
    ...auditColumns(),
    matrixCode: varchar('matrix_code', { length: 80 }).notNull(),
    matrixName: varchar('matrix_name', { length: 160 }).notNull(),
    appliesToType: varchar('applies_to_type', { length: 60 }).notNull(),
    severity: varchar('severity', { length: 40 }),
    brandCode: varchar('brand_code', { length: 60 }),
    branchScopeId: uuid('branch_scope_id'),
    slaPolicy: jsonb('sla_policy').$type<Record<string, unknown>>().default({}).notNull(),
    effectiveFrom: timestamp('effective_from', { withTimezone: true }).defaultNow().notNull(),
    effectiveTo: timestamp('effective_to', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('care_esc_matrix_code_uidx').on(table.tenantId, table.matrixCode),
    appliesIdx: index('care_esc_matrix_applies_idx').on(table.tenantId, table.appliesToType, table.severity),
    branchIdx: index('care_esc_matrix_branch_idx').on(table.tenantId, table.branchScopeId),
    statusIdx: index('care_esc_matrix_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const escalationMatrixLevels = pgTable(
  'escalation_matrix_levels',
  {
    ...auditColumns(),
    escalationMatrixId: uuid('escalation_matrix_id')
      .notNull()
      .references(() => escalationMatrices.id),
    levelNumber: integer('level_number').notNull(),
    levelName: varchar('level_name', { length: 120 }).notNull(),
    triggerAfterMinutes: integer('trigger_after_minutes').notNull(),
    assigneeRoleCode: varchar('assignee_role_code', { length: 80 }),
    assigneeUserId: uuid('assignee_user_id'),
    notificationTemplateCode: varchar('notification_template_code', { length: 80 }),
    autoEscalate: boolean('auto_escalate').default(true).notNull(),
    requiresManagerApproval: boolean('requires_manager_approval').default(false).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    levelIdx: uniqueIndex('care_esc_level_matrix_level_uidx').on(table.tenantId, table.escalationMatrixId, table.levelNumber),
    matrixIdx: index('care_esc_level_matrix_idx').on(table.tenantId, table.escalationMatrixId),
    assigneeIdx: index('care_esc_level_assignee_idx').on(table.tenantId, table.assigneeRoleCode, table.assigneeUserId),
    statusIdx: index('care_esc_level_status_idx').on(table.tenantId, table.status),
  }),
);
