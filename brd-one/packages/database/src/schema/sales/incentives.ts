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
} from "drizzle-orm/pg-core";

import { auditColumns, type JsonRecord } from "../_base.js";

export const incentiveSchemes = pgTable(
  "incentive_schemes",
  {
    ...auditColumns(),
    schemeCode: varchar("scheme_code", { length: 80 }).notNull(),
    schemeName: varchar("scheme_name", { length: 180 }).notNull(),
    schemeType: varchar("scheme_type", { length: 60 }).notNull(),
    moduleCode: varchar("module_code", { length: 80 }).notNull().default("sales"),
    targetMetric: varchar("target_metric", { length: 80 }).notNull(),
    payoutFrequency: varchar("payout_frequency", { length: 40 }).notNull().default("monthly"),
    effectiveFrom: date("effective_from").notNull(),
    effectiveTo: date("effective_to"),
    eligibilityRules: jsonb("eligibility_rules").$type<JsonRecord>().notNull().default({}),
    calculationRules: jsonb("calculation_rules").$type<JsonRecord>().notNull().default({}),
    budgetAmount: numeric("budget_amount", { precision: 14, scale: 2 }),
    ownerUserId: uuid("owner_user_id"),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("incentive_schemes_code_uidx").on(table.tenantId, table.schemeCode),
    tenantIdx: index("incentive_schemes_tenant_id_idx").on(table.tenantId),
    branchIdx: index("incentive_schemes_branch_id_idx").on(table.branchId),
    moduleIdx: index("incentive_schemes_module_idx").on(table.moduleCode),
    periodIdx: index("incentive_schemes_period_idx").on(table.tenantId, table.effectiveFrom, table.effectiveTo),
    statusIdx: index("incentive_schemes_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("incentive_schemes_deleted_at_idx").on(table.deletedAt),
  }),
);

export const incentiveSchemeSlabs = pgTable(
  "incentive_scheme_slabs",
  {
    ...auditColumns(),
    incentiveSchemeId: uuid("incentive_scheme_id")
      .notNull()
      .references(() => incentiveSchemes.id),
    slabCode: varchar("slab_code", { length: 80 }).notNull(),
    slabName: varchar("slab_name", { length: 160 }).notNull(),
    minValue: numeric("min_value", { precision: 14, scale: 2 }).notNull(),
    maxValue: numeric("max_value", { precision: 14, scale: 2 }),
    payoutType: varchar("payout_type", { length: 40 }).notNull().default("flat"),
    payoutValue: numeric("payout_value", { precision: 14, scale: 2 }).notNull(),
    acceleratorMultiplier: numeric("accelerator_multiplier", { precision: 6, scale: 2 }).default("1").notNull(),
    displayOrder: integer("display_order").notNull().default(0),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    slabUnique: uniqueIndex("incentive_slabs_code_uidx").on(
      table.tenantId,
      table.incentiveSchemeId,
      table.slabCode,
    ),
    schemeIdx: index("incentive_slabs_scheme_idx").on(table.tenantId, table.incentiveSchemeId),
    valueIdx: index("incentive_slabs_value_idx").on(table.tenantId, table.minValue, table.maxValue),
    statusIdx: index("incentive_slabs_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("incentive_slabs_deleted_at_idx").on(table.deletedAt),
  }),
);

