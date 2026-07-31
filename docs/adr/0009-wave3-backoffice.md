# ADR 0009: Wave 3 Back-Office Portals

## Status

Accepted

## Context

BRD ONE Wave 3 expands the dealer operating system into back-office operations that support demand generation, people operations, procurement, and asset control. These functions need navigable portal foundations before dedicated domain packages and persistence adapters are finalized.

## Decision

1. Introduce Wave 3 portals under `apps/web/src/app/(portals)`:
   - `/marketing` with campaigns, campaign detail, events, and attribution.
   - `/hr` with employees, attendance, leave, payroll, and recruitment.
   - `/procurement` with vendors, requisitions, purchase orders, GRNs, and payments.
   - `/assets` with fixed asset register, demo fleet, facilities, and IT assets.
2. Seed UI and API stubs from production-shaped fixtures in `apps/web/src/lib/fixtures` until domain packages land.
3. Add JWT-guarded v1 API list resources for:
   - `/api/v1/marketing/campaigns`
   - `/api/v1/hr/employees`
   - `/api/v1/procurement/purchase-orders`
   - `/api/v1/assets/fixed-assets`
4. Extend the OpenAPI contract with Wave 3 paths and schema anchors so parallel backend/domain work has a stable seam.
5. Preserve BRD ONE design tokens: teal `#0B3D3A`, copper `#B87333`, and parchment surfaces.

## Consequences

- Back-office teams get navigable operating surfaces before persistence is implemented.
- The fixture shapes can become production seed records for future marketing, HR, procurement, and assets packages.
- API stubs remain explicit about authentication and query validation while returning fixture data.
- Future domain packages should replace fixtures through repository/service adapters without changing the portal route structure.
