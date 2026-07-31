export type AssetStatus = 'active' | 'maintenance' | 'retired';
export type DemoFleetStatus = 'available' | 'test_drive' | 'service_due' | 'blocked';
export type FacilitiesStatus = 'open' | 'in_progress' | 'resolved';
export type ItAssetStatus = 'assigned' | 'stock' | 'repair';

export type FixedAsset = {
  readonly id: string;
  readonly assetTag: string;
  readonly name: string;
  readonly category: string;
  readonly branch: string;
  readonly custodian: string;
  readonly purchaseDate: string;
  readonly acquisitionValue: number;
  readonly bookValue: number;
  readonly status: AssetStatus;
  readonly insuranceDue: string;
};

export type DemoFleetVehicle = {
  readonly id: string;
  readonly regNo: string;
  readonly model: string;
  readonly branch: string;
  readonly odometer: number;
  readonly utilization: number;
  readonly bookingsThisWeek: number;
  readonly insuranceDue: string;
  readonly status: DemoFleetStatus;
  readonly custodian: string;
};

export type FacilitiesTicket = {
  readonly id: string;
  readonly branch: string;
  readonly asset: string;
  readonly issue: string;
  readonly priority: 'low' | 'medium' | 'high';
  readonly openedAt: string;
  readonly owner: string;
  readonly status: FacilitiesStatus;
  readonly estimate: number;
};

export type ItAsset = {
  readonly id: string;
  readonly assetTag: string;
  readonly device: string;
  readonly branch: string;
  readonly assignedTo: string;
  readonly warrantyEnd: string;
  readonly status: ItAssetStatus;
  readonly replacementCycle: string;
};

export const assetKpis = [
  { label: 'Register value', value: 1842, suffix: 'L', delta: 'Rs lakh gross block' },
  { label: 'Demo utilization', value: 78, suffix: '%', delta: '+6 pts MTD' },
  { label: 'Open maintenance', value: 23, delta: '7 high priority' },
  { label: 'Insurance due', value: 14, delta: 'Next 30 days' },
] as const;

export const fixedAssets = [
  {
    id: 'FA-2026-0001',
    assetTag: 'BRD-HO-LIFT-01',
    name: 'Two-post hydraulic lift',
    category: 'Workshop equipment',
    branch: 'NEXA Service Thrissur',
    custodian: 'Lijo Thomas',
    purchaseDate: '2023-05-12',
    acquisitionValue: 1450000,
    bookValue: 1024000,
    status: 'active',
    insuranceDue: '2026-08-21',
  },
  {
    id: 'FA-2026-0048',
    assetTag: 'BRD-NEXA-TOTEM-02',
    name: 'NEXA illuminated facade totem',
    category: 'Branding',
    branch: 'NEXA Thrissur',
    custodian: 'Ananya Menon',
    purchaseDate: '2022-09-18',
    acquisitionValue: 1180000,
    bookValue: 708000,
    status: 'active',
    insuranceDue: '2026-08-12',
  },
  {
    id: 'FA-2026-0062',
    assetTag: 'BRD-HO-DG-01',
    name: '125 KVA diesel generator',
    category: 'Facilities',
    branch: 'BRD Group HO',
    custodian: 'Priya Raman',
    purchaseDate: '2021-11-02',
    acquisitionValue: 2350000,
    bookValue: 1290000,
    status: 'maintenance',
    insuranceDue: '2026-09-04',
  },
  {
    id: 'FA-2026-0087',
    assetTag: 'BRD-ARENA-WASH-03',
    name: 'Automatic car wash bay',
    category: 'Workshop equipment',
    branch: 'ARENA Palakkad',
    custodian: 'Branch Manager',
    purchaseDate: '2020-03-15',
    acquisitionValue: 1860000,
    bookValue: 744000,
    status: 'active',
    insuranceDue: '2026-08-28',
  },
] satisfies readonly FixedAsset[];