export const incentiveSchemeAssignments = pgTable(
  "incentive_scheme_assignments",
  {
    ...auditColumns(),
    incentiveSchemeId: uuid("incentive_scheme_id")
      .notNull()
      .references(() => incentiveSchemes.id),
    assigneeType: varchar("assignee_type", { length: 40 }).notNull(),
    assigneeId: uuid("assignee_id").notNull(),
    assignedBy: uuid("assigned_by"),
    assignedAt: timestamp("assigned_at", { withTimezone: true }).defaultNow().notNull(),
    effectiveFrom: date("effective_from").notNull(),
    effectiveTo: date("effective_to"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    assignmentUnique: uniqueIndex("incentive_assignments_uidx").on(
      table.tenantId,
      table.incentiveSchemeId,
      table.assigneeType,
      table.assigneeId,
      table.effectiveFrom,
    ),
    schemeIdx: index("incentive_assignments_scheme_idx").on(table.tenantId, table.incentiveSchemeId),
    assigneeIdx: index("incentive_assignments_assignee_idx").on(table.tenantId, table.assigneeType, table.assigneeId),
    statusIdx: index("incentive_assignments_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("incentive_assignments_deleted_at_idx").on(table.deletedAt),
  }),
);

export const incentiveEarnings = pgTable(
  "incentive_earnings",
  {
    ...auditColumns(),
    incentiveSchemeId: uuid("incentive_scheme_id")
      .notNull()
      .references(() => incentiveSchemes.id),
    incentiveSchemeSlabId: uuid("incentive_scheme_slab_id").references(() => incentiveSchemeSlabs.id),
    earningNumber: varchar("earning_number", { length: 80 }).notNull(),
    earnerUserId: uuid("earner_user_id").notNull(),
    periodStart: date("period_start").notNull(),
    periodEnd: date("period_end").notNull(),
    metricValue: numeric("metric_value", { precision: 14, scale: 2 }).notNull(),
    grossAmount: numeric("gross_amount", { precision: 14, scale: 2 }).notNull(),
    adjustmentAmount: numeric("adjustment_amount", { precision: 14, scale: 2 }).default("0").notNull(),
    payableAmount: numeric("payable_amount", { precision: 14, scale: 2 }).notNull(),
    calculationSnapshot: jsonb("calculation_snapshot").$type<JsonRecord>().notNull().default({}),
    approvedBy: uuid("approved_by"),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("calculated"),
  },
  (table) => ({
    earningUnique: uniqueIndex("incentive_earnings_number_uidx").on(table.tenantId, table.earningNumber),
    schemeIdx: index("incentive_earnings_scheme_idx").on(table.tenantId, table.incentiveSchemeId),
    earnerIdx: index("incentive_earnings_earner_idx").on(table.tenantId, table.earnerUserId, table.periodStart),
    statusIdx: index("incentive_earnings_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("incentive_earnings_deleted_at_idx").on(table.deletedAt),
  }),
);

export const incentiveAdjustments = pgTable(
  "incentive_adjustments",
  {
    ...auditColumns(),
    incentiveEarningId: uuid("incentive_earning_id")
      .notNull()
      .references(() => incentiveEarnings.id),
    adjustmentNumber: varchar("adjustment_number", { length: 80 }).notNull(),
    adjustmentType: varchar("adjustment_type", { length: 60 }).notNull(),
    amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
    reasonCode: varchar("reason_code", { length: 80 }).notNull(),
    remarks: text("remarks"),
    requestedBy: uuid("requested_by"),
    approvedBy: uuid("approved_by"),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("pending"),
  },
  (table) => ({
    adjustmentUnique: uniqueIndex("incentive_adjustments_number_uidx").on(table.tenantId, table.adjustmentNumber),
    earningIdx: index("incentive_adjustments_earning_idx").on(table.tenantId, table.incentiveEarningId),
    statusIdx: index("incentive_adjustments_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("incentive_adjustments_deleted_at_idx").on(table.deletedAt),
  }),
);

export const incentivePayouts = pgTable(
  "incentive_payouts",
  {
    ...auditColumns(),
    payoutNumber: varchar("payout_number", { length: 80 }).notNull(),
    earnerUserId: uuid("earner_user_id").notNull(),
    periodStart: date("period_start").notNull(),
    periodEnd: date("period_end").notNull(),
    grossAmount: numeric("gross_amount", { precision: 14, scale: 2 }).notNull(),
    deductionAmount: numeric("deduction_amount", { precision: 14, scale: 2 }).default("0").notNull(),
    netAmount: numeric("net_amount", { precision: 14, scale: 2 }).notNull(),
    payoutMode: varchar("payout_mode", { length: 60 }).notNull().default("payroll"),
    payrollReference: varchar("payroll_reference", { length: 120 }),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("pending"),
  },
  (table) => ({
    payoutUnique: uniqueIndex("incentive_payouts_number_uidx").on(table.tenantId, table.payoutNumber),
    earnerIdx: index("incentive_payouts_earner_idx").on(table.tenantId, table.earnerUserId, table.periodStart),
    statusIdx: index("incentive_payouts_status_idx").on(table.tenantId, table.status),
    paidAtIdx: index("incentive_payouts_paid_at_idx").on(table.tenantId, table.paidAt),
    deletedAtIdx: index("incentive_payouts_deleted_at_idx").on(table.deletedAt),
  }),
);

export const contestCampaigns = pgTable(
  "contest_campaigns",
  {
    ...auditColumns(),
    contestCode: varchar("contest_code", { length: 80 }).notNull(),
    contestName: varchar("contest_name", { length: 180 }).notNull(),
    contestType: varchar("contest_type", { length: 60 }).notNull(),
    metricCode: varchar("metric_code", { length: 80 }).notNull(),
    startsOn: date("starts_on").notNull(),
    endsOn: date("ends_on").notNull(),
    audienceRules: jsonb("audience_rules").$type<JsonRecord>().notNull().default({}),
    scoringRules: jsonb("scoring_rules").$type<JsonRecord>().notNull().default({}),
    rewardRules: jsonb("reward_rules").$type<JsonRecord>().notNull().default({}),
    budgetAmount: numeric("budget_amount", { precision: 14, scale: 2 }),
    ownerUserId: uuid("owner_user_id"),
    status: varchar("status", { length: 40 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => ({
    codeUnique: uniqueIndex("contest_campaigns_code_uidx").on(table.tenantId, table.contestCode),
    tenantIdx: index("contest_campaigns_tenant_id_idx").on(table.tenantId),
    branchIdx: index("contest_campaigns_branch_id_idx").on(table.branchId),
    periodIdx: index("contest_campaigns_period_idx").on(table.tenantId, table.startsOn, table.endsOn),
    statusIdx: index("contest_campaigns_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("contest_campaigns_deleted_at_idx").on(table.deletedAt),
  }),
);

export const contestParticipants = pgTable(
  "contest_participants",
  {
    ...auditColumns(),
    contestCampaignId: uuid("contest_campaign_id")
      .notNull()
      .references(() => contestCampaigns.id),
    participantType: varchar("participant_type", { length: 40 }).notNull(),
    participantId: uuid("participant_id").notNull(),
    enrolledBy: uuid("enrolled_by"),
    enrolledAt: timestamp("enrolled_at", { withTimezone: true }).defaultNow().notNull(),
    baselineValue: numeric("baseline_value", { precision: 14, scale: 2 }).default("0").notNull(),
    currentValue: numeric("current_value", { precision: 14, scale: 2 }).default("0").notNull(),
    score: numeric("score", { precision: 14, scale: 2 }).default("0").notNull(),
    rank: integer("rank"),
    status: varchar("status", { length: 40 }).notNull().default("active"),
  },
  (table) => ({
    participantUnique: uniqueIndex("contest_participants_uidx").on(
      table.tenantId,
      table.contestCampaignId,
      table.participantType,
      table.participantId,
    ),
    campaignIdx: index("contest_participants_campaign_idx").on(table.tenantId, table.contestCampaignId),
    participantIdx: index("contest_participants_person_idx").on(table.tenantId, table.participantType, table.participantId),
    rankIdx: index("contest_participants_rank_idx").on(table.tenantId, table.contestCampaignId, table.rank),
    statusIdx: index("contest_participants_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("contest_participants_deleted_at_idx").on(table.deletedAt),
  }),
);

export const contestRewards = pgTable(
  "contest_rewards",
  {
    ...auditColumns(),
    contestCampaignId: uuid("contest_campaign_id")
      .notNull()
      .references(() => contestCampaigns.id),
    contestParticipantId: uuid("contest_participant_id").references(() => contestParticipants.id),
    rewardCode: varchar("reward_code", { length: 80 }).notNull(),
    rewardName: varchar("reward_name", { length: 160 }).notNull(),
    rewardType: varchar("reward_type", { length: 60 }).notNull(),
    rewardValue: numeric("reward_value", { precision: 14, scale: 2 }),
    rankFrom: integer("rank_from"),
    rankTo: integer("rank_to"),
    awardedBy: uuid("awarded_by"),
    awardedAt: timestamp("awarded_at", { withTimezone: true }),
    status: varchar("status", { length: 40 }).notNull().default("configured"),
  },
  (table) => ({
    rewardUnique: uniqueIndex("contest_rewards_code_uidx").on(
      table.tenantId,
      table.contestCampaignId,
      table.rewardCode,
    ),
    campaignIdx: index("contest_rewards_campaign_idx").on(table.tenantId, table.contestCampaignId),
    participantIdx: index("contest_rewards_participant_idx").on(table.tenantId, table.contestParticipantId),
    statusIdx: index("contest_rewards_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("contest_rewards_deleted_at_idx").on(table.deletedAt),
  }),
);

export const contestLeaderboards = pgTable(
  "contest_leaderboards",
  {
    ...auditColumns(),
    contestCampaignId: uuid("contest_campaign_id")
      .notNull()
      .references(() => contestCampaigns.id),
    snapshotNumber: varchar("snapshot_number", { length: 80 }).notNull(),
    snapshotAt: timestamp("snapshot_at", { withTimezone: true }).defaultNow().notNull(),
    leaderboardScope: varchar("leaderboard_scope", { length: 60 }).notNull().default("tenant"),
    topEntries: jsonb("top_entries").$type<JsonRecord>().notNull().default({}),
    totalParticipants: integer("total_participants").notNull().default(0),
    generatedBy: uuid("generated_by"),
    status: varchar("status", { length: 40 }).notNull().default("published"),
  },
  (table) => ({
    snapshotUnique: uniqueIndex("contest_leaderboards_snapshot_uidx").on(
      table.tenantId,
      table.contestCampaignId,
      table.snapshotNumber,
    ),
    campaignIdx: index("contest_leaderboards_campaign_idx").on(table.tenantId, table.contestCampaignId),
    snapshotIdx: index("contest_leaderboards_snapshot_idx").on(table.tenantId, table.snapshotAt),
    statusIdx: index("contest_leaderboards_status_idx").on(table.tenantId, table.status),
    deletedAtIdx: index("contest_leaderboards_deleted_at_idx").on(table.deletedAt),
  }),
);
