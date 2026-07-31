export type MarketingCampaignStatus = 'active' | 'planned' | 'paused' | 'completed';

export type MarketingCampaign = {
  readonly id: string;
  readonly name: string;
  readonly branch: string;
  readonly channel: string;
  readonly status: MarketingCampaignStatus;
  readonly owner: string;
  readonly budget: number;
  readonly spend: number;
  readonly leads: number;
  readonly bookings: number;
  readonly revenue: number;
  readonly cpl: number;
  readonly roi: number;
  readonly startDate: string;
  readonly endDate: string;
  readonly objective: string;
  readonly audience: string;
  readonly attribution: readonly { readonly source: string; readonly leads: number; readonly bookings: number }[];
};

export type MarketingEvent = {
  readonly id: string;
  readonly name: string;
  readonly branch: string;
  readonly venue: string;
  readonly eventDate: string;
  readonly status: 'briefing' | 'vendor_locked' | 'live' | 'followup' | 'closed';
  readonly expectedFootfall: number;
  readonly leadsTarget: number;
  readonly leadsCaptured: number;
  readonly budget: number;
  readonly owner: string;
};

export const marketingKpis = [
  { label: 'Active campaigns', value: 8, delta: '3 dealer group pushes' },
  { label: 'Average CPL', value: 692, delta: '-12% vs Jun' },
  { label: 'Blended ROI', value: 4.8, suffix: 'x', delta: 'NEXA hybrid led' },
  { label: 'Event pipeline', value: 11, delta: '4 this fortnight' },
  { label: 'Attributed leads', value: 1284, delta: '+18% MTD' },
] as const;

export const leadAttributionMix = [
  { source: 'Meta', leads: 388, bookings: 42 },
  { source: 'Google', leads: 271, bookings: 35 },
  { source: 'Events', leads: 244, bookings: 31 },
  { source: 'OEM', leads: 196, bookings: 26 },
  { source: 'Referral', leads: 112, bookings: 18 },
  { source: 'Walk-in', leads: 73, bookings: 15 },
] as const;

export const marketingTrend = [
  { week: 'W1', leads: 248, bookings: 31, spend: 184000 },
  { week: 'W2', leads: 296, bookings: 38, spend: 206000 },
  { week: 'W3', leads: 334, bookings: 44, spend: 227000 },
  { week: 'W4', leads: 406, bookings: 54, spend: 271000 },
] as const;

export const eventPipeline = [
  { stage: 'Briefing', events: 3 },
  { stage: 'Vendor locked', events: 2 },
  { stage: 'Live this week', events: 4 },
  { stage: 'Follow-up', events: 2 },
] as const;

