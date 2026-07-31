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
import { customers } from './customers.js';

export const customerTimelineEvents = pgTable(
  'customer_timeline_events',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    eventType: varchar('event_type', { length: 80 }).notNull(),
    eventCategory: varchar('event_category', { length: 80 }).notNull(),
    eventTitle: varchar('event_title', { length: 180 }).notNull(),
    eventDescription: text('event_description'),
    occurredAt: timestamp('occurred_at', { withTimezone: true }).notNull(),
    sourceSystem: varchar('source_system', { length: 80 }).notNull(),
    sourceEntityType: varchar('source_entity_type', { length: 80 }),
    sourceEntityId: uuid('source_entity_id'),
    actorUserId: uuid('actor_user_id'),
    importance: integer('importance').default(3).notNull(),
    visibility: varchar('visibility', { length: 40 }).default('internal').notNull(),
    payload: jsonb('payload').$type<Record<string, unknown>>(),
  },
  (table) => ({
    customerTimeIdx: index('crm_c360_event_cust_idx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.occurredAt,
    ),
    typeIdx: index('crm_c360_event_type_idx').on(table.tenantId, table.branchId, table.eventType),
    sourceIdx: index('crm_c360_event_source_idx').on(
      table.tenantId,
      table.branchId,
      table.sourceEntityType,
      table.sourceEntityId,
    ),
  }),
);

export const customerInsights = pgTable(
  'customer_insights',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    insightType: varchar('insight_type', { length: 80 }).notNull(),
    insightCode: varchar('insight_code', { length: 100 }).notNull(),
    title: varchar('title', { length: 180 }).notNull(),
    description: text('description').notNull(),
    confidenceScore: numeric('confidence_score', { precision: 5, scale: 2 }).notNull(),
    severity: varchar('severity', { length: 40 }).default('medium').notNull(),
    recommendedAction: text('recommended_action'),
    generatedBy: varchar('generated_by', { length: 80 }).default('system').notNull(),
    generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    acknowledgedAt: timestamp('acknowledged_at', { withTimezone: true }),
    acknowledgedBy: uuid('acknowledged_by'),
    isActive: boolean('is_active').default(true).notNull(),
    evidence: jsonb('evidence').$type<Record<string, unknown>>(),
  },
  (table) => ({
    insightIdx: uniqueIndex('crm_c360_insight_uidx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.insightCode,
    ),
    activeIdx: index('crm_c360_insight_active_idx').on(
      table.tenantId,
      table.branchId,
      table.isActive,
      table.severity,
    ),
    typeIdx: index('crm_c360_insight_type_idx').on(
      table.tenantId,
      table.branchId,
      table.insightType,
    ),
  }),
);

export const customerLifetimeValue = pgTable(
  'customer_lifetime_value',
  {
    ...auditColumns(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    snapshotDate: date('snapshot_date').notNull(),
    totalVehicleRevenue: numeric('total_vehicle_revenue', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    totalServiceRevenue: numeric('total_service_revenue', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    totalInsuranceRevenue: numeric('total_insurance_revenue', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    totalAccessoryRevenue: numeric('total_accessory_revenue', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    totalFinancePayout: numeric('total_finance_payout', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    grossMargin: numeric('gross_margin', { precision: 16, scale: 2 }).default('0').notNull(),
    vehicleCount: integer('vehicle_count').default(0).notNull(),
    referralCount: integer('referral_count').default(0).notNull(),
    retentionScore: numeric('retention_score', { precision: 5, scale: 2 }),
    churnRiskScore: numeric('churn_risk_score', { precision: 5, scale: 2 }),
    nextBestOffer: varchar('next_best_offer', { length: 160 }),
    calculationVersion: varchar('calculation_version', { length: 60 }).notNull(),
    calculationInputs: jsonb('calculation_inputs').$type<Record<string, unknown>>(),
  },
  (table) => ({
    snapshotIdx: uniqueIndex('crm_c360_ltv_snapshot_uidx').on(
      table.tenantId,
      table.branchId,
      table.customerId,
      table.snapshotDate,
    ),
    valueIdx: index('crm_c360_ltv_value_idx').on(table.tenantId, table.branchId, table.grossMargin),
    riskIdx: index('crm_c360_ltv_risk_idx').on(
      table.tenantId,
      table.branchId,
      table.churnRiskScore,
    ),
  }),
);
