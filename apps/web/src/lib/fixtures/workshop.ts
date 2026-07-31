export type WorkshopStatus = 'scheduled' | 'in_progress' | 'waiting_parts' | 'quality_check' | 'ready' | 'delivered' | 'pending';

export type WorkshopKpi = {
  readonly label: string;
  readonly value: number;
  readonly suffix?: string;
  readonly delta: string;
};

export type WorkshopAppointment = {
  readonly id: string;
  readonly customer: string;
  readonly phone: string;
  readonly vehicle: string;
  readonly regNo: string;
  readonly appointmentAt: string;
  readonly advisor: string;
  readonly serviceType: string;
  readonly status: WorkshopStatus;
};

export type WorkshopJobCard = {
  readonly id: string;
  readonly roNumber: string;
  readonly customer: string;
  readonly phone: string;
  readonly vehicle: string;
  readonly regNo: string;
  readonly vin: string;
  readonly advisor: string;
  readonly technician: string;
  readonly bay: string;
  readonly openedAt: string;
  readonly promisedAt: string;
  readonly odometer: number;
  readonly status: WorkshopStatus;
  readonly estimate: number;
  readonly labour: readonly { readonly code: string; readonly description: string; readonly hours: number; readonly amount: number }[];
  readonly parts: readonly { readonly partNo: string; readonly name: string; readonly quantity: number; readonly amount: number; readonly status: string }[];
  readonly timeline: readonly { readonly time: string; readonly title: string; readonly actor: string }[];
};

export type WorkshopBay = {
  readonly id: string;
  readonly name: string;
  readonly technician: string;
  readonly vehicle: string;
  readonly regNo: string;
  readonly jobCardId: string;
  readonly utilization: number;
  readonly status: WorkshopStatus;
  readonly nextSlot: string;
};

export type WarrantyClaim = {
  readonly id: string;
  readonly jobCardId: string;
  readonly customer: string;
  readonly vehicle: string;
  readonly component: string;
  readonly amount: number;
  readonly oemReference: string;
  readonly status: WorkshopStatus;
  readonly ageingDays: number;
};

export const workshopKpis = [
  { label: 'Open job cards', value: 42, delta: '11 promised today' },
  { label: "Today's appointments", value: 28, delta: '6 express service slots' },
  { label: 'Bay utilization', value: 86, suffix: '%', delta: 'Peak 10 AM - 3 PM' },
  { label: 'Warranty pending', value: 7, delta: '3 awaiting OEM approval' },
  { label: 'AMC due', value: 19, delta: 'Renewal calls queued' },
  { label: 'Average RO value', value: 14850, delta: '+9.4% vs last week' },
] satisfies readonly WorkshopKpi[];

export const workshopAppointments = [
  {
    id: 'APT-2026-0718',
    customer: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    vehicle: 'Grand Vitara Alpha+ Strong Hybrid AT',
    regNo: 'KL-08-CU-5128',
    appointmentAt: '2026-07-31T09:30:00+05:30',
    advisor: 'Sreedeep N',
    serviceType: '20,000 km periodic service',
    status: 'scheduled',
  },
  {
    id: 'APT-2026-0719',
    customer: 'Dr. Nandita Warrier',
    phone: '+91 98470 12345',
    vehicle: 'Fronx Turbo Alpha AT',
    regNo: 'KL-45-V-4412',
    appointmentAt: '2026-07-31T10:15:00+05:30',
    advisor: 'Lijo Thomas',
    serviceType: 'Express service + wheel alignment',
    status: 'in_progress',
  },
  {
    id: 'APT-2026-0720',
    customer: 'Lulu Hypermarket Fleet',
    phone: '+91 90723 01010',
    vehicle: 'XL6 Alpha+ AT',
    regNo: 'KL-08-FL-0101',
    appointmentAt: '2026-07-31T12:00:00+05:30',
    advisor: 'Aparna K',
    serviceType: 'Fleet running repair',
    status: 'scheduled',
  },
  {
    id: 'APT-2026-0721',
    customer: 'Anjali Suresh',
    phone: '+91 81294 56681',
    vehicle: 'Baleno Alpha AMT',
    regNo: 'KL-64-B-8129',
    appointmentAt: '2026-07-31T14:45:00+05:30',
    advisor: 'Sreedeep N',
    serviceType: 'Warranty noise diagnosis',
    status: 'pending',
  },
] satisfies readonly WorkshopAppointment[];