export const demoFleet = [
  {
    id: 'DEMO-2026-014',
    regNo: 'KL-08-DM-4414',
    model: 'Grand Vitara Alpha+ Strong Hybrid AT',
    branch: 'NEXA Thrissur',
    odometer: 18420,
    utilization: 88,
    bookingsThisWeek: 34,
    insuranceDue: '2026-08-18',
    status: 'test_drive',
    custodian: 'Akhil Krishnan',
  },
  {
    id: 'DEMO-2026-018',
    regNo: 'KL-11-DM-7718',
    model: 'Jimny Alpha AT Dual Tone',
    branch: 'BRD Motors Calicut',
    odometer: 11208,
    utilization: 82,
    bookingsThisWeek: 26,
    insuranceDue: '2026-09-02',
    status: 'available',
    custodian: 'Rahul Nair',
  },
  {
    id: 'DEMO-2026-021',
    regNo: 'KL-07-DM-8821',
    model: 'Fronx Turbo Alpha AT',
    branch: 'ARENA Kochi',
    odometer: 22310,
    utilization: 69,
    bookingsThisWeek: 18,
    insuranceDue: '2026-08-07',
    status: 'service_due',
    custodian: 'Fasil Mohammed',
  },
  {
    id: 'DEMO-2026-024',
    regNo: 'KL-09-DM-1024',
    model: 'Baleno Alpha AMT',
    branch: 'ARENA Palakkad',
    odometer: 9022,
    utilization: 73,
    bookingsThisWeek: 21,
    insuranceDue: '2026-10-12',
    status: 'available',
    custodian: 'Divya Menon',
  },
] satisfies readonly DemoFleetVehicle[];

export const facilitiesTickets = [
  {
    id: 'FAC-2026-331',
    branch: 'BRD Group HO',
    asset: '125 KVA diesel generator',
    issue: 'Preventive maintenance and battery replacement',
    priority: 'high',
    openedAt: '2026-07-30T09:15:00+05:30',
    owner: 'Priya Raman',
    status: 'in_progress',
    estimate: 84000,
  },
  {
    id: 'FAC-2026-334',
    branch: 'NEXA Thrissur',
    asset: 'Customer lounge HVAC',
    issue: 'Cooling low during afternoon peak',
    priority: 'medium',
    openedAt: '2026-07-31T10:40:00+05:30',
    owner: 'Ananya Menon',
    status: 'open',
    estimate: 42000,
  },
  {
    id: 'FAC-2026-326',
    branch: 'ARENA Palakkad',
    asset: 'Automatic car wash bay',
    issue: 'Nozzle pressure imbalance corrected',
    priority: 'low',
    openedAt: '2026-07-25T15:20:00+05:30',
    owner: 'Branch Manager',
    status: 'resolved',
    estimate: 18000,
  },
] satisfies readonly FacilitiesTicket[];

export const itAssets = [
  {
    id: 'IT-2026-7201',
    assetTag: 'BRD-LT-7201',
    device: 'Lenovo ThinkPad E14',
    branch: 'NEXA Thrissur',
    assignedTo: 'Akhil Krishnan',
    warrantyEnd: '2027-04-18',
    status: 'assigned',
    replacementCycle: 'FY2028',
  },
  {
    id: 'IT-2026-7208',
    assetTag: 'BRD-TAB-7208',
    device: 'Samsung Galaxy Tab Active',
    branch: 'NEXA Service Thrissur',
    assignedTo: 'Sreedeep Narayanan',
    warrantyEnd: '2026-12-09',
    status: 'assigned',
    replacementCycle: 'FY2027',
  },
  {
    id: 'IT-2026-7218',
    assetTag: 'BRD-PRN-7218',
    device: 'HP LaserJet Pro MFP',
    branch: 'BRD Group HO',
    assignedTo: 'Accounts bay',
    warrantyEnd: '2026-08-30',
    status: 'repair',
    replacementCycle: 'FY2026',
  },
  {
    id: 'IT-2026-7231',
    assetTag: 'BRD-POS-7231',
    device: 'Payment POS terminal',
    branch: 'ARENA Kochi',
    assignedTo: 'Delivery desk',
    warrantyEnd: '2028-01-22',
    status: 'stock',
    replacementCycle: 'FY2029',
  },
] satisfies readonly ItAsset[];
