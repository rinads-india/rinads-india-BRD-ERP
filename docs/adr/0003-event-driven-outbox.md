# ADR 0003: Event-Driven Outbox

## Status

Accepted

## Context

Sales, finance, delivery, and customer care workflows need reliable cross-module notifications without introducing distributed transactions in Wave 1.

## Decision

Domain services record business changes and append integration events to an outbox in the same transaction. The Wave 1 event registry defines stable event names, aggregate types, schema versions, and topics. Async workers publish outbox records to downstream integrations and automation.

## Consequences

- Workflows remain reliable even when external systems are unavailable.
- Consumers receive stable event contracts.
- Idempotency keys and delivery status are required for publishers and webhook integrations.
- Event evolution happens by schema version, not by mutating historical payload meaning.
