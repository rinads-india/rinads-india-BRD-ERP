# BRD ONE Architecture Overview

BRD ONE is an automotive enterprise operating system for dealer groups. Wave 1 is a modular monolith with clear bounded contexts, a shared PostgreSQL data platform, and an event-driven outbox for cross-domain automation.

## C4-style context

```mermaid
flowchart LR
  Users[Dealer users, customers, OEM teams] --> Web[BRD ONE Web]
  Web --> Api[BRD ONE Application/API]
  Api --> Postgres[(PostgreSQL)]
  Api --> Redis[(Redis)]
  Api --> Outbox[Event Outbox]
  Outbox --> Integrations[OEM, WhatsApp, telephony, ads, webhooks, n8n]
```

## Containers

- `apps/web`: Next.js portal for login, executive, sales, customer, and admin workflows.
- `packages/database`: Drizzle schema, migrations, seed data, RLS SQL, and database client.
- `packages/shared`: shared money, phone, ids, constants, and types.
- `packages/auth`: password policy, RBAC/ABAC helpers, sessions, MFA, JWT, and SSO helpers.
- `packages/events`: event registry, bus, handlers, and outbox primitives.
- `infra`: Docker, Kubernetes, CI/CD, and local workflow scaffolding.

## Bounded contexts

- Platform: tenants, identity, RBAC/ABAC, audit, notifications, documents, integrations, security.
- CRM: lead sources, leads, enquiries, customers, communications, attribution.
- Sales: quotations, test drives, exchange, bookings, targets, accessories sales.
- Stock: catalog, inventory, allocation, transit, accessories inventory.
- Finance and Billing: loans, payments, invoices, ledgers, journals, budgets, assets.
- Delivery, Insurance, RTO, Customer Care: operational completion and post-sale experience.

## Technology stack

- TypeScript, pnpm, Turborepo
- Next.js, React
- PostgreSQL with Drizzle ORM
- Redis for cache/queue-ready infrastructure
- Vitest and Playwright
- Docker Compose and Kubernetes manifests
- GitHub Actions CI/CD
