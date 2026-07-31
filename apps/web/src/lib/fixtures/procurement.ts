export type VendorStatus = 'active' | 'onboarding' | 'blocked';
export type RequisitionStatus = 'draft' | 'approval_pending' | 'approved' | 'converted';
export type PurchaseOrderStatus = 'issued' | 'partially_received' | 'received' | 'closed';
export type GrnStatus = 'pending_qc' | 'accepted' | 'short_received';
export type PaymentStatus = 'scheduled' | 'on_hold' | 'paid';

export type Vendor = {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly gstin: string;
  readonly city: string;
  readonly status: VendorStatus;
  readonly rating: number;
  readonly outstanding: number;
  readonly owner: string;
};

export type PurchaseRequisition = {
  readonly id: string;
  readonly branch: string;
  readonly requester: string;
  readonly category: string;
  readonly requiredBy: string;
  readonly amount: number;
  readonly status: RequisitionStatus;
  readonly approver: string;
};

export type PurchaseOrder = {
  readonly id: string;
  readonly vendorId: string;
  readonly vendor: string;
  readonly branch: string;
  readonly category: string;
  readonly orderDate: string;
  readonly expectedDate: string;
  readonly amount: number;
  readonly receivedValue: number;
  readonly status: PurchaseOrderStatus;
  readonly buyer: string;
};

export type GoodsReceiptNote = {
  readonly id: string;
  readonly poId: string;
  readonly vendor: string;
  readonly branch: string;
  readonly receivedAt: string;
  readonly invoiceNo: string;
  readonly acceptedValue: number;
  readonly variance: number;
  readonly status: GrnStatus;
};

export type VendorPayment = {
  readonly id: string;
  readonly vendor: string;
  readonly poId: string;
  readonly invoiceNo: string;
  readonly dueDate: string;
  readonly amount: number;
  readonly status: PaymentStatus;
  readonly owner: string;
};

export const procurementKpis = [
  { label: 'Open PRs', value: 34, delta: '11 approval pending' },
  { label: 'Open POs', value: 58, delta: '18 due this week' },
  { label: 'Pending GRNs', value: 16, delta: '5 awaiting QC' },
  { label: 'Payables', value: 184, suffix: 'L', delta: 'Rs lakh due next 30d' },
] as const;

export const vendors = [
  {
    id: 'VEN-10018',
    name: 'Kerala Auto Accessories LLP',
    category: 'Accessories',
    gstin: '32AAKFK1842Q1Z7',
    city: 'Thrissur',
    status: 'active',
    rating: 4.6,
    outstanding: 1840000,
    owner: 'Sanjay Menon',
  },
  {
    id: 'VEN-10022',
    name: 'Malabar Facility Services',
    category: 'Facilities',
    gstin: '32AAMFM5621P1Z4',
    city: 'Kochi',
    status: 'active',
    rating: 4.2,
    outstanding: 620000,
    owner: 'Priya Raman',
  },
  {
    id: 'VEN-10031',
    name: 'Cochin IT Systems Pvt Ltd',
    category: 'IT hardware',
    gstin: '32AACCC9090L1Z2',
    city: 'Ernakulam',
    status: 'onboarding',
    rating: 3.9,
    outstanding: 0,
    owner: 'Ajith Varma',
  },
  {
    id: 'VEN-10037',
    name: 'National Insurance Desk',
    category: 'Insurance support',
    gstin: '32AAACN9967E1Z1',
    city: 'Kozhikode',
    status: 'active',
    rating: 4.8,
    outstanding: 310000,
    owner: 'Priya Raman',
  },
] satisfies readonly Vendor[];

export const purchaseRequisitions = [
  {
    id: 'PR-2026-0448',
    branch: 'NEXA Thrissur',
    requester: 'Akhil Krishnan',
    category: 'Delivery accessories',
    requiredBy: '2026-08-05',
    amount: 760000,
    status: 'approval_pending',
    approver: 'Ananya Menon',
  },
  {
    id: 'PR-2026-0451',
    branch: 'NEXA Service Thrissur',
    requester: 'Sreedeep Narayanan',
    category: 'Workshop consumables',
    requiredBy: '2026-08-03',
    amount: 420000,
    status: 'approved',
    approver: 'Lijo Thomas',
  },
  {
    id: 'PR-2026-0452',
    branch: 'BRD Group HO',
    requester: 'Neha Varghese',
    category: 'Event fabrication',
    requiredBy: '2026-08-10',
    amount: 315000,
    status: 'draft',
    approver: 'RINADS',
  },
  {
    id: 'PR-2026-0438',
    branch: 'ARENA Palakkad',
    requester: 'Divya Menon',
    category: 'Campus activation',
    requiredBy: '2026-07-28',
    amount: 118000,
    status: 'converted',
    approver: 'Branch Manager',
  },
] satisfies readonly PurchaseRequisition[];

