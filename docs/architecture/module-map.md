# BRD ONE Module Map

BRD ONE Wave 1 is a modular monolith: domain packages own business behavior,
`packages/database` owns persistence schema, and `apps/web` hosts the web/API
surface. Cross-domain automation flows through events, workflow, and the outbox.

## Wave 1 production modules

| Module | Package / path | Primary responsibility |
| --- | --- | --- |
| Web portal and API | `apps/web` | Next.js application, JWT-guarded v1 API routes, demo composition root, role-specific experiences. |
| API contracts | `packages/api-contracts` | OpenAPI contract source and generated API artifacts. |
| Database | `packages/database` | Drizzle schema, generated SQL migrations, seed data, RLS SQL, database scripts. |
| Shared kernel | `packages/shared` | IDs, tenant context, money, phone, pagination, shared constants. |
| Auth | `packages/auth` | Password policy, sessions, JWT, MFA, RBAC/ABAC helpers, SSO-ready primitives. |
| Events | `packages/events` | Event bus contracts, registry, handlers, outbox primitives. |
| Workflow | `packages/workflow` | Workflow definitions, task orchestration, approval lifecycle scaffolding. |
| UI kit | `packages/ui` | Shared BRD ONE components and design tokens for product surfaces. |
| Platform domain | `packages/domain-platform` | Tenants, organizations, identity, RBAC/ABAC, audit, notifications, documents, integrations, security, reporting. |
| CRM domain | `packages/domain-crm` | Lead sources, leads, enquiries, customers, followups, communications, customer 360, attribution. |
| Sales domain | `packages/domain-sales` | Quotations, test drives, exchange, bookings, targets, accessories sales, incentives, contests. |
| Stock domain | `packages/domain-stock` | Vehicle catalog, inventory, allocation, transit, accessory stock. |
| Finance domain | `packages/domain-finance` | Loan lifecycle, lenders, payment operations, reconciliation hooks. |
| Insurance domain | `packages/domain-insurance` | Insurers, policy issuance, renewals, claims-ready policy records. |
| RTO domain | `packages/domain-rto` | Registration cases, documents, fees, status tracking. |
| Billing domain | `packages/domain-billing` | Invoices, invoice lines, accounts extensions, tax-ready billing records. |
| Delivery domain | `packages/domain-delivery` | Delivery planning, checklist, handover, post-delivery readiness. |
| Customer Care domain | `packages/domain-customercare` | PSF, NPS/CSI, complaints, escalations, resolutions. |
| Workshop portal foundation | `apps/web/src/app/(portals)/workshop` | Wave 2 service dashboard, appointments, job cards, bay board, warranty UI, and OpenAPI anchors. |
| Marketing portal foundation | `apps/web/src/app/(portals)/marketing` | Wave 3 campaign dashboard, campaign detail, event pipeline, attribution UI, fixture seed data, and OpenAPI/API anchors. |
| HR portal foundation | `apps/web/src/app/(portals)/hr` | Wave 3 headcount, attendance, leave, payroll, employee, and recruitment UI with fixture seed data and API anchors. |
| Procurement portal foundation | `apps/web/src/app/(portals)/procurement` | Wave 3 purchase-to-pay UI covering vendors, requisitions, purchase orders, GRNs, payments, and API anchors. |
| Assets portal foundation | `apps/web/src/app/(portals)/assets` | Wave 3 fixed assets, demo fleet, facilities maintenance, IT inventory UI, fixture seed data, and API anchors. |
| AI platform foundation | `apps/web/src/app/(portals)/ai` and `apps/web/src/server/ai-platform.ts` | AI command center, RAG, lead scoring, allocation, churn, forecasts, anomalies, recommendations, fixture-backed APIs, and future `@brd-one/domain-ai` composition seam. |
| Mobile role apps | `apps/mobile/apps/{sales,workshop,customer,manager}` | Flutter 3 / Material 3 apps for sales executives, service advisors, customers, and branch/GM managers. |
| Mobile shared packages | `apps/mobile/packages/{brd_one_core,brd_one_ui}` | Mobile API client seam, structured errors, auth state, teal/copper theme, and reusable responsive widgets. |
| Configuration | `packages/config` | Environment and application configuration helpers. |
| Infrastructure | `infra` | Docker, Kubernetes, CI/CD, and local platform scaffolding. |
| Architecture decisions | `docs/adr` | ADRs for modular monolith, tenancy, events, RBAC/ABAC, Drizzle, and sales spine. |

