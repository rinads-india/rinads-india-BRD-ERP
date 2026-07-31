import { inrMoneySchema, userIdSchema, uuidSchema } from '@brd-one/shared';
import { z } from 'zod';

const metadataSchema = z.record(z.string(), z.unknown()).default({});
const moneyPaiseSchema = inrMoneySchema.transform((money) => money.paise);
const campaignChannelSchema = z.enum(['digital_ads', 'social', 'email', 'sms', 'whatsapp', 'event', 'outdoor', 'showroom']);

export const campaignLaunchSchema = z.object({
  campaignId: uuidSchema,
  campaignCode: z.string().trim().min(1).max(64),
  campaignName: z.string().trim().min(2).max(180),
  objective: z.enum(['lead_generation', 'booking_push', 'retail_conversion', 'brand_awareness', 'service_retention']),
  channels: z.array(campaignChannelSchema).min(1),
  plannedBudgetPaise: moneyPaiseSchema,
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  launchedBy: userIdSchema,
  metadata: metadataSchema,
});
export type CampaignLaunchInput = z.infer<typeof campaignLaunchSchema>;

export const landingPagePublishSchema = z.object({
  landingPageId: uuidSchema,
  pageCode: z.string().trim().min(1).max(64),
  versionId: uuidSchema,
  slug: z.string().trim().min(1).max(160),
  canonicalUrl: z.string().trim().url(),
  publishedBy: userIdSchema,
  publishedAt: z.coerce.date().default(() => new Date()),
  metadata: metadataSchema,
});
export type LandingPagePublishInput = z.infer<typeof landingPagePublishSchema>;

export const marketingEventCompleteSchema = z.object({
  marketingEventId: uuidSchema,
  eventCode: z.string().trim().min(1).max(64),
  completedAt: z.coerce.date().default(() => new Date()),
  actualFootfall: z.number().int().nonnegative(),
  leadsCaptured: z.number().int().nonnegative(),
  bookingsCreated: z.number().int().nonnegative().default(0),
  completedBy: userIdSchema,
  summary: z.string().trim().min(1).max(2000),
  metadata: metadataSchema,
});
export type MarketingEventCompleteInput = z.infer<typeof marketingEventCompleteSchema>;

export const leadAttributeSchema = z.object({
  leadId: uuidSchema,
  attributionModelId: uuidSchema,
  campaignId: uuidSchema.optional(),
  touchpointId: uuidSchema.optional(),
  channelType: campaignChannelSchema,
  attributionWeight: z.number().min(0).max(1),
  attributedAt: z.coerce.date().default(() => new Date()),
  attributedBy: userIdSchema.optional(),
  metadata: metadataSchema,
});
export type LeadAttributeInput = z.infer<typeof leadAttributeSchema>;

export const contentPublishSchema = z.object({
  contentPieceId: uuidSchema,
  contentCode: z.string().trim().min(1).max(64),
  channelType: campaignChannelSchema,
  destination: z.string().trim().min(1).max(240),
  publishedBy: userIdSchema,
  publishedAt: z.coerce.date().default(() => new Date()),
  metadata: metadataSchema,
});
export type ContentPublishInput = z.infer<typeof contentPublishSchema>;