export const purchaseOrders = [
  {
    id: 'PO-2026-1188',
    vendorId: 'VEN-10018',
    vendor: 'Kerala Auto Accessories LLP',
    branch: 'NEXA Thrissur',
    category: 'Delivery accessories',
    orderDate: '2026-07-29',
    expectedDate: '2026-08-04',
    amount: 760000,
    receivedValue: 284000,
    status: 'partially_received',
    buyer: 'Sanjay Menon',
  },
  {
    id: 'PO-2026-1191',
    vendorId: 'VEN-10022',
    vendor: 'Malabar Facility Services',
    branch: 'NEXA Service Thrissur',
    category: 'Workshop housekeeping',
    orderDate: '2026-07-30',
    expectedDate: '2026-08-02',
    amount: 240000,
    receivedValue: 0,
    status: 'issued',
    buyer: 'Priya Raman',
  },
  {
    id: 'PO-2026-1172',
    vendorId: 'VEN-10031',
    vendor: 'Cochin IT Systems Pvt Ltd',
    branch: 'BRD Group HO',
    category: 'IT hardware',
    orderDate: '2026-07-18',
    expectedDate: '2026-07-31',
    amount: 1180000,
    receivedValue: 1180000,
    status: 'received',
    buyer: 'Ajith Varma',
  },
  {
    id: 'PO-2026-1148',
    vendorId: 'VEN-10037',
    vendor: 'National Insurance Desk',
    branch: 'NEXA Thrissur',
    category: 'Insurance support',
    orderDate: '2026-07-05',
    expectedDate: '2026-07-15',
    amount: 310000,
    receivedValue: 310000,
    status: 'closed',
    buyer: 'Priya Raman',
  },
] satisfies readonly PurchaseOrder[];

export const goodsReceiptNotes = [
  {
    id: 'GRN-2026-0884',
    poId: 'PO-2026-1188',
    vendor: 'Kerala Auto Accessories LLP',
    branch: 'NEXA Thrissur',
    receivedAt: '2026-07-31T11:20:00+05:30',
    invoiceNo: 'KAA/26/1182',
    acceptedValue: 284000,
    variance: 0,
    status: 'accepted',
  },
  {
    id: 'GRN-2026-0887',
    poId: 'PO-2026-1172',
    vendor: 'Cochin IT Systems Pvt Ltd',
    branch: 'BRD Group HO',
    receivedAt: '2026-07-31T14:05:00+05:30',
    invoiceNo: 'CIT/26/773',
    acceptedValue: 1145000,
    variance: -35000,
    status: 'short_received',
  },
  {
    id: 'GRN-2026-0889',
    poId: 'PO-2026-1191',
    vendor: 'Malabar Facility Services',
    branch: 'NEXA Service Thrissur',
    receivedAt: '2026-08-01T09:30:00+05:30',
    invoiceNo: 'MFS/26/904',
    acceptedValue: 0,
    variance: 0,
    status: 'pending_qc',
  },
] satisfies readonly GoodsReceiptNote[];

export const vendorPayments = [
  {
    id: 'VPAY-2026-2401',
    vendor: 'Kerala Auto Accessories LLP',
    poId: 'PO-2026-1188',
    invoiceNo: 'KAA/26/1182',
    dueDate: '2026-08-08',
    amount: 284000,
    status: 'scheduled',
    owner: 'Meera Iyer',
  },
  {
    id: 'VPAY-2026-2388',
    vendor: 'National Insurance Desk',
    poId: 'PO-2026-1148',
    invoiceNo: 'NID/26/451',
    dueDate: '2026-07-30',
    amount: 310000,
    status: 'paid',
    owner: 'Meera Iyer',
  },
  {
    id: 'VPAY-2026-2398',
    vendor: 'Cochin IT Systems Pvt Ltd',
    poId: 'PO-2026-1172',
    invoiceNo: 'CIT/26/773',
    dueDate: '2026-08-05',
    amount: 1145000,
    status: 'on_hold',
    owner: 'Meera Iyer',
  },
] satisfies readonly VendorPayment[];
