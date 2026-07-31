# Wave 1 Sales Spine

The sales spine is the end-to-end path from demand capture to vehicle delivery readiness.

## Lifecycle

```mermaid
sequenceDiagram
  participant CRM
  participant Sales
  participant Stock
  participant Finance
  participant Billing
  participant Care
  CRM->>CRM: Capture lead
  CRM->>Sales: Qualify enquiry
  Sales->>Sales: Quote, test drive, booking
  Sales->>Stock: Request allocation
  Sales->>Finance: Initiate loan/payment flows
  Sales->>Billing: Generate invoice/receipt
  Sales->>Care: Schedule post-sale follow-up
```

## Core records

- Lead: source, contact, interest, assignment, status history.
- Enquiry: purchase intent, model/variant choices, competitors, lost reasons.
- Booking: booked model/variant, payment, allocation status, approvals, documents.
- Stock: vehicle catalog, inventory, allocation, transit, accessories.
- Finance/Billing: loans, payment gateway transactions, receipts, invoices, journal entries.
- Care: complaints, PSF/NPS/CSI, call center, knowledge base, escalation.

## Event spine

Wave 1 events include `LeadCreated`, `LeadAssigned`, `EnquiryCreated`, `QuotationCreated`, `BookingCreated`, `BookingConfirmed`, `VehicleAllocated`, `InvoiceGenerated`, `VehicleDelivered`, and customer-care outcomes. Events are registered in `packages/events` and are intended to be persisted through an outbox before publication.

## Invariants

- Operational rows must carry tenant and branch context.
- A booking must be traceable back to an enquiry or explicit customer/order source.
- Amounts are represented as exact decimal strings in database numeric columns and money helpers use paise for in-memory precision.
- External delivery, OEM, ad, payment, and webhook side effects are asynchronous and idempotent.
