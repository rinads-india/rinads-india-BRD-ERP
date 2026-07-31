export type PipelineStageCode =
  | 'booking_verification'
  | 'clearance_allocation'
  | 'invoicing_accounts'
  | 'insurance_rto'
  | 'fitment_pdi'
  | 'delivery'
  | 'closed_won';
export type PipelineStatus = 'complete' | 'in_progress' | 'pending' | 'approved';
export type BookingPipelineStageStatus = 'complete' | 'current' | 'pending';
export type BookingPipelineClearanceStatus = 'completed' | 'in_progress' | 'pending';

const BOOKING_PIPELINE_STAGES = [
  {
    code: 'booking_verification',
    label: 'Booking verification',
    department: 'Sales & Call Center',
    slaHours: 2,
    routeSegment: 'verification',
  },
  {
    code: 'clearance_allocation',
    label: 'Clearance & allocation',
    department: 'Branch Coordinator / True Value / Finance / ISL',
    slaHours: 4,
    routeSegment: 'clearance',
  },
  {
    code: 'invoicing_accounts',
    label: 'Invoicing & accounts',
    department: 'Billing & Accounts',
    slaHours: 2,
    routeSegment: 'invoicing',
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
] as const satisfies readonly {
  code: PipelineStageCode;
  label: string;
  department: string;
  slaHours: number;
  routeSegment: string;
}[];

export type PipelineStage = {
  code: PipelineStageCode;
  label: string;
  status: PipelineStatus;
  owner: string;
  eta: string;
  summary: string;
};

export type BookingListItem = {
  id: string;
  customer: string;
  phone: string;
  vehicle: string;
  branch: string;
  amount: number;
  bookingDate: string;
  expectedDelivery: string;
  executive: string;
  currentStage: PipelineStageCode;
  stageLabel: string;
  status: PipelineStatus;
  tatDays: number;
  sla: string;
  ageHours: number;
  slaRisk: string;
};

export const pipelineStages: PipelineStage[] = [
  {
    code: 'booking_verification',
    label: 'Booking verification',
    status: 'complete',
    owner: 'Sales & Call Center',
    eta: 'Completed 28 Jul 10:18 AM',
    summary:
      'Booking initiated with payment, CIBIL approved, and KYC checklist verified in parallel.',
  },
  {
    code: 'clearance_allocation',
    label: 'Clearance & allocation',
    status: 'in_progress',
    owner: 'Branch Coordinator',
    eta: 'Today 2:19 PM',
    summary:
      'Stock, exchange, corporate, finance DO, and document verification clearances are running in parallel.',
  },
  {
    code: 'invoicing_accounts',
    label: 'Invoicing & accounts',
    status: 'pending',
    owner: 'Billing & Accounts',
    eta: 'Today 4:19 PM',
    summary:
      'Draft invoice, GST totals, booking receipt adjustment, and ledger posting are queued.',
  },
  {
    code: 'insurance_rto',
    label: 'Insurance & RTO',
    status: 'pending',
    owner: 'Insurance & Registration',
    eta: 'Tomorrow 4:19 PM',
    summary: 'ICICI Lombard policy issuance, Kerala road tax, registration, and HSRP tracking.',
  },
  {
    code: 'fitment_pdi',
    label: 'Fitment & PDI',
    status: 'pending',
    owner: 'Accessories & PDI',
    eta: 'Tomorrow 8:19 PM',
    summary: 'NEXA accessory fitment and 45-point pre-delivery inspection sign-off.',
  },
  {
    code: 'delivery',
    label: 'Delivery',
    status: 'pending',
    owner: 'Delivery Team',
    eta: '07 Aug 10:30 AM',
    summary: 'Handover checklist, customer documents, delivery ceremony, and photo capture.',
  },
  {
    code: 'closed_won',
    label: 'Closed won',
    status: 'pending',
    owner: 'CRM & Management',
    eta: 'Post delivery',
    summary: 'Revenue recognition, feedback, NPS, margin reporting, and document vault closure.',
  },
];

export const bookingPipelineDetail = {
  bookingId: 'BK-2025-0128',
  tenant: 'BRD Group',
  dealership: 'Maruti Suzuki NEXA Thrissur',
  currentStage: 'clearance_allocation' as PipelineStageCode,
  customer: {
    id: 'CUS-2025-0842',
    name: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    email: 'ramesh.kumar@example.in',
    location: 'Ayyanthole, Thrissur',
    pan: 'CKVPK8128H',
    aadhaarStatus: 'Verified with DigiLocker',
    segment: 'Hybrid SUV family upgrade',
  },
  vehicle: {
    model: 'Maruti Grand Vitara',
    variant: 'Alpha+ Strong Hybrid AT',
    fullName: 'Maruti Grand Vitara Alpha+ Strong Hybrid AT',
    color: 'Pearl Midnight Black',
    branch: 'NEXA Thrissur',
    vin: 'MA3JMTB1S00512876',
    engineNo: 'K15C-TH-502184',
    fuel: 'Petrol Hybrid',
    transmission: 'e-CVT',
  },
  commercial: {
    bookingDate: '2025-07-28',
    bookingAmount: 25000,
    exShowroomEstimate: 1999000,
    invoiceEstimate: 2197350,
    onRoadEstimate: 2579650,
    expectedDelivery: '2025-08-07',
    priceProtection: 'NEXA July retail scheme locked',
  },
  ghlStages: [
    {
      code: BOOKING_PIPELINE_STAGES[0].code,
      label: BOOKING_PIPELINE_STAGES[0].label,
      department: BOOKING_PIPELINE_STAGES[0].department,
      slaHours: BOOKING_PIPELINE_STAGES[0].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[0].routeSegment,
      status: 'complete' as BookingPipelineStageStatus,
      owner: 'Anil Varghese',
      startedAt: '2025-07-28T09:10:00+05:30',
      completedAt: '2025-07-28T10:18:00+05:30',
      dueAt: '2025-07-28T11:10:00+05:30',
    },
    {
      code: BOOKING_PIPELINE_STAGES[1].code,
      label: BOOKING_PIPELINE_STAGES[1].label,
      department: BOOKING_PIPELINE_STAGES[1].department,
      slaHours: BOOKING_PIPELINE_STAGES[1].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[1].routeSegment,
      status: 'current' as BookingPipelineStageStatus,
      owner: 'Meera P',
      startedAt: '2025-07-28T10:19:00+05:30',
      dueAt: '2025-07-28T14:19:00+05:30',
      blockers: ['Finance DO expected from ICICI Bank by 1:30 PM'],
    },
    {
      code: BOOKING_PIPELINE_STAGES[2].code,
      label: BOOKING_PIPELINE_STAGES[2].label,
      department: BOOKING_PIPELINE_STAGES[2].department,
      slaHours: BOOKING_PIPELINE_STAGES[2].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[2].routeSegment,
      status: 'pending' as BookingPipelineStageStatus,
      owner: 'Billing desk',
      dueAt: '2025-07-28T16:19:00+05:30',
    },
    {
      code: BOOKING_PIPELINE_STAGES[3].code,
      label: BOOKING_PIPELINE_STAGES[3].label,
      department: BOOKING_PIPELINE_STAGES[3].department,
      slaHours: BOOKING_PIPELINE_STAGES[3].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[3].routeSegment,
      status: 'pending' as BookingPipelineStageStatus,
      owner: 'Insurance & RTO cell',
      dueAt: '2025-07-29T16:19:00+05:30',
    },
    {
      code: BOOKING_PIPELINE_STAGES[4].code,
      label: BOOKING_PIPELINE_STAGES[4].label,
      department: BOOKING_PIPELINE_STAGES[4].department,
      slaHours: BOOKING_PIPELINE_STAGES[4].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[4].routeSegment,
      status: 'pending' as BookingPipelineStageStatus,
      owner: 'Accessories & PDI bay',
      dueAt: '2025-07-29T20:19:00+05:30',
    },
    {
      code: BOOKING_PIPELINE_STAGES[5].code,
      label: BOOKING_PIPELINE_STAGES[5].label,
      department: BOOKING_PIPELINE_STAGES[5].department,
      slaHours: BOOKING_PIPELINE_STAGES[5].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[5].routeSegment,
      status: 'pending' as BookingPipelineStageStatus,
      owner: 'Delivery Team',
      dueAt: '2025-07-29T22:19:00+05:30',
    },
    {
      code: BOOKING_PIPELINE_STAGES[6].code,
      label: BOOKING_PIPELINE_STAGES[6].label,
      department: BOOKING_PIPELINE_STAGES[6].department,
      slaHours: BOOKING_PIPELINE_STAGES[6].slaHours,
      routeSegment: BOOKING_PIPELINE_STAGES[6].routeSegment,
      status: 'pending' as BookingPipelineStageStatus,
      owner: 'CRM & Management',
      dueAt: '2025-07-31T22:19:00+05:30',
    },
  ],
  parallelClearances: {
    stockAllocation: {
      status: 'completed' as BookingPipelineClearanceStatus,
      owner: 'Stock Yard - Shoranur Road',
      completedAt: '2025-07-28T11:05:00+05:30',
      notes: 'VIN reserved from NEXA Thrissur yard; allocation freeze applied.',
    },
    exchangeEvaluation: {
      status: 'completed' as BookingPipelineClearanceStatus,
      owner: 'True Value Thrissur',
      completedAt: '2025-07-28T11:42:00+05:30',
      notes: '2017 Swift ZXi valued at INR 4,10,000; customer accepted.',
    },
    financeClearance: {
      status: 'in_progress' as BookingPipelineClearanceStatus,
      owner: 'ICICI Bank auto loan desk',
      dueAt: '2025-07-28T13:30:00+05:30',
      notes: 'Loan sanctioned; dealer order copy awaited.',
    },
    corporateApproval: {
      status: 'completed' as BookingPipelineClearanceStatus,
      owner: 'ISL Corporate Desk',
      completedAt: '2025-07-28T12:02:00+05:30',
      notes: 'Employer corporate benefit approved for INR 12,000.',
    },
    documentsVerification: {
      status: 'pending' as BookingPipelineClearanceStatus,
      owner: 'Branch Coordinator',
      dueAt: '2025-07-28T14:00:00+05:30',
      notes: 'Waiting for signed Form 20 and address self-attestation.',
    },
  },
  verification: {
    cibil: {
      score: 782,
      status: 'approved',
      checkedAt: '2025-07-28T09:48:00+05:30',
      bureauReference: 'CIBIL-BRD-782-0128',
    },
    kycChecklist: [
      { label: 'PAN', status: 'verified', verifiedAt: '2025-07-28T09:32:00+05:30' },
      { label: 'Aadhaar eKYC', status: 'verified', verifiedAt: '2025-07-28T09:36:00+05:30' },
      { label: 'Address proof', status: 'verified', verifiedAt: '2025-07-28T09:41:00+05:30' },
      { label: 'Booking receipt', status: 'verified', verifiedAt: '2025-07-28T10:14:00+05:30' },
    ],
  },
  invoice: {
    invoiceNo: 'INV-NEXA-2025-0174',
    status: 'draft_ready',
    expectedIssueAt: '2025-07-28T16:00:00+05:30',
    lineItems: [
      {
        code: 'vehicle',
        label: 'Grand Vitara Alpha+ Strong Hybrid AT - Pearl Midnight Black',
        taxableValue: 1645000,
        gstRate: 28,
        gstAmount: 460600,
        total: 2105600,
      },
      {
        code: 'extended_warranty',
        label: 'Maruti Suzuki extended warranty - 5 year',
        taxableValue: 24576,
        gstRate: 18,
        gstAmount: 4424,
        total: 29000,
      },
      {
        code: 'accessories',
        label: 'NEXA delivery accessory pack',
        taxableValue: 53178,
        gstRate: 18,
        gstAmount: 9572,
        total: 62750,
      },
    ],
    taxableTotal: 1722754,
    gstTotal: 474596,
    grandTotal: 2197350,
    bookingAmountAdjusted: 25000,
    balancePayable: 2172350,
  },
  insurance: {
    provider: 'ICICI Lombard',
    product: 'Comprehensive private car package',
    idv: 1900000,
    premium: 64650,
    nominee: 'Lakshmi Ramesh',
    status: 'quote_ready',
    fastTag: {
      issuer: 'ICICI Bank',
      walletFloat: 500,
      status: 'tag_reserved',
    },
  },
  rto: {
    state: 'Kerala',
    office: 'KL-08 Thrissur RTO',
    registrationType: 'BH-series not opted; Kerala private registration',
    roadTax: 317650,
    registrationFee: 1500,
    hypothecation: 'ICICI Bank Ltd',
    hsrp: {
      vendor: 'Rosmerta Safety Systems',
      status: 'in_transit',
      eta: '2025-07-30T10:00:00+05:30',
    },
  },
  fitment: {
    bay: 'NEXA Thrissur Accessories Bay 2',
    accessories: [
      { name: 'NEXA premium floor mat', status: 'fitted' },
      { name: 'Door visor set', status: 'fitted' },
      { name: 'Mud flap kit', status: 'fitted' },
      { name: '7D boot mat', status: 'fitted' },
      { name: 'Dash camera wiring harness', status: 'fitted' },
    ],
    pdi: {
      checklistPassed: 45,
      checklistTotal: 45,
      result: 'passed',
      inspectedBy: 'Sreejith N',
      inspectedAt: '2025-07-29T17:35:00+05:30',
    },
  },
  delivery: {
    scheduledAt: '2025-08-07T10:30:00+05:30',
    ceremonyBay: 'NEXA Thrissur Delivery Bay 1',
    checklist: [
      { label: 'Vehicle cleaned and charged', status: 'pending' },
      { label: 'Number plates fixed', status: 'pending' },
      { label: 'Suzuki Connect app walkthrough completed', status: 'pending' },
      { label: 'Hybrid system demo completed', status: 'pending' },
      { label: 'Customer signature on delivery note', status: 'pending' },
    ],
    documents: [
      { name: 'Tax invoice', status: 'pending' },
      { name: 'Insurance policy', status: 'pending' },
      { name: 'Temporary registration receipt', status: 'pending' },
      { name: 'Warranty booklet', status: 'pending' },
      { name: 'Finance welcome letter', status: 'pending' },
    ],
    photos: [
      {
        label: 'Customer handover photo',
        url: '/fixtures/photos/bk-2025-0128-handover.jpg',
        status: 'placeholder',
      },
      {
        label: 'Odometer photo',
        url: '/fixtures/photos/bk-2025-0128-odometer.jpg',
        status: 'placeholder',
      },
      {
        label: 'VIN plate photo',
        url: '/fixtures/photos/bk-2025-0128-vin.jpg',
        status: 'placeholder',
      },
    ],
  },
  closedWon: {
    nps: 10,
    feedback: 'Smooth booking experience and transparent hybrid delivery timeline.',
    grossProfitMargin: 8.4,
    netContribution: 184500,
    documentsVault: [
      { name: 'Booking form', status: 'stored', vaultId: 'VAULT-BK-2025-0128-001' },
      { name: 'KYC packet', status: 'stored', vaultId: 'VAULT-BK-2025-0128-002' },
      { name: 'Invoice packet', status: 'pending', vaultId: 'VAULT-BK-2025-0128-003' },
      { name: 'Delivery photos', status: 'pending', vaultId: 'VAULT-BK-2025-0128-004' },
    ],
  },
  activityFeed: [
    {
      at: '2025-07-28T09:10:00+05:30',
      actor: 'Anil Varghese',
      event: 'Booking initiated after INR 25,000 payment confirmation.',
    },
    {
      at: '2025-07-28T09:48:00+05:30',
      actor: 'BRD ONE System',
      event: 'CIBIL score 782 approved and KYC checklist completed in parallel.',
    },
    {
      at: '2025-07-28T10:18:00+05:30',
      actor: 'Call Center QA',
      event: 'Stage advanced to clearance & allocation within 2-hour SLA.',
    },
    {
      at: '2025-07-28T11:05:00+05:30',
      actor: 'Stock Yard',
      event: 'Grand Vitara Alpha+ Strong Hybrid AT VIN allocated.',
    },
    {
      at: '2025-07-28T11:42:00+05:30',
      actor: 'True Value Thrissur',
      event: 'Exchange evaluation completed for customer Swift.',
    },
    {
      at: '2025-07-28T12:18:00+05:30',
      actor: 'Finance Desk',
      event: 'Finance DO moved to in progress; ICICI sanction validated.',
    },
  ],
};

export const pipelineBooking = {
  id: bookingPipelineDetail.bookingId,
  customer: {
    name: bookingPipelineDetail.customer.name,
    phone: bookingPipelineDetail.customer.phone,
    email: bookingPipelineDetail.customer.email,
    address: bookingPipelineDetail.customer.location,
    pan: bookingPipelineDetail.customer.pan,
    aadhaarStatus: bookingPipelineDetail.customer.aadhaarStatus,
  },
  vehicle: {
    model: 'Grand Vitara',
    variant: bookingPipelineDetail.vehicle.variant,
    color: bookingPipelineDetail.vehicle.color,
    preferred: bookingPipelineDetail.vehicle.fullName,
    vin: bookingPipelineDetail.vehicle.vin,
    engine: bookingPipelineDetail.vehicle.engineNo,
  },
  bookingDate: bookingPipelineDetail.commercial.bookingDate,
  expectedDelivery: bookingPipelineDetail.commercial.expectedDelivery,
  amount: bookingPipelineDetail.commercial.invoiceEstimate,
  bookingAmount: bookingPipelineDetail.commercial.bookingAmount,
  executive: 'Anil Varghese',
  branch: bookingPipelineDetail.vehicle.branch,
  currentStage: bookingPipelineDetail.currentStage,
  status: 'Clearance in progress',
  sla: '91%',
  tatDays: 4,
  stages: pipelineStages,
  kycChecklist: [
    { label: 'PAN verified', status: 'approved' as PipelineStatus },
    { label: 'Aadhaar eKYC verified', status: 'approved' as PipelineStatus },
    { label: 'Address proof verified', status: 'approved' as PipelineStatus },
    { label: 'Booking receipt matched', status: 'complete' as PipelineStatus },
  ],
  documentsUploaded: [
    'PAN card',
    'Aadhaar XML',
    'Booking receipt',
    'Address proof',
    'Form 20 draft',
  ],
  clearanceItems: [
    {
      title: 'Stock allocation',
      owner: bookingPipelineDetail.parallelClearances.stockAllocation.owner,
      status: 'approved' as PipelineStatus,
      progress: 100,
      note: bookingPipelineDetail.parallelClearances.stockAllocation.notes,
    },
    {
      title: 'Exchange evaluation',
      owner: bookingPipelineDetail.parallelClearances.exchangeEvaluation.owner,
      status: 'approved' as PipelineStatus,
      progress: 100,
      note: bookingPipelineDetail.parallelClearances.exchangeEvaluation.notes,
    },
    {
      title: 'Finance DO',
      owner: bookingPipelineDetail.parallelClearances.financeClearance.owner,
      status: 'in_progress' as PipelineStatus,
      progress: 72,
      note: bookingPipelineDetail.parallelClearances.financeClearance.notes,
    },
    {
      title: 'Corporate approval',
      owner: bookingPipelineDetail.parallelClearances.corporateApproval.owner,
      status: 'complete' as PipelineStatus,
      progress: 100,
      note: bookingPipelineDetail.parallelClearances.corporateApproval.notes,
    },
    {
      title: 'Documents verification',
      owner: bookingPipelineDetail.parallelClearances.documentsVerification.owner,
      status: 'pending' as PipelineStatus,
      progress: 60,
      note: bookingPipelineDetail.parallelClearances.documentsVerification.notes,
    },
  ],
  invoiceLines: bookingPipelineDetail.invoice.lineItems.map((line) => ({
    item: line.label,
    amount: line.total,
  })),
  ledger: {
    receipts: bookingPipelineDetail.commercial.bookingAmount,
    pending: bookingPipelineDetail.invoice.balancePayable,
    gst: bookingPipelineDetail.invoice.gstTotal,
    tcs: 21974,
    status: 'Draft ledger ready',
  },
  insuranceRto: {
    insurer: `${bookingPipelineDetail.insurance.provider} comprehensive`,
    policy: 'Quote ICICI-BRD-2025-0128',
    rto: bookingPipelineDetail.rto.office,
    roadTax: bookingPipelineDetail.rto.roadTax,
    hsrpProgress: 42,
  },
  accessories: bookingPipelineDetail.fitment.accessories.map((accessory) => ({
    item: accessory.name,
    technician: 'NEXA Accessories Bay',
    status: accessory.status,
  })),
  pdiChecklist: [
    'Exterior panels and Pearl Midnight Black paint verified',
    'Strong Hybrid system scan complete',
    'Suzuki Connect pairing checked',
    'Road test signed off',
    'Fuel and FastTag readiness confirmed',
  ],
  deliveryChecklist: [
    'Welcome call completed',
    'Vehicle wash and ribbon ready',
    'Invoice and insurance handover planned',
    'Warranty booklet explained',
    'FastTag activated',
    'Handover photographs captured',
    'Owner manual issued',
    'Post-delivery call scheduled',
  ],
  documentsVault: bookingPipelineDetail.closedWon.documentsVault.map((document) => document.name),
  activities: bookingPipelineDetail.activityFeed.map((activity) => ({
    time: new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date(activity.at)),
    title: activity.event,
    actor: activity.actor,
  })),
  lifecycleTimeline: [
    { time: '28 Jul', title: 'Booking payment captured', actor: 'Anil Varghese' },
    { time: '28 Jul', title: 'CIBIL and KYC completed', actor: 'BRD ONE System' },
    { time: '28 Jul', title: 'Parallel clearances opened', actor: 'Meera P' },
    { time: '29 Jul', title: 'Insurance and RTO planned', actor: 'RTO Cell' },
    { time: '30 Jul', title: 'Fitment and PDI slot reserved', actor: 'Workshop QA' },
    { time: '07 Aug', title: 'Delivery handover planned', actor: 'Delivery Bay' },
  ],
  closedWon: {
    nps: bookingPipelineDetail.closedWon.nps,
    revenue: bookingPipelineDetail.invoice.grandTotal,
    grossProfit: bookingPipelineDetail.closedWon.netContribution,
    firstServiceDue: '2025-09-07',
    insuranceRenewal: '2026-08-06',
  },
};

