# BRD ONE

BRD ONE is an automotive enterprise operating system for dealer groups. It unifies CRM, sales, stock, finance, billing, delivery, insurance, RTO, customer care, integrations, and governance into one tenant-safe platform.

## Wave 1 foundation

Wave 1 establishes the BRD Group sales spine:

- Tenant hierarchy for BRD Group -> BRD Automobiles Pvt Ltd -> Maruti Suzuki/NEXA -> Kerala -> Thrissur.
- Lead capture, enquiry, booking, stock catalog, finance, billing, delivery, and customer-care schema foundations.
- RBAC/ABAC, audit columns, tenant isolation, event registry, and outbox-ready integration patterns.
- Docker, Kubernetes, CI/CD scaffolding, seed data, unit/integration/e2e tests, and architecture ADRs.

## Repository structure

```text
apps/
  web/                 Next.js portal
  mobile/              Flutter shell
packages/
  auth/                Password policy, RBAC/ABAC, sessions, MFA, JWT, SSO
  database/            Drizzle schema, client, migrations, RLS SQL, seed data
  events/              Event registry, outbox, bus, handlers
  shared/              Money, phone, ids, constants, shared types
docs/
  adr/                 Architecture decision records
  architecture/        System, tenancy, and sales spine docs
infra/
  docker/              Web Dockerfile and local Compose stack
  k8s/                 Kubernetes manifests
tests/
  unit/                Vitest unit tests
  integration/         Service-level integration tests
  e2e/                 Playwright smoke tests
```

## Local development

```bash
pnpm install
pnpm dev
```

Database commands:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm --filter @brd-one/database typecheck
```

Tests:

```bash
pnpm test
pnpm test:e2e
```

## Local infrastructure

```bash
docker compose -f infra/docker/docker-compose.yml up --build
```

This starts:

- BRD ONE web on port 3000
- PostgreSQL on port 5432
- Redis on port 6379
- n8n on port 5678

## Architecture

- [Overview](docs/architecture/overview.md)
- [Tenancy](docs/architecture/tenancy.md)
- [Sales spine](docs/architecture/sales-spine.md)
- [ADRs](docs/adr)

## Security model

All tenant-owned tables include `tenant_id` through the shared `auditColumns()` helper. PostgreSQL RLS policies in `packages/database/sql/rls/001_tenant_isolation.sql` enforce `tenant_id = current_setting('app.tenant_id')::uuid`. Roles and permissions are seeded for BRD Group and are designed for RBAC plus ABAC conditions.
