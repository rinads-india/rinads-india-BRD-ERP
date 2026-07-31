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

import { assetLocations, fixedAssets } from './register.js';
import { amount, assetTable, jsonRecord } from './_helpers.js';

export const itAssets = assetTable(
  'it_assets',
  'am_it',
  {
    assetId: uuid('asset_id').references(() => fixedAssets.id),
    assetTag: varchar('asset_tag', { length: 120 }).notNull(),
    deviceType: varchar('device_type', { length: 48 }).notNull(),
    hostname: varchar('hostname', { length: 160 }),
    serialNumber: varchar('serial_number', { length: 120 }),
    manufacturerName: varchar('manufacturer_name', { length: 160 }),
    modelName: varchar('model_name', { length: 160 }),
    operatingSystem: varchar('operating_system', { length: 160 }),
    processor: varchar('processor', { length: 160 }),
    memoryGb: integer('memory_gb'),
    storageGb: integer('storage_gb'),
    locationId: uuid('location_id').references(() => assetLocations.id),
    managedByUserId: uuid('managed_by_user_id'),
    lastSeenAt: timestamp('last_seen_at', { withTimezone: true }),
  },
  (table) => ({
    tagUq: uniqueIndex('am_it_tag_uq').on(table.tenantId, table.assetTag),
  }),
);

export const itAssetAssignments = assetTable('it_asset_assignments', 'am_it_assign', {
  itAssetId: uuid('it_asset_id')
    .notNull()
    .references(() => itAssets.id),
  assignedToUserId: uuid('assigned_to_user_id').notNull(),
  assignmentType: varchar('assignment_type', { length: 48 }).default('primary').notNull(),
  assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
  expectedReturnAt: timestamp('expected_return_at', { withTimezone: true }),
  returnedAt: timestamp('returned_at', { withTimezone: true }),
  conditionOut: varchar('condition_out', { length: 48 }),
  conditionIn: varchar('condition_in', { length: 48 }),
  remarks: text('remarks'),
});

export const softwareLicenses = assetTable(
  'software_licenses',
  'am_sw_lic',
  {
    licenseCode: varchar('license_code', { length: 80 }).notNull(),
    softwareName: varchar('software_name', { length: 160 }).notNull(),
    vendorName: varchar('vendor_name', { length: 160 }),
    licenseType: varchar('license_type', { length: 48 }).notNull(),
    licenseMetric: varchar('license_metric', { length: 48 }).notNull(),
    seatsPurchased: integer('seats_purchased').default(0).notNull(),
    seatsAllocated: integer('seats_allocated').default(0).notNull(),
    purchasedOn: date('purchased_on'),
    expiresOn: date('expires_on'),
    annualCostAmount: amount('annual_cost_amount'),
    licenseKeyMasked: varchar('license_key_masked', { length: 120 }),
  },
  (table) => ({
    licenseUq: uniqueIndex('am_sw_lic_code_uq').on(table.tenantId, table.licenseCode),
  }),
);

export const licenseAssignments = assetTable('license_assignments', 'am_sw_assign', {
  softwareLicenseId: uuid('software_license_id')
    .notNull()
    .references(() => softwareLicenses.id),
  assignedToUserId: uuid('assigned_to_user_id'),
  itAssetId: uuid('it_asset_id').references(() => itAssets.id),
  assignedAt: timestamp('assigned_at', { withTimezone: true }).defaultNow().notNull(),
  revokedAt: timestamp('revoked_at', { withTimezone: true }),
  activationReference: varchar('activation_reference', { length: 160 }),
});

