import { v5 as uuidv5 } from 'uuid';

import { db } from '../client.js';
import {
  adAccounts,
  adCampaigns,
  campaignAssets,
  campaignBudgets,
  campaignChannels,
  campaignKpis,
  campaigns,
  contentCalendars,
  contentPieces,
  costPerLeadDaily,
  emailCampaigns,
  emailTemplates,
  eventBudgets,
  eventLeads,
  eventVenues,
  landingPageForms,
  landingPageVersions,
  marketingBudgets,
  marketingEventRegistrations,
  marketingEvents,
  marketingLandingPages,
  roiReports,
  socialPosts,
  utmTemplates,
  whatsappTemplates,
} from '../schema/index.js';

const SEED_NAMESPACE = '7c8a16d0-3df2-5dc0-8f7f-4fcf7f58f6b9';
const id = (name: string) => uuidv5(`brd-one:${name}`, SEED_NAMESPACE);

const tenantId = id('tenant:brd-group');
const branchId = id('branch:thrissur');
const dealerPrincipalUserId = id('user:dealer-principal');
const salesManagerUserId = id('user:sales-manager');
const salesConsultantUserId = id('user:sales-consultant');
const campaignId = id('marketing:campaign:nexa-grand-vitara-onam');
const campaignBudgetId = id('marketing:campaign-budget:nexa-grand-vitara-onam');
const landingPageId = id('marketing:landing-page:grand-vitara-onam');
const landingPageVersionId = id('marketing:landing-page-version:grand-vitara-onam:v1');
const landingPageFormId = id('marketing:landing-page-form:grand-vitara-onam');
const marketingEventId = id('marketing:event:nexa-onam-experience');
const adAccountId = id('marketing:ad-account:meta-brd-nexa');
const adCampaignId = id('marketing:ad-campaign:meta-grand-vitara-onam');
const contentPieceId = id('marketing:content:grand-vitara-onam-reel');
const emailTemplateId = id('marketing:email-template:onam-offer');
const marketingBudgetId = id('marketing:budget:fy27-nexa');