## Mobile applications

Flutter mobile role apps are available under `apps/mobile/apps` and consume shared
mobile packages under `apps/mobile/packages`:

- Sales: splash, tenant login, MFA, dashboard KPIs, leads, bookings, 7-stage pipeline, and More.
- Workshop: login/MFA, dashboard, appointments, job cards with labour/parts, and bays.
- Customer: simplified phone/email login, booking status, documents, service booking CTA, NPS, and complaints.
- Manager: command KPIs, approvals inbox, team scorecards, and AI insights for lead scores/anomalies.

ADR: [0013-flutter-mobile-apps.md](../adr/0013-flutter-mobile-apps.md)

## Wave 1 database module coverage

- Platform foundation: tenant hierarchy, organization tree, identity, RBAC,
  ABAC, audit, activity, workflow, events, scheduler, search, localization,
  feature flags, config, documents, storage, notifications, API gateway,
  integrations, security, reports, dashboards, saved filters, exports.
- Customer acquisition: source catalog, marketing attribution, leads,
  duplicates, assignment, scoring, enquiries, communications, customer master,
  customer 360 snapshots.
- Sales spine: quotations, test drives, exchange, bookings, collections,
  approvals, cancellations, retail commitments, targets, accessories,
  incentives, contests.
- Fulfillment and back office: stock catalog/inventory/allocation/transit,
  finance/lenders/loans/payments, insurance, RTO, billing/invoicing, delivery,
  customer care.

## Booking delivery pipeline (Wave 1+)

Operational booking-to-delivery uses a 7-stage GHL pipeline UI with nested 12 optimized activities and parallel clearances:

- Workflow: `packages/workflow/src/definitions/booking-delivery-pipeline.ts`
- Constants: `BOOKING_PIPELINE_STAGES` / `OPTIMIZED_PROCESS_ACTIVITIES` in `@brd-one/shared`
- Domain/API seam: `BookingPipelineService`, `BookingPipelineRepository`, `/api/v1/bookings/pipeline`
- UI: `/sales/bookings` and `/sales/bookings/[id]/{verification|clearance|invoicing|insurance-rto|fitment-pdi|delivery|closed-won}`
- ADR: [0007-booking-delivery-pipeline.md](../adr/0007-booking-delivery-pipeline.md)

## Wave 2 workshop foundation

The workshop module foundation is delivered as an in-progress Wave 2 surface:

- UI: `/workshop`, `/workshop/appointments`, `/workshop/job-cards`, `/workshop/job-cards/[id]`, `/workshop/bays`, `/workshop/warranty`
- Seed data: `apps/web/src/lib/fixtures/workshop.ts`
- OpenAPI anchors: `/workshop/dashboard`, `/workshop/appointments`, `/workshop/job-cards`, `/workshop/bays`, `/workshop/warranty`
- ADR: [0008-workshop-module.md](../adr/0008-workshop-module.md)

## Wave 3 back-office foundation

Wave 3 delivers fixture-backed back-office portals and v1 API anchors while domain packages land in parallel:

- Marketing UI: `/marketing`, `/marketing/campaigns`, `/marketing/campaigns/[id]`, `/marketing/events`, `/marketing/attribution`
- HR UI: `/hr`, `/hr/employees`, `/hr/attendance`, `/hr/leave`, `/hr/payroll`, `/hr/recruitment`
- Procurement UI: `/procurement`, `/procurement/vendors`, `/procurement/requisitions`, `/procurement/orders`, `/procurement/grn`, `/procurement/payments`
- Assets UI: `/assets`, `/assets/register`, `/assets/demo-fleet`, `/assets/facilities`, `/assets/it`
- Seed data: `apps/web/src/lib/fixtures/{marketing,hr,procurement,assets}.ts`
- API anchors: `/api/v1/marketing/campaigns`, `/api/v1/hr/employees`, `/api/v1/procurement/purchase-orders`, `/api/v1/assets/fixed-assets`
- OpenAPI anchors: `/marketing/campaigns`, `/hr/employees`, `/procurement/purchase-orders`, `/assets/fixed-assets`
- ADR: [0009-wave3-backoffice.md](../adr/0009-wave3-backoffice.md)

