# Tenancy Architecture

BRD ONE models dealership operations as tenant-scoped data with optional branch scope.

## Hierarchy

```mermaid
flowchart TD
  Tenant[BRD Group tenant] --> Company[BRD Automobiles Pvt Ltd]
  Company --> OEM[Maruti Suzuki]
  OEM --> Channel[NEXA channel]
  Company --> Region[Kerala region]
  Region --> Branch[Thrissur branch]
  Branch --> Warehouse[Warehouse]
  Branch --> Department[Sales Department]
  Department --> Team[NEXA Sales Team]
```

## Data isolation

- All tenant-owned tables include `tenant_id` via `auditColumns()`.
- Branch-operational rows populate `branch_id`.
- RLS policies in `packages/database/sql/rls/001_tenant_isolation.sql` compare `tenant_id` to `current_setting('app.tenant_id')`.
- Application requests set tenant context after authentication and before database access.

## Access scope

- Tenant scope: dealer principal, platform admins, shared configuration.
- Branch scope: sales managers, warehouses, operational reports.
- Team/owner scope: sales consultants, call agents, assigned work queues.

## Seed tenant

The database seed creates deterministic UUID records for BRD Group, BRD Automobiles Pvt Ltd, Maruti Suzuki/NEXA, Kerala, Thrissur, the sales department/team, sample users, roles, permissions, lead sources, catalog entries, and a sample lead/enquiry/booking.