export async function seedMarketingData() {
  await db.insert(campaigns).values({
    id: campaignId,
    tenantId,
    branchId,
    campaignCode: 'MKT-TSR-ONAM-2026',
    campaignName: 'BRD NEXA Grand Vitara Onam Drive',
    campaignType: 'festival_retail',
    objective: 'lead_generation',
    brandCode: 'MSIL',
    channelCode: 'NEXA',
    modelFamily: 'Grand Vitara',
    targetSegment: 'Kerala premium SUV intenders',
    ownerUserId: salesManagerUserId,
    costCenterCode: 'MKT-NEXA-TSR',
    startsOn: '2026-08-01',
    endsOn: '2026-09-15',
    plannedBudget: '850000.00',
    expectedLeads: 450,
    expectedBookings: 45,
    creativeBrief: 'Festival SUV campaign focused on strong hybrid efficiency and NEXA premium ownership.',
    status: 'launched',
  }).onConflictDoNothing();

  await db.insert(campaignBudgets).values({
    id: campaignBudgetId,
    tenantId,
    branchId,
    campaignId,
    budgetCode: 'MKT-BUD-ONAM-2026',
    fiscalYear: 'FY2026-27',
    budgetHead: 'digital_and_events',
    approvedAmount: '850000.00',
    committedAmount: '640000.00',
    spentAmount: '275000.00',
    accrualAmount: '50000.00',
    approvedBy: dealerPrincipalUserId,
    approvedAt: new Date('2026-07-20T04:30:00.000Z'),
    status: 'approved',
  }).onConflictDoNothing();

  await db.insert(campaignChannels).values([
    {
      id: id('marketing:campaign-channel:meta'),
      tenantId,
      branchId,
      campaignId,
      channelType: 'digital_ads',
      channelName: 'Meta Lead Ads',
      providerName: 'Meta',
      plannedSpend: '250000.00',
      actualSpend: '95000.00',
      plannedLeads: 180,
      actualLeads: 72,
      launchAt: new Date('2026-08-01T03:30:00.000Z'),
      status: 'live',
    },
    {
      id: id('marketing:campaign-channel:event'),
      tenantId,
      branchId,
      campaignId,
      channelType: 'event',
      channelName: 'NEXA Onam Experience',
      providerName: 'BRD Events Team',
      plannedSpend: '350000.00',
      actualSpend: '150000.00',
      plannedLeads: 160,
      actualLeads: 94,
      launchAt: new Date('2026-08-18T04:30:00.000Z'),
      status: 'completed',
    },
  ]).onConflictDoNothing();

  await db.insert(campaignAssets).values({
    id: id('marketing:campaign-asset:onam-hero'),
    tenantId,
    branchId,
    campaignId,
    assetCode: 'AST-GV-ONAM-HERO',
    assetName: 'Grand Vitara Onam Hero Creative',
    assetType: 'image',
    languageCode: 'en-IN',
    publicUrl: 'https://assets.brdgroup.in/nexa/onam-grand-vitara-hero.jpg',
    validFrom: '2026-08-01',
    validTo: '2026-09-15',
    isOemApproved: true,
    status: 'approved',
  }).onConflictDoNothing();

  await db.insert(campaignKpis).values({
    id: id('marketing:campaign-kpi:onam:2026-08-20'),
    tenantId,
    branchId,
    campaignId,
    kpiDate: '2026-08-20',
    impressions: 185000,
    clicks: 4200,
    leads: 166,
    qualifiedLeads: 112,
    enquiries: 78,
    testDrives: 26,
    bookings: 9,
    retailDeliveries: 0,
    spendAmount: '245000.00',
    revenueAttributed: '0.00',
    status: 'final',
  }).onConflictDoNothing();

  await db.insert(marketingLandingPages).values({
    id: landingPageId,
    tenantId,
    branchId,
    pageCode: 'LP-GV-ONAM',
    pageName: 'Grand Vitara Onam Offer Landing Page',
    campaignId,
    pageType: 'model_campaign',
    slug: 'grand-vitara-onam-drive',
    canonicalUrl: 'https://nexa.brdgroup.in/grand-vitara-onam-drive',
    primaryModelCode: 'GRAND-VITARA',
    ownerUserId: salesManagerUserId,
    publishedVersionId: landingPageVersionId,
    publishedAt: new Date('2026-08-01T03:45:00.000Z'),
    status: 'published',
  }).onConflictDoNothing();

  await db.insert(landingPageVersions).values({
    id: landingPageVersionId,
    tenantId,
    branchId,
    landingPageId,
    versionNumber: 1,
    versionLabel: 'Onam launch',
    headline: 'Celebrate Onam with the Grand Vitara Strong Hybrid',
    subheadline: 'Book a NEXA showroom experience at BRD Thrissur.',
    pageSchema: { sections: ['hero', 'offers', 'features', 'lead_form'] },
    seoMetadata: { title: 'Grand Vitara Onam Drive | BRD NEXA Thrissur' },
    approvedBy: dealerPrincipalUserId,
    approvedAt: new Date('2026-07-31T10:30:00.000Z'),
    status: 'published',
  }).onConflictDoNothing();

  await db.insert(landingPageForms).values({
    id: landingPageFormId,
    tenantId,
    branchId,
    landingPageId,
    formCode: 'FORM-GV-ONAM-LEAD',
    formName: 'Grand Vitara Onam enquiry',
    formPurpose: 'lead_capture',
    leadSourceCode: 'NEXA-WEBSITE',
    requiresOtpVerification: true,
    consentTextVersion: 'BRD-CONSENT-2026-01',
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(marketingEvents).values({
    id: marketingEventId,
    tenantId,
    branchId,
    eventCode: 'EVT-NEXA-ONAM-2026',
    eventName: 'NEXA Onam Experience at Lulu Mall Thrissur',
    eventType: 'mall_display',
    campaignId,
    city: 'Thrissur',
    startsAt: new Date('2026-08-18T04:30:00.000Z'),
    endsAt: new Date('2026-08-20T15:30:00.000Z'),
    expectedFootfall: 2500,
    expectedLeads: 160,
    eventManagerId: salesManagerUserId,
    status: 'completed',
  }).onConflictDoNothing();

  await db.insert(eventVenues).values({
    id: id('marketing:event-venue:lulu-thrissur'),
    tenantId,
    branchId,
    marketingEventId,
    venueCode: 'VEN-LULU-TSR',
    venueName: 'Lulu Mall Thrissur Atrium',
    venueType: 'mall_atrium',
    addressLine1: 'Lulu Mall, Puzhakkal',
    city: 'Thrissur',
    pincode: '680553',
    contactName: 'Mall Events Desk',
    contactPhone: '+914872321111',
    capacity: 4000,
    rentalAmount: '180000.00',
    status: 'completed',
  }).onConflictDoNothing();

  await db.insert(eventBudgets).values({
    id: id('marketing:event-budget:lulu-thrissur'),
    tenantId,
    branchId,
    marketingEventId,
    budgetLineCode: 'EVT-BUD-LULU-STALL',
    budgetCategory: 'venue_and_stall',
    plannedAmount: '350000.00',
    approvedAmount: '350000.00',
    committedAmount: '320000.00',
    spentAmount: '150000.00',
    vendorName: 'Thrissur Event Fabricators',
    approvedBy: dealerPrincipalUserId,
    status: 'approved',
  }).onConflictDoNothing();

  await db.insert(marketingEventRegistrations).values({
    id: id('marketing:event-registration:anjali-menon'),
    tenantId,
    branchId,
    marketingEventId,
    registrationNumber: 'REG-EVT-ONAM-0001',
    customerName: 'Anjali Menon',
    mobileNumber: '+919876543213',
    email: 'anjali.menon@example.com',
    city: 'Thrissur',
    interestedModelCode: 'GRAND-VITARA',
    attendeeType: 'prospect',
    registeredAt: new Date('2026-08-18T05:00:00.000Z'),
    consentCaptured: true,
    status: 'checked_in',
  }).onConflictDoNothing();

  await db.insert(eventLeads).values({
    id: id('marketing:event-lead:anjali-menon'),
    tenantId,
    branchId,
    marketingEventId,
    leadId: id('lead:thrissur-grand-vitara'),
    eventRegistrationId: id('marketing:event-registration:anjali-menon'),
    leadCaptureNumber: 'ELD-ONAM-0001',
    customerName: 'Anjali Menon',
    mobileNumber: '+919876543213',
    interestedModelCode: 'GRAND-VITARA',
    buyingTimeline: 'this_month',
    assignedTo: salesConsultantUserId,
    leadScore: 92,
    capturedAt: new Date('2026-08-18T06:15:00.000Z'),
    status: 'converted_to_enquiry',
  }).onConflictDoNothing();

  await db.insert(adAccounts).values({
    id: adAccountId,
    tenantId,
    branchId,
    accountCode: 'META-BRD-NEXA',
    platform: 'meta',
    platformAccountId: 'act_100200300',
    accountName: 'BRD NEXA Kerala',
    currencyCode: 'INR',
    ownerUserId: salesManagerUserId,
    lastSyncedAt: new Date('2026-08-20T18:00:00.000Z'),
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(adCampaigns).values({
    id: adCampaignId,
    tenantId,
    branchId,
    adAccountId,
    campaignId,
    platformCampaignId: 'meta-gv-onam-2026',
    adCampaignName: 'Grand Vitara Onam Lead Ads',
    objective: 'lead_generation',
    dailyBudget: '12000.00',
    lifetimeBudget: '250000.00',
    startsAt: new Date('2026-08-01T03:30:00.000Z'),
    endsAt: new Date('2026-09-15T18:29:00.000Z'),
    platformStatus: 'active',
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(utmTemplates).values({
    id: id('marketing:utm-template:nexa-lead'),
    tenantId,
    branchId,
    templateCode: 'UTM-NEXA-LEAD',
    templateName: 'NEXA lead generation default',
    channelType: 'digital_ads',
    sourcePattern: '{platform}',
    mediumPattern: 'paid_social',
    campaignPattern: '{campaign_code}',
    contentPattern: '{creative_code}',
    landingPageId,
    isDefault: true,
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(contentPieces).values({
    id: contentPieceId,
    tenantId,
    branchId,
    contentCode: 'CNT-GV-ONAM-REEL',
    title: 'Grand Vitara Onam showroom reel',
    contentType: 'short_video',
    modelCode: 'GRAND-VITARA',
    ownerUserId: salesManagerUserId,
    bodyMarkdown: 'Showcase BRD NEXA delivery bay, Onam decor, and Grand Vitara hybrid highlights.',
    status: 'approved',
  }).onConflictDoNothing();

  await db.insert(contentCalendars).values({
    id: id('marketing:content-calendar:august-2026'),
    tenantId,
    branchId,
    calendarCode: 'CAL-NEXA-AUG-2026',
    calendarName: 'NEXA August 2026 content calendar',
    fiscalYear: 'FY2026-27',
    monthCode: '2026-08',
    channelType: 'social',
    ownerUserId: salesManagerUserId,
    plannedPosts: 18,
    publishedPosts: 7,
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(socialPosts).values({
    id: id('marketing:social-post:gv-onam-reel'),
    tenantId,
    branchId,
    contentPieceId,
    postCode: 'SOC-GV-ONAM-REEL',
    platform: 'instagram',
    postCaption: 'This Onam, experience strong hybrid luxury at BRD NEXA Thrissur.',
    destinationUrl: 'https://nexa.brdgroup.in/grand-vitara-onam-drive',
    scheduledAt: new Date('2026-08-05T06:00:00.000Z'),
    publishedAt: new Date('2026-08-05T06:00:00.000Z'),
    publishedBy: salesManagerUserId,
    status: 'published',
  }).onConflictDoNothing();

  await db.insert(emailTemplates).values({
    id: emailTemplateId,
    tenantId,
    branchId,
    templateCode: 'EMAIL-GV-ONAM',
    templateName: 'Grand Vitara Onam invite',
    templateType: 'campaign',
    subjectLine: 'Your BRD NEXA Onam Grand Vitara invite',
    htmlBody: '<p>Book your Grand Vitara experience at BRD NEXA Thrissur.</p>',
    senderEmail: 'nexa.thrissur@brdgroup.in',
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(emailCampaigns).values({
    id: id('marketing:email-campaign:gv-onam'),
    tenantId,
    branchId,
    campaignId,
    emailTemplateId,
    emailCampaignCode: 'EC-GV-ONAM',
    emailCampaignName: 'Grand Vitara Onam CRM nurture',
    scheduledAt: new Date('2026-08-06T04:30:00.000Z'),
    sentAt: new Date('2026-08-06T04:35:00.000Z'),
    targetCount: 1200,
    sentCount: 1188,
    status: 'sent',
  }).onConflictDoNothing();

  await db.insert(whatsappTemplates).values({
    id: id('marketing:whatsapp-template:test-drive-reminder'),
    tenantId,
    branchId,
    templateCode: 'WA-NEXA-TD-REMINDER',
    providerTemplateId: 'brd_nexa_td_reminder_v1',
    templateName: 'NEXA test drive reminder',
    category: 'marketing',
    languageCode: 'en',
    bodyText: 'Reminder: Your BRD NEXA test drive is scheduled. Reply 1 to confirm.',
    buttonConfig: { buttons: ['Confirm', 'Reschedule'] },
    approvedAt: new Date('2026-07-15T08:30:00.000Z'),
    status: 'approved',
  }).onConflictDoNothing();

  await db.insert(costPerLeadDaily).values({
    id: id('marketing:cpl:2026-08-20:meta'),
    tenantId,
    branchId,
    metricDate: '2026-08-20',
    campaignId,
    channelType: 'digital_ads',
    sourceName: 'Meta',
    spendAmount: '95000.00',
    leadCount: 72,
    qualifiedLeadCount: 48,
    cplAmount: '1319.44',
    qualifiedCplAmount: '1979.17',
    status: 'final',
  }).onConflictDoNothing();

  await db.insert(marketingBudgets).values({
    id: marketingBudgetId,
    tenantId,
    branchId,
    budgetCode: 'MKT-FY27-NEXA-TSR',
    budgetName: 'FY27 BRD NEXA Thrissur Marketing Budget',
    fiscalYear: 'FY2026-27',
    ownerUserId: salesManagerUserId,
    departmentId: id('department:sales'),
    approvedAmount: '4200000.00',
    committedAmount: '1250000.00',
    spentAmount: '640000.00',
    oemCoopEligibleAmount: '1600000.00',
    status: 'active',
  }).onConflictDoNothing();

  await db.insert(roiReports).values({
    id: id('marketing:roi-report:onam-mid-campaign'),
    tenantId,
    branchId,
    reportCode: 'ROI-GV-ONAM-MID',
    reportName: 'Grand Vitara Onam mid-campaign ROI',
    reportPeriodFrom: '2026-08-01',
    reportPeriodTo: '2026-08-20',
    totalSpend: '395000.00',
    attributedRevenue: '2020500.00',
    attributedGrossMargin: '146000.00',
    totalLeads: 166,
    totalBookings: 9,
    totalDeliveries: 0,
    roiPercent: '36.96',
    generatedBy: salesManagerUserId,
    generatedAt: new Date('2026-08-21T04:30:00.000Z'),
    status: 'generated',
  }).onConflictDoNothing();
}
