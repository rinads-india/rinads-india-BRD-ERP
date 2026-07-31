# ADR 0005: Drizzle and PostgreSQL

## Status

Accepted

## Context

BRD ONE requires a large relational model, type-safe application access, migrations, RLS, and operational visibility. The team needs schema definitions that are easy to review and evolve.

## Decision

Use PostgreSQL as the system of record and Drizzle ORM for schema definitions, typed queries, and migration generation. SQL remains first-class for platform concerns such as RLS and operational policies.

## Consequences

- Schema is versioned in TypeScript and reviewable by domain.
- PostgreSQL capabilities such as JSONB, indexes, RLS, and transactions remain available.
- Migration generation must be validated by database package typechecks and CI.
- Handwritten SQL is acceptable for database features that are clearer outside ORM abstractions.
