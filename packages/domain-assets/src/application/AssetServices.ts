import type { AggregateId, Uuid } from '@brd-one/shared';
import { createUuid } from '@brd-one/shared';

import { ASSET_EVENTS, type AssetEventName, type DomainEntity } from '../domain/models.js';
import type {
  AssetInsuranceRepository,
  AssetTransferRepository,
  DemoFleetRepository,
  DomainEventPublisher,
  FacilityRepository,
  FixedAssetRepository,
  ItAssetRepository,
  ServiceContext,
} from '../domain/ports.js';
import {
  type AssetDisposalCreateInput,
  assetDisposalCreateSchema,
  type AssetInsurancePolicyCreateInput,
  assetInsurancePolicyCreateSchema,
  type AssetTransferCreateInput,
  assetTransferCreateSchema,
  type DemoVehicleAssignInput,
  demoVehicleAssignSchema,
  type FacilityTicketCreateInput,
  facilityTicketCreateSchema,
  type FixedAssetRegisterInput,
  fixedAssetRegisterSchema,
  type ItAssetAssignInput,
  itAssetAssignSchema,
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
  eventName: AssetEventName,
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

export class FixedAssetService {
  constructor(
    private readonly repository: FixedAssetRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async register(context: ServiceContext, input: FixedAssetRegisterInput) {
    const parsed = fixedAssetRegisterSchema.parse(input);
    const asset = await this.repository.register(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'FixedAsset',
      asset,
      ASSET_EVENTS.AssetRegistered,
      {
        assetId: asset.id,
        input: parsed,
      },
    );
    return asset;
  }
}

export class DemoFleetService {
  constructor(
    private readonly repository: DemoFleetRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async assign(context: ServiceContext, input: DemoVehicleAssignInput) {
    const parsed = demoVehicleAssignSchema.parse(input);
    const assignment = await this.repository.assign(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'DemoVehicleAssignment',
      assignment,
      ASSET_EVENTS.DemoVehicleAssigned,
      { assignmentId: assignment.id, input: parsed },
    );
    return assignment;
  }
}

export class FacilityService {
  constructor(
    private readonly repository: FacilityRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async createTicket(context: ServiceContext, input: FacilityTicketCreateInput) {
    const parsed = facilityTicketCreateSchema.parse(input);
    return this.repository.createTicket(context, parsed);
  }
}

export class ItAssetService {
  constructor(
    private readonly repository: ItAssetRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async assign(context: ServiceContext, input: ItAssetAssignInput) {
    const parsed = itAssetAssignSchema.parse(input);
    return this.repository.assign(context, parsed);
  }
}

export class AssetInsuranceService {
  constructor(
    private readonly repository: AssetInsuranceRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async createPolicy(context: ServiceContext, input: AssetInsurancePolicyCreateInput) {
    const parsed = assetInsurancePolicyCreateSchema.parse(input);
    return this.repository.createPolicy(context, parsed);
  }
}

export class AssetTransferService {
  constructor(
    private readonly repository: AssetTransferRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async transfer(context: ServiceContext, input: AssetTransferCreateInput) {
    const parsed = assetTransferCreateSchema.parse(input);
    const transfer = await this.repository.transfer(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'AssetTransfer',
      transfer,
      ASSET_EVENTS.AssetTransferred,
      {
        transferId: transfer.id,
        input: parsed,
      },
    );
    return transfer;
  }

  async dispose(context: ServiceContext, input: AssetDisposalCreateInput) {
    const parsed = assetDisposalCreateSchema.parse(input);
    const disposal = await this.repository.dispose(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'AssetDisposal',
      disposal,
      ASSET_EVENTS.AssetDisposed,
      {
        disposalId: disposal.id,
        input: parsed,
      },
    );
    return disposal;
  }
}
