import type { AggregateId, Uuid } from '@brd-one/shared';
import { createUuid, EVENT_NAMES } from '@brd-one/shared';

import type { DomainEntity } from '../domain/models.js';
import type {
  AttributionRepository,
  CampaignRepository,
  ContentRepository,
  DomainEventPublisher,
  EventMarketingRepository,
  LandingPageRepository,
  ServiceContext,
} from '../domain/ports.js';
import {
  type CampaignLaunchInput,
  campaignLaunchSchema,
  type ContentPublishInput,
  contentPublishSchema,
  type LandingPagePublishInput,
  landingPagePublishSchema,
  type LeadAttributeInput,
  leadAttributeSchema,
  type MarketingEventCompleteInput,
  marketingEventCompleteSchema,
} from './schemas.js';

const eventPayload = (value: unknown): unknown => {
  if (typeof value === 'bigint') return value.toString();
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(eventPayload);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [key, eventPayload(nestedValue)]),
    );
  }
  return value;
};

const publishDomainEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: ServiceContext,
  aggregateType: string,
  entity: DomainEntity,
  eventName: string,
  payload: Record<string, unknown>,
): Promise<void> => {
  if (!publisher) return;

  await publisher.publish({
    eventId: createUuid(),
    eventName,
    aggregateType,
    aggregateId: entity.id as Uuid as AggregateId,
    tenantId: context.tenantId,
    branchId: context.branchId ?? null,
    occurredAt: new Date(),
    actorId: context.actorId ?? null,
    correlationId: context.correlationId ?? createUuid(),
    causationId: null,
    payload: eventPayload(payload) as Record<string, unknown>,
    schemaVersion: 1,
  });
};

export class CampaignService {
  constructor(
    private readonly repository: CampaignRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async launch(context: ServiceContext, input: CampaignLaunchInput) {
    const parsed = campaignLaunchSchema.parse(input);
    const campaign = await this.repository.launch(context, parsed);
    await publishDomainEvent(this.publisher, context, 'Campaign', campaign, EVENT_NAMES.CAMPAIGN_LAUNCHED, {
      campaignId: campaign.id,
      input: parsed,
    });
    return campaign;
  }
}

export class LandingPageService {
  constructor(
    private readonly repository: LandingPageRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async publish(context: ServiceContext, input: LandingPagePublishInput) {
    const parsed = landingPagePublishSchema.parse(input);
    const page = await this.repository.publish(context, parsed);
    await publishDomainEvent(this.publisher, context, 'LandingPage', page, 'LandingPagePublished', {
      landingPageId: page.id,
      input: parsed,
    });
    return page;
  }
}

export class EventMarketingService {
  constructor(
    private readonly repository: EventMarketingRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async complete(context: ServiceContext, input: MarketingEventCompleteInput) {
    const parsed = marketingEventCompleteSchema.parse(input);
    const event = await this.repository.complete(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'MarketingEvent',
      event,
      EVENT_NAMES.MARKETING_EVENT_COMPLETED,
      { marketingEventId: event.id, input: parsed },
    );
    return event;
  }
}

export class AttributionService {
  constructor(
    private readonly repository: AttributionRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async attributeLead(context: ServiceContext, input: LeadAttributeInput) {
    const parsed = leadAttributeSchema.parse(input);
    const attribution = await this.repository.attributeLead(context, parsed);
    await publishDomainEvent(this.publisher, context, 'LeadAttribution', attribution, EVENT_NAMES.LEAD_ATTRIBUTED, {
      attributionId: attribution.id,
      input: parsed,
    });
    return attribution;
  }
}

export class ContentService {
  constructor(
    private readonly repository: ContentRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async publish(context: ServiceContext, input: ContentPublishInput) {
    const parsed = contentPublishSchema.parse(input);
    const content = await this.repository.publish(context, parsed);
    await publishDomainEvent(this.publisher, context, 'ContentPiece', content, 'ContentPublished', {
      contentPieceId: content.id,
      input: parsed,
    });
    return content;
  }
}
