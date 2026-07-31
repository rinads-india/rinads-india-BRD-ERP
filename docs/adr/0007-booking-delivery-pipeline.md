# ADR 0007: Booking Delivery Pipeline (GHL 7 / Optimized 12)

## Status

Accepted

## Context

BRD Group's physical booking-to-delivery process had 38 sequential steps with file handoffs. The operating redesign collapses this to 12 optimized activities executed with parallel clearances, presented operationally as a 7-stage GoHighLevel-style CRM pipeline with SLAs.

## Decision

1. Model the canonical pipeline as seven GHL stages in `bookingDeliveryPipelineWorkflow`:
   - Booking & Verification (2h)
   - Clearance & Allocation (4h) — parallel stock, exchange, finance DO, corporate, documents
   - Invoicing & Accounts (2h)
   - Insurance & RTO (24h) — insurance, road tax, HSRP
   - Fitment & PDI (4h)
   - Delivery (2h)
   - Closed Won (48h)
2. Nest the twelve optimized activities as stage metadata (`BOOKING_PIPELINE_META` / shared constants), not as twelve separate exclusive workflow steps, so parallel work is first-class.
3. Expose stage workspaces under `/sales/bookings/[id]/{segment}` with a shared stepper shell.

## Consequences

- Sales, stock, finance, insurance, RTO, accessories, and delivery share one booking aggregate timeline.
- SLA clocks and escalation can attach per GHL stage.
- UI fidelity can deepen per stage without changing the workflow contract.
