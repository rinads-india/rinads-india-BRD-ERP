import type { BranchId, TenantId, Uuid } from '@brd-one/shared';

export type DomainEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type AssetEntity = DomainEntity & {
  readonly status: string;
  readonly code: string | null;
  readonly attributes: Record<string, unknown>;
};

export type FixedAssetEntity = AssetEntity & {
  readonly assetNumber: string;
  readonly assetName: string;
};

export type DemoVehicleAssignmentEntity = AssetEntity & {
  readonly demoVehicleId: Uuid;
  readonly assignedToUserId: Uuid;
};

export type FacilityTicketEntity = AssetEntity & {
  readonly ticketNumber: string;
};

export type ItAssetAssignmentEntity = AssetEntity & {
  readonly itAssetId: Uuid;
  readonly assignedToUserId: Uuid;
};

export type AssetInsurancePolicyEntity = AssetEntity & {
  readonly policyNumber: string;
};

export type AssetTransferEntity = AssetEntity & {
  readonly transferNumber: string;
};

export type AssetDisposalEntity = AssetEntity & {
  readonly disposalNumber: string;
};

export const ASSET_EVENTS = {
  AssetRegistered: 'AssetRegistered',
  DemoVehicleAssigned: 'DemoVehicleAssigned',
  AssetTransferred: 'AssetTransferred',
  AssetDisposed: 'AssetDisposed',
} as const;

export type AssetEventName = (typeof ASSET_EVENTS)[keyof typeof ASSET_EVENTS];
