# ADR 0011: Schema Scale to 1200+ Tables

## Status

Accepted

## Context

BRD ONE targets a SAP/CDK-class automotive enterprise data model for Indian multi-brand dealer groups. Wave 1–3 plus workshop delivered 736 tables. Remaining capability gaps included OEM franchise governance, loyalty/CLM, fleet/drivers, deep GST books, DPDPA compliance, AI/RAG feature stores, semantic reporting, and omnichannel telephony.

## Decision

Expand the modular monolith schema to **1,251** production PostgreSQL tables across additional bounded contexts:

- `oem` — franchise, schemes, targets, audits, DMS sync
- `loyalty` — programs, CLM journeys, referrals, churn/NBA
- `fleet` — drivers, trips, yard, GPS, inter-branch transport
- `accounts` — COA, GST returns, TDS/TCS, consolidations
- `compliance` — DPDPA, DSAR, risk, litigation, filings
- `ai` — embeddings, RAG, predictions, forecasts, guardrails
- `reporting` — catalog, KPI semantic layer, cubes
- `omnichannel` — 3CX/WhatsApp/SMS/email routing and SLA

All tables retain enterprise audit columns, `tenant_id`, soft delete, and indexes. Domains remain independently versionable packages; UI/API depth follows schema ownership.

## Consequences

- Database package is the system of record for enterprise breadth; application services can deepen incrementally per domain.
- Migration generation may require interactive Drizzle conflict resolution when column renames appear across large snapshots.
- RLS baseline continues to apply to every `tenant_id` table via `app_security.current_tenant_id()`.
