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

export const ledgers = pgTable(
  'ledgers',
  {
    ...auditColumns(),
    ledgerCode: varchar('ledger_code', { length: 80 }).notNull(),
    ledgerName: varchar('ledger_name', { length: 180 }).notNull(),
    companyId: uuid('company_id').notNull(),
    baseCurrency: varchar('base_currency', { length: 3 }).default('INR').notNull(),
    accountingStandard: varchar('accounting_standard', { length: 60 }).default('ind_as').notNull(),
    fiscalYearStartMonth: integer('fiscal_year_start_month').default(4).notNull(),
    retainedEarningsAccountId: uuid('retained_earnings_account_id'),
    roundingAccountId: uuid('rounding_account_id'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    settings: jsonb('settings').$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('billing_ledger_code_uidx').on(table.tenantId, table.ledgerCode),
    companyIdx: index('billing_ledger_company_idx').on(table.tenantId, table.companyId),
    statusIdx: index('billing_ledger_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const ledgerAccounts = pgTable(
  'ledger_accounts',
  {
    ...auditColumns(),
    ledgerId: uuid('ledger_id')
      .notNull()
      .references(() => ledgers.id),
    accountCode: varchar('account_code', { length: 80 }).notNull(),
    accountName: varchar('account_name', { length: 180 }).notNull(),
    accountType: varchar('account_type', { length: 60 }).notNull(),
    accountSubType: varchar('account_sub_type', { length: 80 }),
    parentAccountId: uuid('parent_account_id'),
    normalBalance: varchar('normal_balance', { length: 20 }).notNull(),
    taxCodeId: uuid('tax_code_id'),
    isControlAccount: boolean('is_control_account').default(false).notNull(),
    allowManualPosting: boolean('allow_manual_posting').default(true).notNull(),
    openingBalance: numeric('opening_balance', { precision: 16, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('billing_ledger_acct_code_uidx').on(table.tenantId, table.ledgerId, table.accountCode),
    ledgerIdx: index('billing_ledger_acct_ledger_idx').on(table.tenantId, table.ledgerId, table.status),
    parentIdx: index('billing_ledger_acct_parent_idx').on(table.tenantId, table.parentAccountId),
    typeIdx: index('billing_ledger_acct_type_idx').on(table.tenantId, table.accountType, table.accountSubType),
  }),
);

export const journalEntries = pgTable(
  'journal_entries',
  {
    ...auditColumns(),
    ledgerId: uuid('ledger_id')
      .notNull()
      .references(() => ledgers.id),
    journalNumber: varchar('journal_number', { length: 80 }).notNull(),
    journalDate: date('journal_date').notNull(),
    postingDate: date('posting_date').notNull(),
    sourceModule: varchar('source_module', { length: 60 }).notNull(),
    sourceType: varchar('source_type', { length: 80 }),
    sourceId: uuid('source_id'),
    narration: text('narration').notNull(),
    totalDebit: numeric('total_debit', { precision: 16, scale: 2 }).default('0').notNull(),
    totalCredit: numeric('total_credit', { precision: 16, scale: 2 }).default('0').notNull(),
    postedBy: uuid('posted_by'),
    postedAt: timestamp('posted_at', { withTimezone: true }),
    reversedEntryId: uuid('reversed_entry_id'),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('billing_journal_no_uidx').on(table.tenantId, table.ledgerId, table.journalNumber),
    ledgerDateIdx: index('billing_journal_ledger_date_idx').on(table.tenantId, table.ledgerId, table.postingDate),
    sourceIdx: index('billing_journal_source_idx').on(table.tenantId, table.sourceModule, table.sourceType, table.sourceId),
    statusIdx: index('billing_journal_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const journalLines = pgTable(
  'journal_lines',
  {
    ...auditColumns(),
    journalEntryId: uuid('journal_entry_id')
      .notNull()
      .references(() => journalEntries.id),
    ledgerAccountId: uuid('ledger_account_id')
      .notNull()
      .references(() => ledgerAccounts.id),
    lineNumber: integer('line_number').notNull(),
    costCenterId: uuid('cost_center_id'),
    partyType: varchar('party_type', { length: 60 }),
    partyId: uuid('party_id'),
    description: text('description'),
    debitAmount: numeric('debit_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    creditAmount: numeric('credit_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    taxCodeId: uuid('tax_code_id'),
    reconciliationReference: varchar('reconciliation_reference', { length: 120 }),
    status: varchar('status', { length: 40 }).default('posted').notNull(),
  },
  (table) => ({
    entryIdx: index('billing_journal_line_entry_idx').on(table.tenantId, table.journalEntryId),
    accountIdx: index('billing_journal_line_account_idx').on(table.tenantId, table.ledgerAccountId),
    partyIdx: index('billing_journal_line_party_idx').on(table.tenantId, table.partyType, table.partyId),
    costCenterIdx: index('billing_journal_line_cost_idx').on(table.tenantId, table.costCenterId),
  }),
);

export const fiscalPeriods = pgTable(
  'fiscal_periods',
  {
    ...auditColumns(),
    ledgerId: uuid('ledger_id')
      .notNull()
      .references(() => ledgers.id),
    periodCode: varchar('period_code', { length: 40 }).notNull(),
    fiscalYear: integer('fiscal_year').notNull(),
    periodNumber: integer('period_number').notNull(),
    startDate: date('start_date').notNull(),
    endDate: date('end_date').notNull(),
    closeStartedAt: timestamp('close_started_at', { withTimezone: true }),
    closedAt: timestamp('closed_at', { withTimezone: true }),
    closedBy: uuid('closed_by'),
    status: varchar('status', { length: 40 }).default('open').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('billing_fiscal_period_code_uidx').on(table.tenantId, table.ledgerId, table.periodCode),
    yearIdx: index('billing_fiscal_period_year_idx').on(table.tenantId, table.ledgerId, table.fiscalYear),
    dateIdx: index('billing_fiscal_period_date_idx').on(table.tenantId, table.startDate, table.endDate),
    statusIdx: index('billing_fiscal_period_status_idx').on(table.tenantId, table.status),
  }),
);

export const budgets = pgTable(
  'budgets',
  {
    ...auditColumns(),
    budgetCode: varchar('budget_code', { length: 80 }).notNull(),
    ledgerId: uuid('ledger_id')
      .notNull()
      .references(() => ledgers.id),
    fiscalYear: integer('fiscal_year').notNull(),
    budgetName: varchar('budget_name', { length: 180 }).notNull(),
    budgetType: varchar('budget_type', { length: 60 }).default('operating').notNull(),
    ownerUserId: uuid('owner_user_id'),
    versionNumber: integer('version_number').default(1).notNull(),
    approvedBy: uuid('approved_by'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    totalBudgetAmount: numeric('total_budget_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex('billing_budget_code_uidx').on(table.tenantId, table.budgetCode),
    ledgerYearIdx: index('billing_budget_ledger_year_idx').on(table.tenantId, table.ledgerId, table.fiscalYear),
    ownerIdx: index('billing_budget_owner_idx').on(table.tenantId, table.ownerUserId),
    statusIdx: index('billing_budget_status_idx').on(table.tenantId, table.status, table.deletedAt),
  }),
);

export const budgetLines = pgTable(
  'budget_lines',
  {
    ...auditColumns(),
    budgetId: uuid('budget_id')
      .notNull()
      .references(() => budgets.id),
    ledgerAccountId: uuid('ledger_account_id')
      .notNull()
      .references(() => ledgerAccounts.id),
    costCenterId: uuid('cost_center_id'),
    periodCode: varchar('period_code', { length: 40 }),
    lineNumber: integer('line_number').notNull(),
    budgetAmount: numeric('budget_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    committedAmount: numeric('committed_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    actualAmount: numeric('actual_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    varianceThresholdPercent: numeric('variance_threshold_percent', { precision: 5, scale: 2 }).default('10').notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    budgetIdx: index('billing_budget_line_budget_idx').on(table.tenantId, table.budgetId),
    accountIdx: index('billing_budget_line_account_idx').on(table.tenantId, table.ledgerAccountId),
    costCenterIdx: index('billing_budget_line_cost_idx').on(table.tenantId, table.costCenterId),
    periodIdx: index('billing_budget_line_period_idx').on(table.tenantId, table.periodCode),
  }),
);

export const fixedAssets = pgTable(
  'fixed_assets',
  {
    ...auditColumns(),
    assetNumber: varchar('asset_number', { length: 80 }).notNull(),
    ledgerId: uuid('ledger_id')
      .notNull()
      .references(() => ledgers.id),
    assetClass: varchar('asset_class', { length: 80 }).notNull(),
    assetName: varchar('asset_name', { length: 180 }).notNull(),
    purchaseDate: date('purchase_date').notNull(),
    capitalizationDate: date('capitalization_date').notNull(),
    purchaseCost: numeric('purchase_cost', { precision: 16, scale: 2 }).notNull(),
    salvageValue: numeric('salvage_value', { precision: 16, scale: 2 }).default('0').notNull(),
    usefulLifeMonths: integer('useful_life_months').notNull(),
    depreciationMethod: varchar('depreciation_method', { length: 60 }).default('straight_line').notNull(),
    locationBranchId: uuid('location_branch_id'),
    custodianUserId: uuid('custodian_user_id'),
    disposedAt: timestamp('disposed_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('active').notNull(),
  },
  (table) => ({
    numberIdx: uniqueIndex('billing_fixed_asset_no_uidx').on(table.tenantId, table.assetNumber),
    ledgerIdx: index('billing_fixed_asset_ledger_idx').on(table.tenantId, table.ledgerId),
    classIdx: index('billing_fixed_asset_class_idx').on(table.tenantId, table.assetClass, table.status),
    locationIdx: index('billing_fixed_asset_location_idx').on(table.tenantId, table.locationBranchId),
  }),
);

export const assetDepreciations = pgTable(
  'asset_depreciations',
  {
    ...auditColumns(),
    fixedAssetId: uuid('fixed_asset_id')
      .notNull()
      .references(() => fixedAssets.id),
    fiscalPeriodId: uuid('fiscal_period_id').references(() => fiscalPeriods.id),
    depreciationRunNumber: varchar('depreciation_run_number', { length: 80 }).notNull(),
    periodCode: varchar('period_code', { length: 40 }).notNull(),
    openingBookValue: numeric('opening_book_value', { precision: 16, scale: 2 }).notNull(),
    depreciationAmount: numeric('depreciation_amount', { precision: 16, scale: 2 }).notNull(),
    accumulatedDepreciation: numeric('accumulated_depreciation', { precision: 16, scale: 2 }).notNull(),
    closingBookValue: numeric('closing_book_value', { precision: 16, scale: 2 }).notNull(),
    journalEntryId: uuid('journal_entry_id').references(() => journalEntries.id),
    postedAt: timestamp('posted_at', { withTimezone: true }),
    status: varchar('status', { length: 40 }).default('calculated').notNull(),
  },
  (table) => ({
    assetPeriodIdx: uniqueIndex('billing_asset_dep_asset_period_uidx').on(table.tenantId, table.fixedAssetId, table.periodCode),
    runIdx: index('billing_asset_dep_run_idx').on(table.tenantId, table.depreciationRunNumber),
    journalIdx: index('billing_asset_dep_journal_idx').on(table.tenantId, table.journalEntryId),
    statusIdx: index('billing_asset_dep_status_idx').on(table.tenantId, table.status),
  }),
);
