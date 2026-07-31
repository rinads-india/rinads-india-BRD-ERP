# ADR 0002: Multi-Tenant Hierarchy

## Status

Accepted

## Context

BRD Group operates across companies, OEM brands, channels, regions, branches, warehouses, departments, and teams. Users need tenant-wide, branch-scoped, and role-specific visibility.

## Decision

Every tenant-owned table includes `tenant_id` through `auditColumns()`. Branch-scoped records additionally populate `branch_id`. The organizational spine is Tenant -> Company -> OEM Brand/Channel -> Region -> Branch -> Warehouse/Department -> Team. PostgreSQL RLS policies use `current_setting('app.tenant_id')` for tenant isolation.

## Consequences

- Tenant isolation is explicit in schema, RLS, services, and tests.
- Branch context remains optional for tenant-wide setup data and mandatory by invariant for operational records.
- Reporting can aggregate from branch to company/tenant without cross-tenant joins.
- Background jobs must set tenant context or use controlled service roles.
