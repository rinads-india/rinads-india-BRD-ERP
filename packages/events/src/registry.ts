import { EVENT_NAMES, type EventName } from '@brd-one/shared';

export type EventRegistryEntry = {
  readonly eventName: EventName;
  readonly aggregateType: string;
  readonly schemaVersion: number;
  readonly topic: string;
};

export const WAVE_1_EVENT_REGISTRY = {
  LeadCreated: {
    eventName: EVENT_NAMES.LEAD_CREATED,
    aggregateType: 'Lead',
    schemaVersion: 1,
    topic: 'crm.leads',
  },
  LeadAssigned: {
    eventName: EVENT_NAMES.LEAD_ASSIGNED,
    aggregateType: 'Lead',
    schemaVersion: 1,
    topic: 'crm.leads',
  },
  EnquiryCreated: {
    eventName: EVENT_NAMES.ENQUIRY_CREATED,
    aggregateType: 'Enquiry',
    schemaVersion: 1,
    topic: 'crm.enquiries',
  },
  FollowupScheduled: {
    eventName: EVENT_NAMES.FOLLOWUP_SCHEDULED,
    aggregateType: 'Followup',
    schemaVersion: 1,
    topic: 'crm.followups',
  },
  TestDriveCompleted: {
    eventName: EVENT_NAMES.TEST_DRIVE_COMPLETED,
    aggregateType: 'TestDrive',
    schemaVersion: 1,
    topic: 'sales.test_drives',
  },
  QuotationCreated: {
    eventName: EVENT_NAMES.QUOTATION_CREATED,
    aggregateType: 'Quotation',
    schemaVersion: 1,
    topic: 'sales.quotations',
  },
  BookingCreated: {
    eventName: EVENT_NAMES.BOOKING_CREATED,
    aggregateType: 'Booking',
    schemaVersion: 1,
    topic: 'sales.bookings',
  },
  BookingConfirmed: {
    eventName: EVENT_NAMES.BOOKING_CONFIRMED,
    aggregateType: 'Booking',
    schemaVersion: 1,
    topic: 'sales.bookings',
  },
  LoanApproved: {
    eventName: EVENT_NAMES.LOAN_APPROVED,
    aggregateType: 'Loan',
    schemaVersion: 1,
    topic: 'finance.loans',
  },
  VehicleAllocated: {
    eventName: EVENT_NAMES.VEHICLE_ALLOCATED,
    aggregateType: 'VehicleAllocation',
    schemaVersion: 1,
    topic: 'stock.allocations',
  },
  InsurancePolicyIssued: {
    eventName: EVENT_NAMES.INSURANCE_POLICY_ISSUED,
    aggregateType: 'InsurancePolicy',
    schemaVersion: 1,
    topic: 'insurance.policies',
  },
  RtoSubmitted: {
    eventName: EVENT_NAMES.RTO_SUBMITTED,
    aggregateType: 'RtoCase',
    schemaVersion: 1,
    topic: 'rto.submissions',
  },
  InvoiceGenerated: {
    eventName: EVENT_NAMES.INVOICE_GENERATED,
    aggregateType: 'Invoice',
    schemaVersion: 1,
    topic: 'billing.invoices',
  },
  VehicleDelivered: {
    eventName: EVENT_NAMES.VEHICLE_DELIVERED,
    aggregateType: 'Delivery',
    schemaVersion: 1,
    topic: 'delivery.vehicles',
  },
  ComplaintRaised: {
    eventName: EVENT_NAMES.COMPLAINT_RAISED,
    aggregateType: 'Complaint',
    schemaVersion: 1,
    topic: 'care.complaints',
  },
  ComplaintResolved: {
    eventName: EVENT_NAMES.COMPLAINT_RESOLVED,
    aggregateType: 'Complaint',
    schemaVersion: 1,
    topic: 'care.complaints',
  },
  PsfCompleted: {
    eventName: EVENT_NAMES.PSF_COMPLETED,
    aggregateType: 'PostSalesFollowup',
    schemaVersion: 1,
    topic: 'care.psf',
  },
  NpsSubmitted: {
    eventName: EVENT_NAMES.NPS_SUBMITTED,
    aggregateType: 'NpsSurvey',
    schemaVersion: 1,
    topic: 'care.nps',
  },
  ServiceAppointmentCreated: {
    eventName: EVENT_NAMES.SERVICE_APPOINTMENT_CREATED,
    aggregateType: 'ServiceAppointment',
    schemaVersion: 1,
    topic: 'workshop.appointments',
  },
  JobCardOpened: {
    eventName: EVENT_NAMES.JOB_CARD_OPENED,
    aggregateType: 'JobCard',
    schemaVersion: 1,
    topic: 'workshop.job_cards',
  },
  JobCardClosed: {
    eventName: EVENT_NAMES.JOB_CARD_CLOSED,
    aggregateType: 'JobCard',
    schemaVersion: 1,
    topic: 'workshop.job_cards',
  },
  WarrantyClaimSubmitted: {
    eventName: EVENT_NAMES.WARRANTY_CLAIM_SUBMITTED,
    aggregateType: 'WarrantyClaim',
    schemaVersion: 1,
    topic: 'workshop.warranty',
  },
  WorkshopInvoiceGenerated: {
    eventName: EVENT_NAMES.WORKSHOP_INVOICE_GENERATED,
    aggregateType: 'WorkshopInvoice',
    schemaVersion: 1,
    topic: 'workshop.billing',
  },
  ServiceCompleted: {
    eventName: EVENT_NAMES.SERVICE_COMPLETED,
    aggregateType: 'JobCard',
    schemaVersion: 1,
    topic: 'workshop.service_completion',
  },
  PurchaseRequisitionCreated: {
    eventName: EVENT_NAMES.PURCHASE_REQUISITION_CREATED,
    aggregateType: 'PurchaseRequisition',
    schemaVersion: 1,
    topic: 'procurement.requisitions',
  },
  PurchaseOrderApproved: {
    eventName: EVENT_NAMES.PURCHASE_ORDER_APPROVED,
    aggregateType: 'PurchaseOrder',
    schemaVersion: 1,
    topic: 'procurement.purchase_orders',
  },
  GrnPosted: {
    eventName: EVENT_NAMES.GRN_POSTED,
    aggregateType: 'GoodsReceiptNote',
    schemaVersion: 1,
    topic: 'procurement.grn',
  },
  VendorBillMatched: {
    eventName: EVENT_NAMES.VENDOR_BILL_MATCHED,
    aggregateType: 'VendorBill',
    schemaVersion: 1,
    topic: 'procurement.vendor_bills',
  },
  VendorPaymentExecuted: {
    eventName: EVENT_NAMES.VENDOR_PAYMENT_EXECUTED,
    aggregateType: 'VendorPayment',
    schemaVersion: 1,
    topic: 'procurement.vendor_payments',
  },
  AssetRegistered: {
    eventName: EVENT_NAMES.ASSET_REGISTERED,
    aggregateType: 'FixedAsset',
    schemaVersion: 1,
    topic: 'assets.register',
  },
  DemoVehicleAssigned: {
    eventName: EVENT_NAMES.DEMO_VEHICLE_ASSIGNED,
    aggregateType: 'DemoVehicleAssignment',
    schemaVersion: 1,
    topic: 'assets.demo_fleet',
  },
  AssetTransferred: {
    eventName: EVENT_NAMES.ASSET_TRANSFERRED,
    aggregateType: 'AssetTransfer',
    schemaVersion: 1,
    topic: 'assets.movements',
  },
  AssetDisposed: {
    eventName: EVENT_NAMES.ASSET_DISPOSED,
    aggregateType: 'AssetDisposal',
    schemaVersion: 1,
    topic: 'assets.disposals',
  },
  CampaignLaunched: {
    eventName: EVENT_NAMES.CAMPAIGN_LAUNCHED,
    aggregateType: 'Campaign',
    schemaVersion: 1,
    topic: 'marketing.campaigns',
  },
  LeadAttributed: {
    eventName: EVENT_NAMES.LEAD_ATTRIBUTED,
    aggregateType: 'LeadAttribution',
    schemaVersion: 1,
    topic: 'marketing.attribution',
  },
  MarketingEventCompleted: {
    eventName: EVENT_NAMES.MARKETING_EVENT_COMPLETED,
    aggregateType: 'MarketingEvent',
    schemaVersion: 1,
    topic: 'marketing.events',
  },
  EmployeeOnboarded: {
    eventName: EVENT_NAMES.EMPLOYEE_ONBOARDED,
    aggregateType: 'Employee',
    schemaVersion: 1,
    topic: 'hr.employees',
  },
  LeaveRequested: {
    eventName: EVENT_NAMES.LEAVE_REQUESTED,
    aggregateType: 'LeaveRequest',
    schemaVersion: 1,
    topic: 'hr.leave',
  },
  LeaveApproved: {
    eventName: EVENT_NAMES.LEAVE_APPROVED,
    aggregateType: 'LeaveRequest',
    schemaVersion: 1,
    topic: 'hr.leave',
  },
  PayrollRunCompleted: {
    eventName: EVENT_NAMES.PAYROLL_RUN_COMPLETED,
    aggregateType: 'PayrollRun',
    schemaVersion: 1,
    topic: 'hr.payroll',
  },
  CandidateHired: {
    eventName: EVENT_NAMES.CANDIDATE_HIRED,
    aggregateType: 'Candidate',
    schemaVersion: 1,
    topic: 'hr.recruitment',
  },
  AiRagAnswered: {
    eventName: EVENT_NAMES.AI_RAG_ANSWERED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.rag',
  },
  LeadScoreInferred: {
    eventName: EVENT_NAMES.LEAD_SCORE_INFERRED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.lead_scoring',
  },
  ChurnScoreInferred: {
    eventName: EVENT_NAMES.CHURN_SCORE_INFERRED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.churn_scoring',
  },
  AllocationSuggested: {
    eventName: EVENT_NAMES.ALLOCATION_SUGGESTED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.allocations',
  },
  AnomalyDetected: {
    eventName: EVENT_NAMES.ANOMALY_DETECTED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.anomalies',
  },
  ForecastGenerated: {
    eventName: EVENT_NAMES.FORECAST_GENERATED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.forecasts',
  },
  RecommendationGenerated: {
    eventName: EVENT_NAMES.RECOMMENDATION_GENERATED,
    aggregateType: 'AiInference',
    schemaVersion: 1,
    topic: 'ai.recommendations',
  },
} as const satisfies Record<EventName, EventRegistryEntry>;

export const getEventRegistryEntry = (eventName: EventName): EventRegistryEntry =>
  WAVE_1_EVENT_REGISTRY[eventName];
