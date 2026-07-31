import type { EventBus } from '@brd-one/events';
import type { TenantContext, UserId, Uuid } from '@brd-one/shared';

import type {
  CampaignLaunchInput,
  ContentPublishInput,
  LandingPagePublishInput,
  LeadAttributeInput,
  MarketingEventCompleteInput,
} from '../application/schemas.js';
import type {
  AttributionEntity,
  CampaignEntity,
  ContentEntity,
  LandingPageEntity,
  MarketingEventEntity,
} from './models.js';

export type DomainEventPublisher = Pick<EventBus, 'publish'>;
export type ServiceContext = TenantContext & {
  readonly actorId?: UserId;
  readonly correlationId?: Uuid;
};

export interface CampaignRepository {
  launch(context: ServiceContext, input: CampaignLaunchInput): Promise<CampaignEntity>;
}

export interface LandingPageRepository {
  publish(context: ServiceContext, input: LandingPagePublishInput): Promise<LandingPageEntity>;
}

export interface EventMarketingRepository {
  complete(context: ServiceContext, input: MarketingEventCompleteInput): Promise<MarketingEventEntity>;
}

export interface AttributionRepository {
  attributeLead(context: ServiceContext, input: LeadAttributeInput): Promise<AttributionEntity>;
}

export interface ContentRepository {
  publish(context: ServiceContext, input: ContentPublishInput): Promise<ContentEntity>;
}