export const workshopJobCards = [
  {
    id: 'JC-2026-1184',
    roNumber: 'RO-NEXA-2026-2188',
    customer: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    vehicle: 'Grand Vitara Alpha+ Strong Hybrid AT',
    regNo: 'KL-08-CU-5128',
    vin: 'MA3JMTB1S00512876',
    advisor: 'Sreedeep N',
    technician: 'Mithun Raj',
    bay: 'Bay 3 - Hybrid',
    openedAt: '2026-07-31T09:42:00+05:30',
    promisedAt: '2026-07-31T16:30:00+05:30',
    odometer: 20184,
    status: 'in_progress',
    estimate: 18640,
    labour: [
      { code: 'LAB-PMS-20K', description: '20,000 km periodic maintenance service', hours: 2.2, amount: 3850 },
      { code: 'LAB-HYB-SCAN', description: 'Strong Hybrid battery health scan', hours: 0.7, amount: 1650 },
      { code: 'LAB-WA', description: 'Wheel alignment and balancing', hours: 0.8, amount: 1850 },
    ],
    parts: [
      { partNo: '16510M68P10', name: 'Engine oil filter', quantity: 1, amount: 410, status: 'issued' },
      { partNo: '99000M24120', name: 'Ecstar 0W16 engine oil', quantity: 4, amount: 3920, status: 'issued' },
      { partNo: '13780M69R00', name: 'Air cleaner element', quantity: 1, amount: 780, status: 'issued' },
      { partNo: 'HYB-HEALTH-CERT', name: 'Hybrid health certificate', quantity: 1, amount: 6200, status: 'pending_oem_sync' },
    ],
    timeline: [
      { time: '09:42 AM', title: 'Job card opened after customer walkaround', actor: 'Sreedeep N' },
      { time: '10:05 AM', title: 'Vehicle assigned to Hybrid Bay 3', actor: 'Workshop Controller' },
      { time: '11:10 AM', title: 'Oil, filter, and air cleaner issued from parts counter', actor: 'Parts Counter' },
      { time: '12:25 PM', title: 'Hybrid scan completed, certificate sync pending', actor: 'Mithun Raj' },
    ],
  },
  {
    id: 'JC-2026-1185',
    roNumber: 'RO-NEXA-2026-2189',
    customer: 'Dr. Nandita Warrier',
    phone: '+91 98470 12345',
    vehicle: 'Fronx Turbo Alpha AT',
    regNo: 'KL-45-V-4412',
    vin: 'MA3EJKD1S00441209',
    advisor: 'Lijo Thomas',
    technician: 'Shabin P',
    bay: 'Bay 1 - Express',
    openedAt: '2026-07-31T10:18:00+05:30',
    promisedAt: '2026-07-31T13:00:00+05:30',
    odometer: 8240,
    status: 'quality_check',
    estimate: 7250,
    labour: [
      { code: 'LAB-EXP', description: 'Express service inspection', hours: 1.1, amount: 2100 },
      { code: 'LAB-WASH', description: 'Premium wash and vacuum', hours: 0.5, amount: 650 },
    ],
    parts: [
      { partNo: '99000M24110', name: 'Ecstar 5W30 engine oil', quantity: 3, amount: 2850, status: 'issued' },
      { partNo: '95860M55T00', name: 'Cabin AC filter', quantity: 1, amount: 1650, status: 'issued' },
    ],
    timeline: [
      { time: '10:18 AM', title: 'Express job card opened', actor: 'Lijo Thomas' },
      { time: '11:35 AM', title: 'Service work completed', actor: 'Shabin P' },
      { time: '12:10 PM', title: 'Moved to final quality check', actor: 'Workshop Controller' },
    ],
  },
  {
    id: 'JC-2026-1186',
    roNumber: 'RO-NEXA-2026-2190',
    customer: 'Anjali Suresh',
    phone: '+91 81294 56681',
    vehicle: 'Baleno Alpha AMT',
    regNo: 'KL-64-B-8129',
    vin: 'MA3EWB22S00812977',
    advisor: 'Sreedeep N',
    technician: 'Rohit K',
    bay: 'Bay 5 - Diagnosis',
    openedAt: '2026-07-31T14:58:00+05:30',
    promisedAt: '2026-08-01T11:00:00+05:30',
    odometer: 15220,
    status: 'waiting_parts',
    estimate: 11200,
    labour: [
      { code: 'LAB-DIAG', description: 'Suspension noise diagnosis', hours: 1.4, amount: 2450 },
      { code: 'LAB-FRT-LINK', description: 'Front stabilizer link replacement', hours: 1.1, amount: 1900 },
    ],
    parts: [
      { partNo: '42420M68P00', name: 'Front stabilizer link RH', quantity: 1, amount: 3425, status: 'ordered' },
      { partNo: '42430M68P00', name: 'Front stabilizer link LH', quantity: 1, amount: 3425, status: 'ordered' },
    ],
    timeline: [
      { time: '02:58 PM', title: 'Noise diagnosis job card opened', actor: 'Sreedeep N' },
      { time: '03:40 PM', title: 'Parts ordered against warranty pre-approval', actor: 'Rohit K' },
    ],
  },
] satisfies readonly WorkshopJobCard[];

