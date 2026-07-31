# ADR 0010: Production Persistence and Auth

## Status

Accepted

## Context

BRD ONE needs a production path that uses PostgreSQL/Drizzle for tenant identity, sessions, MFA, and durable integration state while still allowing offline development and focused tests without a database.

## Decision

- Use a dual-adapter composition strategy:
  - `DATABASE_URL` configured: select the Drizzle-backed production mode for persistence-sensitive infrastructure.
  - `DATABASE_URL` absent: select in-memory adapters for tests and offline development only.
- Authenticate web users against the database directory in production. Offline bootstrap users are deterministic development records and are replaced by the DB directory whenever `DATABASE_URL` is configured.
- Issue signed JWT access and refresh tokens with `@brd-one/auth`/jose. Tokens carry `tenant_id`, `user_id`, `roles`, `branch_ids`, and `session_id` claims.
- Require `JWT_SECRET` for production token issue/verify. Development may use a loud fallback warning to keep offline flows usable.
- Verify MFA with TOTP secrets from the persisted MFA factor or the offline bootstrap directory.
- Set PostgreSQL RLS tenant context with the session variable `app.tenant_id` before tenant-scoped database work.

## Consequences

- No production auth path returns fixed demo JWT strings.
- API guards validate bearer JWTs unless `AUTH_DEV_BYPASS=true` is explicitly set for local development.
- In-memory adapters remain useful for fast tests and offline UI work, but they are not a production persistence strategy.
- Drizzle repository coverage must continue to expand domain by domain; missing production mappings should fail visibly rather than silently becoming durable behavior.