export const bookingsList = [
  {
    id: 'BK-2025-0122',
    customer: 'Anjali Suresh',
    phone: '+91 81294 56681',
    vehicle: 'Baleno Alpha AMT',
    branch: 'NEXA Thrissur',
    amount: 1139000,
    bookingDate: '2025-07-31',
    expectedDelivery: '2025-08-12',
    executive: 'Akhil K',
    currentStage: 'booking_verification',
    stageLabel: 'Booking verification',
    status: 'in_progress',
    tatDays: 1,
    sla: '94%',
    ageHours: 1,
    slaRisk: 'KYC callback scheduled',
  },
  {
    id: 'BK-2025-0128',
    customer: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    vehicle: 'Grand Vitara Alpha+ Strong Hybrid AT',
    branch: 'NEXA Thrissur',
    amount: 2197350,
    bookingDate: '2025-07-28',
    expectedDelivery: '2025-08-07',
    executive: 'Anil Varghese',
    currentStage: 'clearance_allocation',
    stageLabel: 'Clearance & allocation',
    status: 'in_progress',
    tatDays: 4,
    sla: '91%',
    ageHours: 4,
    slaRisk: 'Finance DO due in 72 minutes',
  },
  {
    id: 'BK-2025-0117',
    customer: 'Koshy Mathew',
    phone: '+91 97452 09988',
    vehicle: 'Jimny Alpha AT Dual Tone',
    branch: 'NEXA Guruvayur',
    amount: 1698000,
    bookingDate: '2025-07-26',
    expectedDelivery: '2025-08-04',
    executive: 'Meera P',
    currentStage: 'invoicing_accounts',
    stageLabel: 'Invoicing & accounts',
    status: 'in_progress',
    tatDays: 5,
    sla: '89%',
    ageHours: 9,
    slaRisk: 'Invoice draft pending',
  },
  {
    id: 'BK-2025-0109',
    customer: 'Dr. Nandita Warrier',
    phone: '+91 98470 12345',
    vehicle: 'Grand Vitara Zeta Smart Hybrid AT',
    branch: 'NEXA Thrissur',
    amount: 1945000,
    bookingDate: '2025-07-24',
    expectedDelivery: '2025-08-03',
    executive: 'Fasil M',
    currentStage: 'insurance_rto',
    stageLabel: 'Insurance & RTO',
    status: 'in_progress',
    tatDays: 7,
    sla: '92%',
    ageHours: 22,
    slaRisk: 'HSRP dispatch awaited',
  },
  {
    id: 'BK-2025-0098',
    customer: 'Lulu Hypermarket Fleet',
    phone: '+91 90723 01010',
    vehicle: 'XL6 Alpha+ AT - 3 units',
    branch: 'NEXA Thrissur',
    amount: 3870000,
    bookingDate: '2025-07-21',
    expectedDelivery: '2025-08-02',
    executive: 'Praveen Jose',
    currentStage: 'delivery',
    stageLabel: 'Delivery',
    status: 'approved',
    tatDays: 11,
    sla: '98%',
    ageHours: 36,
    slaRisk: 'Delivery today 5:00 PM',
  },
  {
    id: 'BK-2025-0091',
    customer: 'Sreedevi Nair',
    phone: '+91 98950 77661',
    vehicle: 'Fronx Turbo Alpha AT',
    branch: 'NEXA Irinjalakuda',
    amount: 1486000,
    bookingDate: '2025-07-14',
    expectedDelivery: '2025-07-29',
    executive: 'Riya Thomas',
    currentStage: 'closed_won',
    stageLabel: 'Closed won',
    status: 'complete',
    tatDays: 15,
    sla: '100%',
    ageHours: 0,
    slaRisk: 'NPS captured',
  },
] satisfies readonly BookingListItem[];