## AI platform foundation

The BRD ONE AI platform surface adds a fixture-backed command center while the
domain package can land independently:

- UI: `/ai`, `/ai/rag`, `/ai/lead-scoring`, `/ai/allocation`, `/ai/churn`,
  `/ai/forecasts`, `/ai/anomalies`, `/ai/recommendations`
- Seed data: `apps/web/src/lib/fixtures/ai.ts` with Zod-validated lead scores,
  booking-to-VIN allocation suggestions, churn risks, bookings/deliveries
  forecasts, anomalies, RAG Q&A citations, next best actions, and usage/cost
  daily series
- Server seam: `apps/web/src/server/ai-platform.ts` attempts
  `@brd-one/domain-ai` with an in-memory vector store and provider router when
  the package and provider keys are available, then falls back to validated
  fixtures
- API anchors: `/api/v1/ai/rag`, `/api/v1/ai/lead-scores`,
  `/api/v1/ai/allocations`, `/api/v1/ai/churn`, `/api/v1/ai/forecasts`,
  `/api/v1/ai/anomalies`, `/api/v1/ai/recommendations`
- OpenAPI anchors: `/ai/rag`, `/ai/lead-scores`, `/ai/allocations`,
  `/ai/churn`, `/ai/forecasts`, `/ai/anomalies`, `/ai/recommendations`

## Schema scale (1,251 tables)

Additional bounded contexts landed for enterprise breadth:

| Domain | Path | Focus |
| --- | --- | --- |
| OEM | `packages/database/src/schema/oem` | Franchise, schemes, targets, audits, DMS sync |
| Loyalty / CLM | `packages/database/src/schema/loyalty` | Loyalty, referrals, journeys, churn/NBA |
| Fleet | `packages/database/src/schema/fleet` | Drivers, trips, yard, GPS, transfers |
| Accounts | `packages/database/src/schema/accounts` | COA, GST returns, TDS/TCS, consolidation |
| Compliance | `packages/database/src/schema/compliance` | DPDPA, DSAR, risk, litigation |
| AI | `packages/database/src/schema/ai` | Embeddings, RAG, predictions, forecasts |
| Reporting | `packages/database/src/schema/reporting` | Catalog, KPI semantic layer, cubes |
| Omnichannel | `packages/database/src/schema/omnichannel` | Telephony, WhatsApp, routing, SLA |

See [ADR 0011](../adr/0011-schema-scale-1200.md).

## Future wave modules

| Wave | Candidate modules |
| --- | --- |
| Wave 2 | Workshop service foundation delivered; repair orders/job cards, warranty, parts counter, service appointments, and service billing domain hardening in progress. |
| Wave 3 | Back-office portal foundation delivered; marketing, HR, procurement, and assets domain hardening in progress. |
| Wave 4 | OEM integrations, DMS adapters, telephony/WhatsApp providers, payment gateways, marketplace lead ingestion. |
| Wave 5 | Advanced analytics, forecasting, incentive simulation, AI lead scoring, anomaly detection, executive BI. |
| Wave 6 | Customer portal/mobile app, loyalty, referral programs, owner community, campaign automation. |
| Wave 7 | Multi-country localization, group consolidation, franchise benchmarking, external partner APIs. |

## Integration seams

- API routes resolve dependencies through `apps/web/src/server/composition-root.ts`.
- Domain services depend on ports and can run against in-memory adapters for demo
  runtime or Drizzle adapters for production persistence.
- Tenant isolation is enforced through PostgreSQL RLS scripts in
  `packages/database/sql/rls`.
- OpenAPI remains the external contract entry point in
  `packages/api-contracts/openapi/v1/openapi.yaml`.
