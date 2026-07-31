# BRD ONE Web

Next.js 15 App Router application for the BRD ONE Automotive Enterprise Operating System.

## Stack

- Next.js 15, React, TypeScript
- Tailwind CSS with BRD ONE CSS variables
- `next/font` with DM Sans for UI and Fraunces for display
- Framer Motion for page transitions, sidebar reveal, and KPI count-up
- TanStack Query, Zustand, React Hook Form, Zod
- Recharts, lucide-react
- shadcn/ui-style local primitives

## Design direction

BRD ONE uses a light-first enterprise palette:

- Deep forest teal: `#0B3D3A`
- Warm parchment surfaces: `#F4EBDD`
- Copper accent: `#B87333`

The login/landing experience makes `BRD ONE` the hero-level brand element and the portal UI is tuned for dense automotive command-center workflows.

## App structure

- `/` - marketing/login landing
- `/login` - tenant login form with Zod validation
- `/mfa` - MFA verification flow
- `/admin` - tenant, users, roles, branches, feature flags, workflows, audit
- `/sales` - sales command workspace
- `/sales/leads` - lead status pipeline and table shell
- `/sales/customers/CUS-10248` - customer 360
- `/sales/bookings/BK-2407-0441` - booking lifecycle detail
- `/executive` - Chairman/CEO/GM dashboard with Recharts KPIs
- `/customer` - customer portal for booking status, documents, NPS, complaints
- `/api/v1` - OpenAPI-ish API discovery
- `/api/v1/:domain` - Wave 1 domain REST handlers
- `/api/v1/auth/*` - login, MFA, refresh, logout handlers

## Run locally

From the workspace root:

```bash
pnpm install
pnpm --filter @brd-one/web dev
```

Other scripts:

```bash
pnpm --filter @brd-one/web build
pnpm --filter @brd-one/web lint
pnpm --filter @brd-one/web typecheck
pnpm --filter @brd-one/web start
```

Protected API domain routes expect a bearer token:

```bash
curl -H "authorization: Bearer demo" http://localhost:3000/api/v1/leads
```

Write handlers support `idempotency-key`:

```bash
curl -X POST http://localhost:3000/api/v1/bookings \
  -H "authorization: Bearer demo" \
  -H "idempotency-key: booking-demo-001" \
  -H "content-type: application/json" \
  -d '{"data":{"bookingId":"BK-2407-0441"}}'
```
