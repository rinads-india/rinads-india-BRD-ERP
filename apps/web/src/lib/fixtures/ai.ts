import { z } from 'zod';

export const aiLeadScoreSchema = z.object({
  id: z.string(),
  leadId: z.string(),
  customerName: z.string(),
  branch: z.string(),
  source: z.string(),
  model: z.string(),
  segment: z.string(),
  score: z.number().min(0).max(100),
  scoreLift: z.number(),
  conversionProbability: z.number().min(0).max(1),
  factors: z.array(z.string()),
  recommendedAction: z.string(),
  owner: z.string(),
  scoredAt: z.string().datetime(),
});

export const aiAllocationSuggestionSchema = z.object({
  id: z.string(),
  bookingId: z.string(),
  customerName: z.string(),
  branch: z.string(),
  model: z.string(),
  variant: z.string(),
  requestedColor: z.string(),
  bookingAgeDays: z.number().int().nonnegative(),
  priorityScore: z.number().min(0).max(100),
  suggestedVin: z.string(),
  yard: z.string(),
  etaDays: z.number().int().nonnegative(),
  confidence: z.number().min(0).max(1),
  rationale: z.string(),
});

export const aiChurnRiskSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  branch: z.string(),
  vehicle: z.string(),
  lastServiceDate: z.string(),
  daysSinceService: z.number().int().nonnegative(),
  riskScore: z.number().min(0).max(100),
  riskBand: z.enum(['medium', 'high', 'critical']),
  predictedReason: z.string(),
  nextBestAction: z.string(),
  owner: z.string(),
});

export const aiForecastPointSchema = z.object({
  period: z.string(),
  bookingsForecast: z.number().int().nonnegative(),
  bookingsActual: z.number().int().nonnegative().nullable(),
  deliveriesForecast: z.number().int().nonnegative(),
  deliveriesActual: z.number().int().nonnegative().nullable(),
});

export const aiAnomalyEventSchema = z.object({
  id: z.string(),
  detectedAt: z.string().datetime(),
  severity: z.enum(['medium', 'high', 'critical']),
  domain: z.string(),
  branch: z.string(),
  title: z.string(),
  metric: z.string(),
  expected: z.number(),
  observed: z.number(),
  status: z.enum(['open', 'triaged', 'monitoring']),
  owner: z.string(),
  explanation: z.string(),
});

export const aiCitationSchema = z.object({
  title: z.string(),
  source: z.string(),
  excerpt: z.string(),
  url: z.string(),
});

export const aiRagSampleSchema = z.object({
  id: z.string(),
  collection: z.string(),
  question: z.string(),
  answer: z.string(),
  confidence: z.number().min(0).max(1),
  citations: z.array(aiCitationSchema),
});

export const aiRecommendationSchema = z.object({
  id: z.string(),
  title: z.string(),
  domain: z.string(),
  branch: z.string(),
  priority: z.enum(['medium', 'high', 'critical']),
  impact: z.string(),
  effort: z.enum(['low', 'medium', 'high']),
  expectedValueInr: z.number().nonnegative(),
  action: z.string(),
  rationale: z.string(),
});

export const aiUsageCostDailySchema = z.object({
  date: z.string(),
  inferences: z.number().int().nonnegative(),
  ragQueries: z.number().int().nonnegative(),
  leadScores: z.number().int().nonnegative(),
  tokens: z.number().int().nonnegative(),
  costInr: z.number().nonnegative(),
});

export type AiLeadScore = z.infer<typeof aiLeadScoreSchema>;
export type AiAllocationSuggestion = z.infer<typeof aiAllocationSuggestionSchema>;
export type AiChurnRisk = z.infer<typeof aiChurnRiskSchema>;
export type AiForecastPoint = z.infer<typeof aiForecastPointSchema>;
export type AiAnomalyEvent = z.infer<typeof aiAnomalyEventSchema>;
export type AiCitation = z.infer<typeof aiCitationSchema>;
export type AiRagSample = z.infer<typeof aiRagSampleSchema>;
export type AiRecommendation = z.infer<typeof aiRecommendationSchema>;
export type AiUsageCostDaily = z.infer<typeof aiUsageCostDailySchema>;

