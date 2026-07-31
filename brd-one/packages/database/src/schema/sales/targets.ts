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
import { leads } from '../crm/leads.js';
import { bookings } from './bookings.js';

export const salesTargets = pgTable(
  'sales_targets',
  {
    ...auditColumns(),
    targetCode: varchar('target_code', { length: 80 }).notNull(),
    targetName: varchar('target_name', { length: 180 }).notNull(),
    targetPeriod: varchar('target_period', { length: 40 }).notNull(),
    periodStart: date('period_start').notNull(),
    periodEnd: date('period_end').notNull(),
    brandCode: varchar('brand_code', { length: 40 }),
    modelCode: varchar('model_code', { length: 80 }),
    targetMetric: varchar('target_metric', { length: 60 }).notNull(),
    targetValue: numeric('target_value', { precision: 14, scale: 2 }).notNull(),
    stretchValue: numeric('stretch_value', { precision: 14, scale: 2 }),
    ownerType: varchar('owner_type', { length: 40 }).default('branch').notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
  },
  (table) => ({
    codeIdx: uniqueIndex('sales_target_code_uidx').on(
      table.tenantId,
      table.branchId,
      table.targetCode,
    ),
    periodIdx: index('sales_target_period_idx').on(
      table.tenantId,
      table.branchId,
      table.periodStart,
      table.periodEnd,
    ),
    metricIdx: index('sales_target_metric_idx').on(
      table.tenantId,
      table.branchId,
      table.targetMetric,
      table.status,
    ),
  }),
);

export const targetAllocations = pgTable(
  'target_allocations',
  {
    ...auditColumns(),
    targetId: uuid('target_id')
      .notNull()
      .references(() => salesTargets.id),
    allocationType: varchar('allocation_type', { length: 40 }).notNull(),
    teamId: uuid('team_id'),
    userId: uuid('user_id'),
    allocatedValue: numeric('allocated_value', { precision: 14, scale: 2 }).notNull(),
    weightage: numeric('weightage', { precision: 5, scale: 2 }).default('100').notNull(),
    periodStart: date('period_start').notNull(),
    periodEnd: date('period_end').notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    allocationRules: jsonb('allocation_rules').$type<Record<string, unknown>>(),
  },
  (table) => ({
    targetIdx: index('sales_alloc_target_idx').on(table.tenantId, table.branchId, table.targetId),
    userIdx: index('sales_alloc_user_idx').on(
      table.tenantId,
      table.branchId,
      table.userId,
      table.status,
    ),
    teamIdx: index('sales_alloc_team_idx').on(
      table.tenantId,
      table.branchId,
      table.teamId,
      table.status,
    ),
  }),
);

export const executiveScorecards = pgTable(
  'executive_scorecards',
  {
    ...auditColumns(),
    scorecardNumber: varchar('scorecard_number', { length: 40 }).notNull(),
    userId: uuid('user_id').notNull(),
    teamId: uuid('team_id'),
    periodStart: date('period_start').notNull(),
    periodEnd: date('period_end').notNull(),
    enquiriesAssigned: integer('enquiries_assigned').default(0).notNull(),
    testDrivesCompleted: integer('test_drives_completed').default(0).notNull(),
    bookingsAchieved: integer('bookings_achieved').default(0).notNull(),
    retailAchieved: integer('retail_achieved').default(0).notNull(),
    cancellationCount: integer('cancellation_count').default(0).notNull(),
    revenueAchieved: numeric('revenue_achieved', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    marginAchieved: numeric('margin_achieved', { precision: 16, scale: 2 }).default('0').notNull(),
    conversionRate: numeric('conversion_rate', { precision: 5, scale: 2 }),
    customerSatisfactionScore: numeric('customer_satisfaction_score', { precision: 5, scale: 2 }),
    overallScore: numeric('overall_score', { precision: 6, scale: 2 }).default('0').notNull(),
    rankInBranch: integer('rank_in_branch'),
    calculatedAt: timestamp('calculated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_scorecard_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.scorecardNumber,
    ),
    userPeriodIdx: uniqueIndex('sales_scorecard_user_uidx').on(
      table.tenantId,
      table.branchId,
      table.userId,
      table.periodStart,
      table.periodEnd,
    ),
    rankIdx: index('sales_scorecard_rank_idx').on(
      table.tenantId,
      table.branchId,
      table.rankInBranch,
    ),
  }),
);