export const itIncidents = assetTable(
  'it_incidents',
  'am_it_inc',
  {
    incidentNumber: varchar('incident_number', { length: 80 }).notNull(),
    itAssetId: uuid('it_asset_id').references(() => itAssets.id),
    reportedBy: uuid('reported_by').notNull(),
    reportedAt: timestamp('reported_at', { withTimezone: true }).defaultNow().notNull(),
    incidentType: varchar('incident_type', { length: 64 }).notNull(),
    severity: varchar('severity', { length: 32 }).notNull(),
    impact: varchar('impact', { length: 32 }).default('single_user').notNull(),
    assignedTo: uuid('assigned_to'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    resolutionSummary: text('resolution_summary'),
    description: text('description').notNull(),
  },
  (table) => ({
    incidentUq: uniqueIndex('am_it_inc_no_uq').on(table.tenantId, table.incidentNumber),
  }),
);

export const itMaintenanceLogs = assetTable(
  'it_maintenance_logs',
  'am_it_maint',
  {
    itAssetId: uuid('it_asset_id')
      .notNull()
      .references(() => itAssets.id),
    maintenanceNumber: varchar('maintenance_number', { length: 80 }).notNull(),
    maintenanceType: varchar('maintenance_type', { length: 48 }).notNull(),
    performedBy: uuid('performed_by'),
    performedAt: timestamp('performed_at', { withTimezone: true }).defaultNow().notNull(),
    downtimeMinutes: integer('downtime_minutes').default(0).notNull(),
    costAmount: amount('cost_amount'),
    nextDueOn: date('next_due_on'),
    notes: text('notes'),
  },
  (table) => ({
    maintenanceUq: uniqueIndex('am_it_maint_no_uq').on(table.tenantId, table.maintenanceNumber),
  }),
);

export const itAssetNetworkConfigs = assetTable('it_asset_network_configs', 'am_it_net', {
  itAssetId: uuid('it_asset_id')
    .notNull()
    .references(() => itAssets.id),
  macAddress: varchar('mac_address', { length: 32 }),
  ipAddress: varchar('ip_address', { length: 64 }),
  vlanCode: varchar('vlan_code', { length: 80 }),
  networkZone: varchar('network_zone', { length: 80 }),
  firewallPolicyCode: varchar('firewall_policy_code', { length: 80 }),
  lastVerifiedAt: timestamp('last_verified_at', { withTimezone: true }),
});

export const itAssetSecurityScans = assetTable(
  'it_asset_security_scans',
  'am_it_scan',
  {
    itAssetId: uuid('it_asset_id')
      .notNull()
      .references(() => itAssets.id),
    scanNumber: varchar('scan_number', { length: 80 }).notNull(),
    scannerName: varchar('scanner_name', { length: 120 }).notNull(),
    scannedAt: timestamp('scanned_at', { withTimezone: true }).defaultNow().notNull(),
    criticalFindings: integer('critical_findings').default(0).notNull(),
    highFindings: integer('high_findings').default(0).notNull(),
    mediumFindings: integer('medium_findings').default(0).notNull(),
    remediationDueOn: date('remediation_due_on'),
    scanPayload: jsonRecord('scan_payload'),
  },
  (table) => ({
    scanUq: uniqueIndex('am_it_scan_no_uq').on(table.tenantId, table.scanNumber),
  }),
);

export const softwareSubscriptions = assetTable(
  'software_subscriptions',
  'am_sw_sub',
  {
    softwareLicenseId: uuid('software_license_id').references(() => softwareLicenses.id),
    subscriptionNumber: varchar('subscription_number', { length: 80 }).notNull(),
    planName: varchar('plan_name', { length: 160 }).notNull(),
    billingFrequency: varchar('billing_frequency', { length: 48 }).notNull(),
    seatsSubscribed: integer('seats_subscribed').default(0).notNull(),
    startsOn: date('starts_on').notNull(),
    renewsOn: date('renews_on'),
    monthlyAmount: amount('monthly_amount'),
    autoRenew: boolean('auto_renew').default(false).notNull(),
  },
  (table) => ({
    subscriptionUq: uniqueIndex('am_sw_sub_no_uq').on(table.tenantId, table.subscriptionNumber),
  }),
);

export const licenseComplianceAudits = assetTable(
  'license_compliance_audits',
  'am_sw_audit',
  {
    auditNumber: varchar('audit_number', { length: 80 }).notNull(),
    softwareLicenseId: uuid('software_license_id')
      .notNull()
      .references(() => softwareLicenses.id),
    auditedOn: date('audited_on').notNull(),
    auditedBy: uuid('audited_by').notNull(),
    seatsEntitled: integer('seats_entitled').default(0).notNull(),
    seatsInstalled: integer('seats_installed').default(0).notNull(),
    overDeploymentCount: integer('over_deployment_count').default(0).notNull(),
    remediationPlan: text('remediation_plan'),
  },
  (table) => ({
    auditUq: uniqueIndex('am_sw_audit_no_uq').on(table.tenantId, table.auditNumber),
  }),
);