export const leadScores = z.array(aiLeadScoreSchema).parse([
  {
    id: 'AIS-LEAD-1001',
    leadId: 'LEAD-2026-0719-118',
    customerName: 'Arun Devassy',
    branch: 'NEXA Kokkalai',
    source: 'Meta lead form',
    model: 'Grand Vitara',
    segment: 'Premium SUV upgrade',
    score: 91,
    scoreLift: 14.2,
    conversionProbability: 0.72,
    factors: ['Booked two test drives', 'Finance pre-approved', 'High Onam campaign engagement'],
    recommendedAction: 'Call within 2 hours with Alpha+ hybrid delivery window and exchange bonus.',
    owner: 'Anjana Bose',
    scoredAt: '2026-08-01T03:42:00.000Z',
  },
  {
    id: 'AIS-LEAD-1002',
    leadId: 'LEAD-2026-0721-207',
    customerName: 'Nisha Kareem',
    branch: 'ARENA Kochi',
    source: 'Google search',
    model: 'Fronx',
    segment: 'Compact SUV first buyer',
    score: 84,
    scoreLift: 11.6,
    conversionProbability: 0.64,
    factors: ['Variant page revisits', 'EMI calculator usage', 'Same-day WhatsApp response'],
    recommendedAction: 'Share Delta+ AT EMI plan and lock Sunday test-drive slot.',
    owner: 'Vivek S',
    scoredAt: '2026-08-01T03:38:00.000Z',
  },
  {
    id: 'AIS-LEAD-1003',
    leadId: 'LEAD-2026-0728-044',
    customerName: 'Joseph Mathew',
    branch: 'BRD Motors Calicut',
    source: 'Event registration',
    model: 'Jimny',
    segment: 'Lifestyle SUV conquest',
    score: 79,
    scoreLift: 9.8,
    conversionProbability: 0.58,
    factors: ['Trail event attendance', 'Accessory enquiry', 'Competitor SUV ownership'],
    recommendedAction: 'Offer trail recap video and accessory bundle quote before Monday.',
    owner: 'Rahul Nair',
    scoredAt: '2026-08-01T03:31:00.000Z',
  },
  {
    id: 'AIS-LEAD-1004',
    leadId: 'LEAD-2026-0730-062',
    customerName: 'Meera Krishnan',
    branch: 'ARENA Palakkad',
    source: 'Campus activation',
    model: 'Baleno',
    segment: 'First car finance',
    score: 76,
    scoreLift: 8.9,
    conversionProbability: 0.53,
    factors: ['Salary account verified', 'Campus finance mela visit', 'Swift vs Baleno comparison'],
    recommendedAction: 'Send Baleno Zeta AMT approval checklist and family test-drive invite.',
    owner: 'Divya Menon',
    scoredAt: '2026-08-01T03:26:00.000Z',
  },
]) satisfies readonly AiLeadScore[];