export const marketingCampaigns = [
  {
    id: 'MKT-2026-ONAM-HYB',
    name: 'Onam Hybrid Upgrade Drive',
    branch: 'NEXA Thrissur',
    channel: 'Meta + Google',
    status: 'active',
    owner: 'Neha Varghese',
    budget: 650000,
    spend: 412000,
    leads: 318,
    bookings: 46,
    revenue: 69480000,
    cpl: 1296,
    roi: 7.4,
    startDate: '2026-07-15',
    endDate: '2026-09-02',
    objective: 'Move Grand Vitara and Invicto hybrid enquiries into test drives before Onam.',
    audience: 'Urban family upgrade, doctors, NRK households, and premium SUV intenders in Thrissur.',
    attribution: [
      { source: 'Meta lead form', leads: 142, bookings: 18 },
      { source: 'Google search', leads: 96, bookings: 17 },
      { source: 'WhatsApp retargeting', leads: 80, bookings: 11 },
    ],
  },
  {
    id: 'MKT-2026-JIMNY-MUD',
    name: 'Jimny Monsoon Trail Weekend',
    branch: 'BRD Motors Calicut',
    channel: 'Event + Influencer',
    status: 'active',
    owner: 'Rahul Nair',
    budget: 380000,
    spend: 244000,
    leads: 184,
    bookings: 21,
    revenue: 35658000,
    cpl: 1326,
    roi: 5.9,
    startDate: '2026-07-20',
    endDate: '2026-08-18',
    objective: 'Create experiential test-drive momentum for Jimny Alpha AT variants.',
    audience: 'Adventure clubs, young entrepreneurs, off-road communities, and SUV conquest owners.',
    attribution: [
      { source: 'Event registrations', leads: 86, bookings: 12 },
      { source: 'Creator reels', leads: 61, bookings: 5 },
      { source: 'Dealer follow-up', leads: 37, bookings: 4 },
    ],
  },
  {
    id: 'MKT-2026-FRONX-FLEET',
    name: 'Fronx Corporate Fleet Desk',
    branch: 'ARENA Kochi',
    channel: 'LinkedIn + Field',
    status: 'planned',
    owner: 'Afsal Mohammed',
    budget: 220000,
    spend: 36000,
    leads: 42,
    bookings: 6,
    revenue: 8916000,
    cpl: 857,
    roi: 3.2,
    startDate: '2026-08-05',
    endDate: '2026-09-15',
    objective: 'Open B2B fleet replacement conversations for compact SUVs.',
    audience: 'SME founders, hospitality operators, and distribution fleet owners.',
    attribution: [
      { source: 'LinkedIn', leads: 24, bookings: 2 },
      { source: 'Field visits', leads: 14, bookings: 3 },
      { source: 'Referral', leads: 4, bookings: 1 },
    ],
  },
  {
    id: 'MKT-2026-BALENO-COLLEGE',
    name: 'Baleno Campus Finance Carnival',
    branch: 'ARENA Palakkad',
    channel: 'Campus activation',
    status: 'active',
    owner: 'Divya Menon',
    budget: 180000,
    spend: 128000,
    leads: 226,
    bookings: 19,
    revenue: 21641000,
    cpl: 566,
    roi: 4.1,
    startDate: '2026-07-10',
    endDate: '2026-08-10',
    objective: 'Build first-car finance leads for Baleno and Swift automatic variants.',
    audience: 'Young professionals, college faculty, and bank-approved first car buyers.',
    attribution: [
      { source: 'Campus desk', leads: 154, bookings: 12 },
      { source: 'Instagram', leads: 52, bookings: 4 },
      { source: 'Finance partner', leads: 20, bookings: 3 },
    ],
  },
] satisfies readonly MarketingCampaign[];

export const marketingEvents = [
  {
    id: 'EVT-2026-0812',
    name: 'NEXA Monsoon Check-in at Lulu Thrissur',
    branch: 'NEXA Thrissur',
    venue: 'Lulu Mall Thrissur atrium',
    eventDate: '2026-08-12T10:00:00+05:30',
    status: 'vendor_locked',
    expectedFootfall: 1400,
    leadsTarget: 180,
    leadsCaptured: 0,
    budget: 260000,
    owner: 'Neha Varghese',
  },
  {
    id: 'EVT-2026-0804',
    name: 'Jimny Trail Preview',
    branch: 'BRD Motors Calicut',
    venue: 'Kakkayam trail ground',
    eventDate: '2026-08-04T07:30:00+05:30',
    status: 'live',
    expectedFootfall: 320,
    leadsTarget: 75,
    leadsCaptured: 58,
    budget: 185000,
    owner: 'Rahul Nair',
  },
  {
    id: 'EVT-2026-0728',
    name: 'Baleno Finance Mela',
    branch: 'ARENA Palakkad',
    venue: 'Government Victoria College',
    eventDate: '2026-07-28T09:30:00+05:30',
    status: 'followup',
    expectedFootfall: 900,
    leadsTarget: 130,
    leadsCaptured: 146,
    budget: 120000,
    owner: 'Divya Menon',
  },
] satisfies readonly MarketingEvent[];
