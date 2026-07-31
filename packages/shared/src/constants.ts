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
  SERVICE_APPOINTMENT_CREATED: "ServiceAppointmentCreated",
  JOB_CARD_OPENED: "JobCardOpened",
  JOB_CARD_CLOSED: "JobCardClosed",
  WARRANTY_CLAIM_SUBMITTED: "WarrantyClaimSubmitted",
  WORKSHOP_INVOICE_GENERATED: "WorkshopInvoiceGenerated",
  SERVICE_COMPLETED: "ServiceCompleted",
} as const;

export type EventName = (typeof EVENT_NAMES)[keyof typeof EVENT_NAMES];

export const WAVE_1_EVENT_NAMES = Object.values(EVENT_NAMES) as readonly EventName[];

export const BOOKING_PIPELINE_STAGES = [
  {
    code: 'booking_verification',
    label: 'Booking verification',
    department: 'Sales & Call Center',
    slaHours: 2,
    routeSegment: 'booking-verification',
  },
  {
    code: 'clearance_allocation',
    label: 'Clearance & allocation',
    department: 'Branch Coordinator / True Value / Finance / ISL',
    slaHours: 4,
    routeSegment: 'clearance-allocation',
  },
  {
    code: 'invoicing_accounts',
    label: 'Invoicing & accounts',
    department: 'Billing & Accounts',
    slaHours: 2,
    routeSegment: 'invoicing-accounts',
  },
  {
    code: 'insurance_rto',
    label: 'Insurance & RTO',
    department: 'Insurance & Registration',
    slaHours: 24,
    routeSegment: 'insurance-rto',
  },
  {
    code: 'fitment_pdi',
    label: 'Fitment & PDI',
    department: 'Accessories & PDI',
    slaHours: 4,
    routeSegment: 'fitment-pdi',
  },
  {
    code: 'delivery',
    label: 'Delivery',
    department: 'Delivery Team',
    slaHours: 2,
    routeSegment: 'delivery',
  },
  {
    code: 'closed_won',
    label: 'Closed won',
    department: 'CRM & Management',
    slaHours: 48,
    routeSegment: 'closed-won',
  },
] as const;

export type BookingPipelineStageCode = (typeof BOOKING_PIPELINE_STAGES)[number]['code'];

export const OPTIMIZED_PROCESS_ACTIVITIES = [
  {
    code: 'booking_initiate',
    label: 'Booking initiate',
    stageCode: 'booking_verification',
    department: 'Sales & Call Center',
    slaHours: 1,
    routeSegment: 'booking-verification',
  },
  {
    code: 'cibil_kyc_verification',
    label: 'CIBIL / KYC parallel verification',
    stageCode: 'booking_verification',
    department: 'Sales & Call Center',
    slaHours: 2,
    routeSegment: 'booking-verification',
  },
  {
    code: 'parallel_clearances',
    label: 'Billing prep, stock, exchange, finance DO & corporate clearances',
    stageCode: 'clearance_allocation',
    department: 'Branch Coordinator / True Value / Finance / ISL',
    slaHours: 4,
    routeSegment: 'clearance-allocation',
    subActivities: [
      { code: 'billing_prep', label: 'Billing prep', department: 'Branch Coordinator' },
      { code: 'stock_allocate', label: 'Stock allocate', department: 'Stock Yard' },
      { code: 'exchange', label: 'Exchange', department: 'True Value' },
      { code: 'finance_do', label: 'Finance DO', department: 'Finance' },
      { code: 'corporate', label: 'Corporate', department: 'ISL' },
    ],
  },
  {
    code: 'invoicing',
    label: 'Invoicing',
    stageCode: 'invoicing_accounts',
    department: 'Billing',
    slaHours: 1,
    routeSegment: 'invoicing-accounts',
  },
  {
    code: 'accounts_ledger',
    label: 'Accounts ledger',
    stageCode: 'invoicing_accounts',
    department: 'Accounts',
    slaHours: 2,
    routeSegment: 'invoicing-accounts',
  },
  {
    code: 'insurance_policy',
    label: 'Insurance',
    stageCode: 'insurance_rto',
    department: 'Insurance',
    slaHours: 8,
    routeSegment: 'insurance-rto',
  },
  {
    code: 'registration_road_tax',
    label: 'Registration / Road Tax',
    stageCode: 'insurance_rto',
    department: 'Registration',
    slaHours: 24,
    routeSegment: 'insurance-rto',
  },
  {
    code: 'hsrp',
    label: 'HSRP',
    stageCode: 'insurance_rto',
    department: 'Registration',
    slaHours: 24,
    routeSegment: 'insurance-rto',
  },
  {
    code: 'accessories_fitment',
    label: 'Fitment',
    stageCode: 'fitment_pdi',
    department: 'Accessories',
    slaHours: 3,
    routeSegment: 'fitment-pdi',
  },
  {
    code: 'pre_delivery_inspection',
    label: 'PDI',
    stageCode: 'fitment_pdi',
    department: 'PDI',
    slaHours: 4,
    routeSegment: 'fitment-pdi',
  },
  {
    code: 'delivery_handover',
    label: 'Delivery handover',
    stageCode: 'delivery',
    department: 'Delivery Team',
    slaHours: 2,
    routeSegment: 'delivery',
  },
  {
    code: 'closed_won_feedback_nps',
    label: 'Closed won feedback / NPS',
    stageCode: 'closed_won',
    department: 'CRM & Management',
    slaHours: 48,
    routeSegment: 'closed-won',
  },
] as const;

export type OptimizedProcessActivityCode = (typeof OPTIMIZED_PROCESS_ACTIVITIES)[number]['code'];