export const allocationSuggestions = z.array(aiAllocationSuggestionSchema).parse([
  {
    id: 'AIA-ALLOC-5001',
    bookingId: 'BKG-2026-0820',
    customerName: 'Sreedevi Menon',
    branch: 'NEXA Kokkalai',
    model: 'Grand Vitara',
    variant: 'Alpha+ Hybrid CVT',
    requestedColor: 'Nexa Blue',
    bookingAgeDays: 16,
    priorityScore: 94,
    suggestedVin: 'MBJGVHYB26THR4108',
    yard: 'Koratty central stockyard',
    etaDays: 2,
    confidence: 0.91,
    rationale: 'Exact color match with pending finance clearance and high Onam delivery commitment.',
  },
  {
    id: 'AIA-ALLOC-5002',
    bookingId: 'BKG-2026-0844',
    customerName: 'Faisal Rahman',
    branch: 'ARENA Kochi',
    model: 'Fronx',
    variant: 'Delta+ AGS',
    requestedColor: 'Earthen Brown',
    bookingAgeDays: 11,
    priorityScore: 87,
    suggestedVin: 'MBJFRXAGS26KOC7782',
    yard: 'Kochi PDI bay',
    etaDays: 1,
    confidence: 0.86,
    rationale: 'Variant and city match; accessory fitment can complete before promised delivery slot.',
  },
  {
    id: 'AIA-ALLOC-5003',
    bookingId: 'BKG-2026-0871',
    customerName: 'Rohan Suresh',
    branch: 'BRD Motors Calicut',
    model: 'Jimny',
    variant: 'Alpha AT Dual Tone',
    requestedColor: 'Kinetic Yellow',
    bookingAgeDays: 24,
    priorityScore: 83,
    suggestedVin: 'MBJJIMAT26CLT1184',
    yard: 'Calicut display yard',
    etaDays: 0,
    confidence: 0.82,
    rationale: 'Aged booking with available demo-to-retail eligible stock after inspection release.',
  },
]) satisfies readonly AiAllocationSuggestion[];

export const churnRisks = z.array(aiChurnRiskSchema).parse([
  {
    id: 'AIC-CHURN-3001',
    customerId: 'CUS-10248',
    customerName: 'Lakshmi Narayanan',
    branch: 'NEXA Kokkalai',
    vehicle: 'XL6 Alpha AT',
    lastServiceDate: '2025-10-16',
    daysSinceService: 289,
    riskScore: 88,
    riskBand: 'critical',
    predictedReason: 'Skipped 20k service and recent negative PSF sentiment after pickup delay.',
    nextBestAction: 'Service manager apology call with pickup-drop and free AC disinfectant.',
    owner: 'Manu Varghese',
  },
  {
    id: 'AIC-CHURN-3002',
    customerId: 'CUS-10811',
    customerName: 'Dr. Priya Nambiar',
    branch: 'ARENA Kochi',
    vehicle: 'Brezza ZXi+',
    lastServiceDate: '2026-01-08',
    daysSinceService: 205,
    riskScore: 74,
    riskBand: 'high',
    predictedReason: 'Insurance renewal moved outside dealer channel and low WhatsApp engagement.',
    nextBestAction: 'Offer renewal comparison plus loyalty service coupon before policy expiry.',
    owner: 'Asha Raj',
  },
  {
    id: 'AIC-CHURN-3003',
    customerId: 'CUS-11024',
    customerName: 'Midhun R',
    branch: 'BRD Motors Calicut',
    vehicle: 'Swift ZXi AMT',
    lastServiceDate: '2026-02-02',
    daysSinceService: 180,
    riskScore: 66,
    riskBand: 'medium',
    predictedReason: 'Missed service reminder twice and opened accessory complaint.',
    nextBestAction: 'Advisor WhatsApp with complaint closure proof and express service slot.',
    owner: 'Sameer P',
  },
]) satisfies readonly AiChurnRisk[];

export const forecastPoints = z.array(aiForecastPointSchema).parse([
  { period: '2026-07-01', bookingsForecast: 86, bookingsActual: 82, deliveriesForecast: 74, deliveriesActual: 71 },
  { period: '2026-07-08', bookingsForecast: 92, bookingsActual: 95, deliveriesForecast: 80, deliveriesActual: 78 },
  { period: '2026-07-15', bookingsForecast: 101, bookingsActual: 108, deliveriesForecast: 88, deliveriesActual: 90 },
  { period: '2026-07-22', bookingsForecast: 117, bookingsActual: 121, deliveriesForecast: 96, deliveriesActual: 100 },
  { period: '2026-07-29', bookingsForecast: 128, bookingsActual: 132, deliveriesForecast: 108, deliveriesActual: 111 },
  { period: '2026-08-05', bookingsForecast: 141, bookingsActual: null, deliveriesForecast: 121, deliveriesActual: null },
  { period: '2026-08-12', bookingsForecast: 154, bookingsActual: null, deliveriesForecast: 136, deliveriesActual: null },
  { period: '2026-08-19', bookingsForecast: 169, bookingsActual: null, deliveriesForecast: 149, deliveriesActual: null },
]) satisfies readonly AiForecastPoint[];

