# ADR 0006: Wave 1 Sales Spine

## Status

Accepted

## Context

The first product wave must prove the core dealership journey: lead capture, enquiry, quotation/test drive, booking, finance/insurance/RTO readiness, allocation, invoice, delivery, and customer care follow-up.

## Decision

Wave 1 prioritizes the sales spine and the supporting platform foundation. CRM lead records feed enquiries. Enquiries generate sales actions and bookings. Booking state links stock, finance, insurance, billing, delivery, and customer care through explicit references and domain events.

## Consequences

- Product demos can show a full vehicle sale journey for BRD Group.
- Supporting schemas are broad enough for production workflows while service depth can grow incrementally.
- Shared event and audit contracts reduce later integration rework.
- Tests should emphasize lifecycle transitions and tenant-safe data access.
