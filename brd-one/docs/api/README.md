# BRD ONE API

The source of truth for the Wave 1 HTTP contract is:

- `packages/api-contracts/openapi/v1/openapi.yaml`

Generate contract artifacts with:

```sh
pnpm openapi:generate
```

## Runtime surface

The Next.js API routes live under `apps/web/src/app/api/v1`.

- `GET /api/v1/leads`
- `POST /api/v1/leads`
- `GET /api/v1/bookings`
- `POST /api/v1/bookings`
- `GET /api/v1/customers`
- `POST /api/v1/customers`
- `GET /api/v1/complaints`
- `POST /api/v1/complaints`

These routes keep the bearer-token guard and resolve application services from
`apps/web/src/server/composition-root.ts`. The current demo runtime uses
in-memory repositories behind the domain services so the API can run without a
live database while preserving production dependency boundaries.

Additional Wave 1 collections continue to be exposed by the generic
`/api/v1/[domain]` fallback until each module gets a fully specialized route.
