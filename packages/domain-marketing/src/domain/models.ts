import type { BranchId, TenantId, Uuid } from '@brd-one/shared';

export type DomainEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type CampaignEntity = DomainEntity & {
  readonly campaignCode: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type LandingPageEntity = DomainEntity & {
  readonly pageCode: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type MarketingEventEntity = DomainEntity & {
  readonly eventCode: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type AttributionEntity = DomainEntity & {
  readonly leadId: Uuid;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type ContentEntity = DomainEntity & {
  readonly contentCode: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};
