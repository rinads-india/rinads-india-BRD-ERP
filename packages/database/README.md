# @brd-one/database

Drizzle ORM package for BRD ONE Automotive Enterprise OS database schemas.

## Contents

- PostgreSQL client using `postgres` and `drizzle-orm`
- Drizzle Kit configuration
- Programmatic migration entrypoint
- Shared enterprise audit column helpers
- Wave 1 platform schemas for tenancy, identity, RBAC/ABAC, workflow, events, audit, notifications, documents, storage, feature flags, config, scheduler, search, activity, API gateway, and localization

## Environment

Set `DATABASE_URL` before running Drizzle commands or initializing the client:

```bash
DATABASE_URL=postgres://user:password@localhost:5432/brd_one
```

## Commands

From the repository root:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:studio
```

From this package:

```bash
pnpm generate
pnpm migrate
pnpm studio
pnpm typecheck
```

## Schema conventions

- TypeScript columns use camelCase and map to snake_case database column names.
- Every table spreads `auditColumns()` from `src/schema/_base.ts`.
- Base columns include tenant/branch scope, soft delete, timestamps, actor IDs, optimistic locking version, and JSON metadata.
- Tables include tenant, branch, status, soft-delete, foreign-key-style, and common lookup indexes.
- Business-appropriate unique constraints are tenant-scoped where required, such as tenant slugs, user email, role codes, config keys, and feature flag keys.

## Package exports

```ts
import { db } from "@brd-one/database";
import * as schema from "@brd-one/database/schema";
```