export const performanceReviews = pgTable(
  'performance_reviews',
  {
    ...auditColumns(),
    reviewNumber: varchar('review_number', { length: 40 }).notNull(),
    userId: uuid('user_id').notNull(),
    reviewerUserId: uuid('reviewer_user_id').notNull(),
    scorecardId: uuid('scorecard_id').references(() => executiveScorecards.id),
    reviewPeriodStart: date('review_period_start').notNull(),
    reviewPeriodEnd: date('review_period_end').notNull(),
    reviewType: varchar('review_type', { length: 60 }).default('monthly').notNull(),
    rating: varchar('rating', { length: 40 }),
    strengths: text('strengths'),
    improvementAreas: text('improvement_areas'),
    actionPlan: text('action_plan'),
    trainingRecommended: boolean('training_recommended').default(false).notNull(),
    reviewStatus: varchar('review_status', { length: 40 }).default('draft').notNull(),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    acknowledgedAt: timestamp('acknowledged_at', { withTimezone: true }),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_perf_review_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.reviewNumber,
    ),
    userIdx: index('sales_perf_review_user_idx').on(
      table.tenantId,
      table.branchId,
      table.userId,
      table.reviewPeriodStart,
    ),
    statusIdx: index('sales_perf_review_status_idx').on(
      table.tenantId,
      table.branchId,
      table.reviewStatus,
    ),
  }),
);

export const hotProspects = pgTable(
  'hot_prospects',
  {
    ...auditColumns(),
    leadId: uuid('lead_id').references(() => leads.id),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    customerId: uuid('customer_id').references(() => customers.id),
    assignedTo: uuid('assigned_to'),
    heatScore: numeric('heat_score', { precision: 6, scale: 2 }).notNull(),
    heatBucket: varchar('heat_bucket', { length: 40 }).notNull(),
    reasonCodes: jsonb('reason_codes').$type<string[]>().notNull(),
    expectedBookingDate: date('expected_booking_date'),
    expectedRetailValue: numeric('expected_retail_value', { precision: 14, scale: 2 }),
    nextBestAction: varchar('next_best_action', { length: 160 }),
    nextActionAt: timestamp('next_action_at', { withTimezone: true }),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => ({
    leadIdx: index('sales_hot_lead_idx').on(table.tenantId, table.branchId, table.leadId),
    assigneeIdx: index('sales_hot_assignee_idx').on(
      table.tenantId,
      table.branchId,
      table.assignedTo,
      table.isActive,
    ),
    scoreIdx: index('sales_hot_score_idx').on(table.tenantId, table.branchId, table.heatScore),
    actionIdx: index('sales_hot_action_idx').on(table.tenantId, table.branchId, table.nextActionAt),
  }),
);

export const lostCaseAnalyses = pgTable(
  'lost_case_analyses',
  {
    ...auditColumns(),
    enquiryId: uuid('enquiry_id').references(() => enquiries.id),
    bookingId: uuid('booking_id').references(() => bookings.id),
    customerId: uuid('customer_id').references(() => customers.id),
    lostCaseNumber: varchar('lost_case_number', { length: 40 }).notNull(),
    lostStage: varchar('lost_stage', { length: 60 }).notNull(),
    primaryReasonCode: varchar('primary_reason_code', { length: 80 }).notNull(),
    secondaryReasonCodes: jsonb('secondary_reason_codes').$type<string[]>(),
    lostToMake: varchar('lost_to_make', { length: 80 }),
    lostToModel: varchar('lost_to_model', { length: 120 }),
    lostToDealer: varchar('lost_to_dealer', { length: 180 }),
    priceGap: numeric('price_gap', { precision: 14, scale: 2 }),
    winBackEligible: boolean('win_back_eligible').default(true).notNull(),
    winBackDate: date('win_back_date'),
    analysedBy: uuid('analysed_by'),
    analysedAt: timestamp('analysed_at', { withTimezone: true }).defaultNow().notNull(),
    learningNotes: text('learning_notes'),
  },
  (table) => ({
    numberIdx: uniqueIndex('sales_lost_no_uidx').on(
      table.tenantId,
      table.branchId,
      table.lostCaseNumber,
    ),
    enquiryIdx: index('sales_lost_enq_idx').on(table.tenantId, table.branchId, table.enquiryId),
    reasonIdx: index('sales_lost_reason_idx').on(
      table.tenantId,
      table.branchId,
      table.primaryReasonCode,
    ),
    winBackIdx: index('sales_lost_winback_idx').on(
      table.tenantId,
      table.branchId,
      table.winBackEligible,
      table.winBackDate,
    ),
  }),
);
