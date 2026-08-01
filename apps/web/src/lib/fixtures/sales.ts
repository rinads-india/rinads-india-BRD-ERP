export type Lead = {
  id: string;
  name: string;
  phone: string;
  source: string;
  model: string;
  variant: string;
  status: 'New' | 'Qualified' | 'Test Drive' | 'Quoted' | 'Booking' | 'Delivery';
  owner: string;
  ageHours: number;
  value: number;
};

export const leads: Lead[] = [
  {
    id: 'LD-2407-1182',
    name: 'Dr. Nandita Warrier',
    phone: '9847012345',
    source: 'NEXA website',
    model: 'Grand Vitara',
    variant: 'Alpha+ Strong Hybrid AT',
    status: 'Quoted',
    owner: 'Akhil K',
    ageHours: 14,
    value: 2254000,
  },
  {
    id: 'LD-2407-1194',
    name: 'Koshy Mathew',
    phone: '9745209988',
    source: 'Walk-in',
    model: 'Jimny',
    variant: 'Alpha AT Dual Tone',
    status: 'Test Drive',
    owner: 'Meera P',
    ageHours: 5,
    value: 1698000,
  },
  {
    id: 'LD-2407-1211',
    name: 'Anjali Suresh',
    phone: '8129456681',
    source: 'Meta campaign',
    model: 'Baleno',
    variant: 'Alpha AMT',
    status: 'Qualified',
    owner: 'Fasil M',
    ageHours: 2,
    value: 1139000,
  },
  {
    id: 'LD-2407-1220',
    name: 'Pradeep Menon',
    phone: '9995804410',
    source: 'Referral',
    model: 'Fronx',
    variant: 'Turbo Alpha AT',
    status: 'Booking',
    owner: 'Akhil K',
    ageHours: 28,
    value: 1486000,
  },
  {
    id: 'LD-2407-1238',
    name: 'Lulu Hypermarket Fleet',
    phone: '9072301010',
    source: 'Corporate',
    model: 'XL6',
    variant: 'Alpha+ AT',
    status: 'New',
    owner: 'Meera P',
    ageHours: 1,
    value: 3870000,
  },
];

export const customer360 = {
  id: 'CUS-10248',
  name: 'Dr. Nandita Warrier',
  segment: 'High intent family upgrade',
  phone: '9847012345',
  email: 'nandita.warrier@example.com',
  location: 'Ayyanthole, Thrissur',
  preferredModel: 'Grand Vitara Alpha+ Strong Hybrid AT',
  lifecycle: 'Quotation negotiation',
  relationshipScore: 86,
  vehicles: [
    { regNo: 'KL-08-CD-1842', model: 'Baleno Alpha CVT', purchased: '2019' },
    { regNo: 'Exchange lead', model: 'Honda City VX', purchased: '2016' },
  ],
  interactions: [
    'Requested hybrid savings illustration and finance comparison.',
    'Completed Grand Vitara test drive at NEXA Kokkalai.',
    'Needs delivery before Onam family travel.',
  ],
  openTasks: [
    { title: 'Send final exchange valuation', due: 'Today 4:00 PM' },
    { title: 'Confirm HDFC loan pre-approval', due: 'Tomorrow 11:00 AM' },
  ],
};

export const bookingDetail = {
  id: 'BK-2407-0441',
  customer: 'Pradeep Menon',
  phone: '9995804410',
  model: 'Fronx Turbo Alpha AT',
  color: 'Opulent Red / Bluish Black',
  branch: 'NEXA Kokkalai',
  bookingAmount: 25000,
  onRoadPrice: 1486000,
  expectedDelivery: '2026-08-18',
  vinStatus: 'Allocation requested',
  finance: 'Maruti Finance - sanctioned',
  timeline: [
    { label: 'Lead qualified', date: '24 Jul', state: 'complete' },
    { label: 'Test drive complete', date: '25 Jul', state: 'complete' },
    { label: 'Booking payment captured', date: '28 Jul', state: 'complete' },
    { label: 'VIN allocation', date: 'Pending', state: 'current' },
    { label: 'PDI and invoice', date: 'Planned', state: 'upcoming' },
    { label: 'Delivery ceremony', date: 'Planned', state: 'upcoming' },
  ],
};

export const pipelineStages = ['New', 'Qualified', 'Test Drive', 'Quoted', 'Booking', 'Delivery'] as const;
