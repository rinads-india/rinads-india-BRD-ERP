# ADR 0008: Wave 2 Workshop Module Foundation

## Status

Accepted

## Context

BRD ONE Wave 2 expands the dealer operating system beyond sales fulfillment into workshop operations. Service teams need a portal foundation for appointments, repair orders/job cards, bay control, warranty claims, AMC follow-up, labour/parts visibility, and average repair-order value.

## Decision

1. Introduce a Workshop portal under `/workshop` with route workspaces for:
   - Dashboard KPIs
   - Appointments
   - Job cards and job-card detail
   - Bay board
   - Warranty claims
2. Keep the first UI foundation seeded from production-shaped fixtures in `apps/web/src/lib/fixtures/workshop.ts` until a dedicated workshop domain package and repository adapters are added.
3. Extend the v1 OpenAPI contract with `/workshop/*` resources so backend/domain work can follow a documented API seam.
4. Preserve BRD ONE design tokens: teal `#0B3D3A`, copper `#B87333`, and parchment surfaces.

## Consequences

- Workshop users get a navigable operating surface before persistence is implemented.
- Future service billing, parts counter, OEM warranty, and technician productivity modules have stable route and API anchors.
- The fixture-only implementation is intentionally scoped to UI seed data; domain hardening should follow the booking pipeline port/service pattern.
