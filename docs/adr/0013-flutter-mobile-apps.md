# ADR 0013: Flutter Mobile Applications

## Status

Accepted

## Context

BRD ONE needs role-focused mobile clients that reuse the same API contracts and
design language as the web platform while allowing each dealership function to
ship independently. Sales, workshop, customer, and manager users have different
information density, authentication, and navigation needs.

## Decision

Create four Flutter 3 / Material 3 applications under `apps/mobile/apps`:

- `sales` for executives managing leads, bookings, and the 7-stage delivery pipeline.
- `workshop` for service advisors managing appointments, job cards, and bays.
- `customer` for a lightweight owner portal covering booking status, documents, service booking, NPS, and complaints.
- `manager` for branch and GM command KPIs, approvals, team scorecards, and AI insights.

Shared mobile code lives under `apps/mobile/packages`:

- `brd_one_core` owns fixture-backed API client seams, structured API errors, auth state, and mobile DTOs.
- `brd_one_ui` owns the teal/copper Material 3 theme and reusable cards, sections, error, KPI, and stage widgets.

Each app uses `go_router` for navigation and `provider` for state injection. The
initial implementation is fixture-backed so apps compile and can be tested before
production mobile API endpoints are enabled. API failure states remain explicit;
for example, Sales dashboard KPIs render a structured error with retry when the
shared API client reports an upstream failure.

## Consequences

- Mobile teams can run and analyze each role app independently.
- Common theme, data contracts, and auth state avoid divergent mobile behavior.
- The fixture client provides deterministic tests without masking future HTTP failures.
- Native Android/iOS shell files are generated per app, so release signing and store metadata can diverge by audience.
