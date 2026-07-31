import { EVENT_NAMES, type EventName } from "@brd-one/shared";

export type EventRegistryEntry = {
  readonly eventName: EventName;
  readonly aggregateType: string;
  readonly schemaVersion: number;
  readonly topic: string;
};

export const WAVE_1_EVENT_REGISTRY = {
  LeadCreated: { eventName: EVENT_NAMES.LEAD_CREATED, aggregateType: "Lead", schemaVersion: 1, topic: "crm.leads" },
  LeadAssigned: { eventName: EVENT_NAMES.LEAD_ASSIGNED, aggregateType: "Lead", schemaVersion: 1, topic: "crm.leads" },
  EnquiryCreated: { eventName: EVENT_NAMES.ENQUIRY_CREATED, aggregateType: "Enquiry", schemaVersion: 1, topic: "crm.enquiries" },
  FollowupScheduled: { eventName: EVENT_NAMES.FOLLOWUP_SCHEDULED, aggregateType: "Followup", schemaVersion: 1, topic: "crm.followups" },
  TestDriveCompleted: { eventName: EVENT_NAMES.TEST_DRIVE_COMPLETED, aggregateType: "TestDrive", schemaVersion: 1, topic: "sales.test_drives" },
  QuotationCreated: { eventName: EVENT_NAMES.QUOTATION_CREATED, aggregateType: "Quotation", schemaVersion: 1, topic: "sales.quotations" },
  BookingCreated: { eventName: EVENT_NAMES.BOOKING_CREATED, aggregateType: "Booking", schemaVersion: 1, topic: "sales.bookings" },
  BookingConfirmed: { eventName: EVENT_NAMES.BOOKING_CONFIRMED, aggregateType: "Booking", schemaVersion: 1, topic: "sales.bookings" },
  LoanApproved: { eventName: EVENT_NAMES.LOAN_APPROVED, aggregateType: "Loan", schemaVersion: 1, topic: "finance.loans" },
  VehicleAllocated: { eventName: EVENT_NAMES.VEHICLE_ALLOCATED, aggregateType: "VehicleAllocation", schemaVersion: 1, topic: "stock.allocations" },
  InsurancePolicyIssued: {
    eventName: EVENT_NAMES.INSURANCE_POLICY_ISSUED,
    aggregateType: "InsurancePolicy",
    schemaVersion: 1,
    topic: "insurance.policies",
  },
  RtoSubmitted: { eventName: EVENT_NAMES.RTO_SUBMITTED, aggregateType: "RtoCase", schemaVersion: 1, topic: "rto.submissions" },
  InvoiceGenerated: { eventName: EVENT_NAMES.INVOICE_GENERATED, aggregateType: "Invoice", schemaVersion: 1, topic: "billing.invoices" },
  VehicleDelivered: { eventName: EVENT_NAMES.VEHICLE_DELIVERED, aggregateType: "Delivery", schemaVersion: 1, topic: "delivery.vehicles" },
  ComplaintRaised: { eventName: EVENT_NAMES.COMPLAINT_RAISED, aggregateType: "Complaint", schemaVersion: 1, topic: "care.complaints" },
  ComplaintResolved: { eventName: EVENT_NAMES.COMPLAINT_RESOLVED, aggregateType: "Complaint", schemaVersion: 1, topic: "care.complaints" },
  PsfCompleted: { eventName: EVENT_NAMES.PSF_COMPLETED, aggregateType: "PostSalesFollowup", schemaVersion: 1, topic: "care.psf" },
  NpsSubmitted: { eventName: EVENT_NAMES.NPS_SUBMITTED, aggregateType: "NpsSurvey", schemaVersion: 1, topic: "care.nps" },
  ServiceAppointmentCreated: {
    eventName: EVENT_NAMES.SERVICE_APPOINTMENT_CREATED,
    aggregateType: "ServiceAppointment",
    schemaVersion: 1,
    topic: "workshop.appointments",
  },
  JobCardOpened: { eventName: EVENT_NAMES.JOB_CARD_OPENED, aggregateType: "JobCard", schemaVersion: 1, topic: "workshop.job_cards" },
  JobCardClosed: { eventName: EVENT_NAMES.JOB_CARD_CLOSED, aggregateType: "JobCard", schemaVersion: 1, topic: "workshop.job_cards" },
  WarrantyClaimSubmitted: {
    eventName: EVENT_NAMES.WARRANTY_CLAIM_SUBMITTED,
    aggregateType: "WarrantyClaim",
    schemaVersion: 1,
    topic: "workshop.warranty",
  },
  WorkshopInvoiceGenerated: {
    eventName: EVENT_NAMES.WORKSHOP_INVOICE_GENERATED,
    aggregateType: "WorkshopInvoice",
    schemaVersion: 1,
    topic: "workshop.billing",
  },
  ServiceCompleted: { eventName: EVENT_NAMES.SERVICE_COMPLETED, aggregateType: "JobCard", schemaVersion: 1, topic: "workshop.service_completion" },
} as const satisfies Record<EventName, EventRegistryEntry>;

export const getEventRegistryEntry = (eventName: EventName): EventRegistryEntry => WAVE_1_EVENT_REGISTRY[eventName];