export const anomalies = z.array(aiAnomalyEventSchema).parse([
  {
    id: 'AIE-ANOM-9001',
    detectedAt: '2026-08-01T02:58:00.000Z',
    severity: 'critical',
    domain: 'Sales',
    branch: 'NEXA Kokkalai',
    title: 'Grand Vitara finance approval drop',
    metric: 'Finance approval rate',
    expected: 72,
    observed: 48,
    status: 'open',
    owner: 'Regional sales ops',
    explanation: 'High-value hybrid bookings are waiting on two lender queues beyond normal SLA.',
  },
  {
    id: 'AIE-ANOM-9002',
    detectedAt: '2026-08-01T02:21:00.000Z',
    severity: 'high',
    domain: 'Marketing',
    branch: 'ARENA Palakkad',
    title: 'Campus campaign CPL spike',
    metric: 'Cost per lead',
    expected: 620,
    observed: 980,
    status: 'triaged',
    owner: 'Marketing desk',
    explanation: 'Paid retargeting continued after campus lead cap was met; organic conversion remains normal.',
  },
  {
    id: 'AIE-ANOM-9003',
    detectedAt: '2026-08-01T01:49:00.000Z',
    severity: 'medium',
    domain: 'Workshop',
    branch: 'BRD Motors Calicut',
    title: 'Repeat repair cluster on Swift AC jobs',
    metric: 'Repeat repair percentage',
    expected: 4,
    observed: 11,
    status: 'monitoring',
    owner: 'Workshop QA',
    explanation: 'Five repeat visits share compressor supplier batch and technician handoff pattern.',
  },
]) satisfies readonly AiAnomalyEvent[];

export const ragSamples = z.array(aiRagSampleSchema).parse([
  {
    id: 'AIR-RAG-7001',
    collection: 'sales-playbook',
    question: 'Which Onam actions should the Grand Vitara team prioritize today?',
    answer:
      'Prioritize finance SLA recovery for Grand Vitara hybrid bookings, then call the top-scored leads with confirmed Alpha+ delivery windows. The campaign and allocation data show high intent but a finance approval bottleneck in NEXA Kokkalai.',
    confidence: 0.89,
    citations: [
      {
        title: 'Onam Hybrid Upgrade Drive brief',
        source: 'Marketing campaign plan',
        excerpt: 'Move Grand Vitara and Invicto hybrid enquiries into test drives before Onam.',
        url: '/marketing/campaigns/MKT-2026-ONAM-HYB',
      },
      {
        title: 'Grand Vitara finance approval drop',
        source: 'AI anomaly event AIE-ANOM-9001',
        excerpt: 'Finance approval rate observed at 48 versus 72 expected.',
        url: '/ai/anomalies',
      },
      {
        title: 'Allocation suggestion for BKG-2026-0820',
        source: 'AI allocation engine',
        excerpt: 'Exact color match with pending finance clearance and high Onam delivery commitment.',
        url: '/ai/allocation',
      },
    ],
  },
  {
    id: 'AIR-RAG-7002',
    collection: 'customer-retention',
    question: 'Which churn-risk customers need a manager intervention?',
    answer:
      'Start with Lakshmi Narayanan because the risk is critical and combines a skipped service with negative PSF sentiment. Dr. Priya Nambiar needs a renewal-led retention call before her policy expires.',
    confidence: 0.86,
    citations: [
      {
        title: 'Critical churn risk CUS-10248',
        source: 'AI churn model',
        excerpt: 'Skipped 20k service and recent negative PSF sentiment after pickup delay.',
        url: '/ai/churn',
      },
      {
        title: 'High churn risk CUS-10811',
        source: 'AI churn model',
        excerpt: 'Insurance renewal moved outside dealer channel and low WhatsApp engagement.',
        url: '/ai/churn',
      },
    ],
  },
]) satisfies readonly AiRagSample[];

