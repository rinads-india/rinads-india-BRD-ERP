import type { EventBus } from '@brd-one/events';
import type { TenantContext, UserId, Uuid } from '@brd-one/shared';

import type {
  AssetDisposalCreateInput,
  AssetInsurancePolicyCreateInput,
  AssetTransferCreateInput,
  DemoVehicleAssignInput,
  FacilityTicketCreateInput,
  FixedAssetRegisterInput,
  ItAssetAssignInput,
} from '../application/schemas.js';
import type {
  AssetDisposalEntity,
  AssetInsurancePolicyEntity,
  AssetTransferEntity,
  DemoVehicleAssignmentEntity,
  FacilityTicketEntity,
  FixedAssetEntity,
  ItAssetAssignmentEntity,
} from './models.js';

export type DomainEventPublisher = Pick<EventBus, 'publish'>;
export type ServiceContext = TenantContext & {
  readonly actorId?: UserId;
  readonly correlationId?: Uuid;
};

export interface FixedAssetRepository {
  register(context: ServiceContext, input: FixedAssetRegisterInput): Promise<FixedAssetEntity>;
}

export interface DemoFleetRepository {
  assign(
    context: ServiceContext,
    input: DemoVehicleAssignInput,
  ): Promise<DemoVehicleAssignmentEntity>;
}

export interface FacilityRepository {
  createTicket(
    context: ServiceContext,
    input: FacilityTicketCreateInput,
  ): Promise<FacilityTicketEntity>;
}

export interface ItAssetRepository {
  assign(context: ServiceContext, input: ItAssetAssignInput): Promise<ItAssetAssignmentEntity>;
}

export interface AssetInsuranceRepository {
  createPolicy(
    context: ServiceContext,
    input: AssetInsurancePolicyCreateInput,
  ): Promise<AssetInsurancePolicyEntity>;
}

export interface AssetTransferRepository {
  transfer(context: ServiceContext, input: AssetTransferCreateInput): Promise<AssetTransferEntity>;
  dispose(context: ServiceContext, input: AssetDisposalCreateInput): Promise<AssetDisposalEntity>;
}