export const workshopBays = [
  {
    id: 'BAY-01',
    name: 'Bay 1 - Express',
    technician: 'Shabin P',
    vehicle: 'Fronx Turbo Alpha AT',
    regNo: 'KL-45-V-4412',
    jobCardId: 'JC-2026-1185',
    utilization: 92,
    status: 'quality_check',
    nextSlot: '01:30 PM',
  },
  {
    id: 'BAY-03',
    name: 'Bay 3 - Hybrid',
    technician: 'Mithun Raj',
    vehicle: 'Grand Vitara Alpha+ Strong Hybrid AT',
    regNo: 'KL-08-CU-5128',
    jobCardId: 'JC-2026-1184',
    utilization: 88,
    status: 'in_progress',
    nextSlot: '04:45 PM',
  },
  {
    id: 'BAY-05',
    name: 'Bay 5 - Diagnosis',
    technician: 'Rohit K',
    vehicle: 'Baleno Alpha AMT',
    regNo: 'KL-64-B-8129',
    jobCardId: 'JC-2026-1186',
    utilization: 74,
    status: 'waiting_parts',
    nextSlot: 'Tomorrow 11:30 AM',
  },
  {
    id: 'BAY-07',
    name: 'Bay 7 - Wash & Delivery',
    technician: 'Jomon C',
    vehicle: 'XL6 Alpha+ AT',
    regNo: 'KL-08-FL-0101',
    jobCardId: 'JC-2026-1187',
    utilization: 61,
    status: 'ready',
    nextSlot: '03:15 PM',
  },
] satisfies readonly WorkshopBay[];

export const warrantyClaims = [
  {
    id: 'WR-2026-0441',
    jobCardId: 'JC-2026-1186',
    customer: 'Anjali Suresh',
    vehicle: 'Baleno Alpha AMT',
    component: 'Front stabilizer links',
    amount: 6850,
    oemReference: 'MSIL-WTY-KL08-4419',
    status: 'pending',
    ageingDays: 1,
  },
  {
    id: 'WR-2026-0439',
    jobCardId: 'JC-2026-1178',
    customer: 'Koshy Mathew',
    vehicle: 'Jimny Alpha AT Dual Tone',
    component: 'Infotainment head unit',
    amount: 31800,
    oemReference: 'MSIL-WTY-KL08-4398',
    status: 'in_progress',
    ageingDays: 3,
  },
  {
    id: 'WR-2026-0436',
    jobCardId: 'JC-2026-1169',
    customer: 'Riya Thomas',
    vehicle: 'Grand Vitara Zeta Smart Hybrid AT',
    component: 'Hybrid cooling pump',
    amount: 22600,
    oemReference: 'MSIL-WTY-KL08-4362',
    status: 'ready',
    ageingDays: 5,
  },
] satisfies readonly WarrantyClaim[];
