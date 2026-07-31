# ADR 0001: Modular Monolith

## Status

Accepted

## Context

BRD ONE must cover CRM, sales, stock, finance, billing, delivery, insurance, RTO, customer care, and platform capabilities for a dealer group. Wave 1 needs high delivery speed, consistent transactions, and simple deployment while preserving bounded-context ownership.

## Decision

Build BRD ONE as a modular monolith in a pnpm/Turborepo workspace. Domains own their packages, database schemas, services, events, and tests. Runtime deployment starts as a single web/API workload with shared PostgreSQL and Redis infrastructure.

## Consequences

- Cross-domain workflows can use local transactions and typed package contracts.
- Operational complexity remains low for Wave 1 dealerships.
- Module boundaries must be enforced by package exports, tests, ADRs, and code review.
- High-scale domains can later be extracted behind event and API contracts without rewriting the product model.
