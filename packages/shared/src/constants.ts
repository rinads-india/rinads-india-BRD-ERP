export const MODULE_CODES = {
  PLATFORM: "PLATFORM",
  AUTH: "AUTH",
  CRM: "CRM",
  SALES: "SALES",
  STOCK: "STOCK",
  FINANCE: "FINANCE",
  INSURANCE: "INSURANCE",
  RTO: "RTO",
  BILLING: "BILLING",
  DELIVERY: "DELIVERY",
  CUSTOMER_CARE: "CUSTOMER_CARE",
} as const;

export type ModuleCode = (typeof MODULE_CODES)[keyof typeof MODULE_CODES];

export const EVENT_NAMES = {
  LEAD_CREATED: "LeadCreated",
  LEAD_ASSIGNED: "LeadAssigned",
  ENQUIRY_CREATED: "EnquiryCreated",
  FOLLOWUP_SCHEDULED: "FollowupScheduled",
  TEST_DRIVE_COMPLETED: "TestDriveCompleted",
  QUOTATION_CREATED: "QuotationCreated",
  BOOKING_CREATED: "BookingCreated",
  BOOKING_CONFIRMED: "BookingConfirmed",
  LOAN_APPROVED: "LoanApproved",
  VEHICLE_ALLOCATED: "VehicleAllocated",
  INSURANCE_POLICY_ISSUED: "InsurancePolicyIssued",
  RTO_SUBMITTED: "RtoSubmitted",
  INVOICE_GENERATED: "InvoiceGenerated",
  VEHICLE_DELIVERED: "VehicleDelivered",
  COMPLAINT_RAISED: "ComplaintRaised",
  COMPLAINT_RESOLVED: "ComplaintResolved",
  PSF_COMPLETED: "PsfCompleted",
  NPS_SUBMITTED: "NpsSubmitted",
} as const;

export type EventName = (typeof EVENT_NAMES)[keyof typeof EVENT_NAMES];

export const WAVE_1_EVENT_NAMES = Object.values(EVENT_NAMES) as readonly EventName[];
