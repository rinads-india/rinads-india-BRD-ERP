# ADR 0004: RBAC plus ABAC

## Status

Accepted

## Context

Dealership users need recognizable roles such as Dealer Principal, Sales Manager, Sales Consultant, Finance Manager, and Customer Care Agent. Some decisions also depend on branch, team, ownership, risk, amount, and OEM channel.

## Decision

Use RBAC for primary assignment and permission discovery, backed by ABAC-style conditions for scope and contextual restrictions. Roles, permissions, role grants, user grants, and policy conditions live in the platform schema. Services evaluate tenant, branch, ownership, and risk attributes before protected actions.

## Consequences

- Administrators manage access in familiar role terms.
- High-risk actions can require contextual checks without role explosion.
- Audit trails must capture evaluated subject, action, resource, scope, and decision.
- Policy changes must be tested against sample BRD Group roles.