export const recommendations = z.array(aiRecommendationSchema).parse([
  {
    id: 'AIR-NBA-2001',
    title: 'Create a two-hour finance war room',
    domain: 'Sales',
    branch: 'NEXA Kokkalai',
    priority: 'critical',
    impact: 'Recover 18 high-intent hybrid bookings before Onam delivery cut-off.',
    effort: 'medium',
    expectedValueInr: 28400000,
    action: 'Assign one F&I owner to lender callbacks and unblock documents for Grand Vitara bookings.',
    rationale: 'Anomaly detection and allocation readiness both point to finance SLA as the highest-value constraint.',
  },
  {
    id: 'AIR-NBA-2002',
    title: 'Pause low-yield campus retargeting',
    domain: 'Marketing',
    branch: 'ARENA Palakkad',
    priority: 'high',
    impact: 'Reduce CPL by roughly 22% while preserving follow-up volume.',
    effort: 'low',
    expectedValueInr: 168000,
    action: 'Cap paid retargeting and move budget to WhatsApp nurture for finance-approved Baleno leads.',
    rationale: 'Lead cap is already met and the CPL anomaly is spend-led, not conversion-led.',
  },
  {
    id: 'AIR-NBA-2003',
    title: 'Launch churn save calls for skipped services',
    domain: 'Customer care',
    branch: 'Group',
    priority: 'high',
    impact: 'Protect service retention and insurance renewal revenue for at-risk owners.',
    effort: 'medium',
    expectedValueInr: 920000,
    action: 'Route critical and high churn risks to service managers with pickup-drop offers.',
    rationale: 'The risk model shows recoverable service dissatisfaction with clear next best actions.',
  },
]) satisfies readonly AiRecommendation[];

export const usageCostDaily = z.array(aiUsageCostDailySchema).parse([
  { date: '2026-07-26', inferences: 18420, ragQueries: 186, leadScores: 4480, tokens: 1240000, costInr: 7120 },
  { date: '2026-07-27', inferences: 20310, ragQueries: 214, leadScores: 4920, tokens: 1394000, costInr: 8060 },
  { date: '2026-07-28', inferences: 22180, ragQueries: 241, leadScores: 5110, tokens: 1482000, costInr: 8740 },
  { date: '2026-07-29', inferences: 23890, ragQueries: 266, leadScores: 5360, tokens: 1576000, costInr: 9325 },
  { date: '2026-07-30', inferences: 25140, ragQueries: 284, leadScores: 5580, tokens: 1662000, costInr: 9875 },
  { date: '2026-07-31', inferences: 26770, ragQueries: 303, leadScores: 5890, tokens: 1748000, costInr: 10340 },
  { date: '2026-08-01', inferences: 29480, ragQueries: 337, leadScores: 6240, tokens: 1912000, costInr: 11280 },
]) satisfies readonly AiUsageCostDaily[];

export const aiKpis = [
  {
    label: 'Inferences today',
    value: usageCostDaily.at(-1)?.inferences ?? 0,
    delta: '+10.1% vs yesterday',
  },
  {
    label: 'Avg lead score lift',
    value: Number((leadScores.reduce((sum, lead) => sum + lead.scoreLift, 0) / leadScores.length).toFixed(1)),
    suffix: ' pts',
    delta: 'Model lift on hot leads',
  },
  {
    label: 'Anomalies open',
    value: anomalies.filter((anomaly) => anomaly.status === 'open').length,
    delta: `${anomalies.length} total watched events`,
  },
  {
    label: 'AI cost INR',
    value: usageCostDaily.at(-1)?.costInr ?? 0,
    delta: 'Daily run-rate',
  },
] as const;
