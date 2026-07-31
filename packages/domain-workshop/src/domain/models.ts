import type { BranchId, TenantId, Uuid } from '@brd-one/shared';

export type DomainEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type WorkshopEntity = DomainEntity & {
  readonly status: string;
  readonly code: string | null;
  readonly attributes: Record<string, unknown>;
};

export type ServiceAppointmentEntity = WorkshopEntity & {
  readonly appointmentNumber: string;
  readonly scheduledStartAt: Date;
};

export type JobCardEntity = WorkshopEntity & {
  readonly jobCardNumber: string;
  readonly registrationNumber: string;
};

export type TechnicianEntity = WorkshopEntity & {
  readonly employeeCode: string | null;
};

export type PartsIssueEntity = WorkshopEntity & {
  readonly issueNumber: string;
};

export type WarrantyClaimEntity = WorkshopEntity & {
  readonly claimNumber: string;
};

export type AmcContractEntity = WorkshopEntity & {
  readonly contractNumber: string;
};

export type QualityInspectionEntity = WorkshopEntity & {
  readonly inspectionNumber: string;
};

export type WorkshopInvoiceEntity = WorkshopEntity & {
  readonly invoiceNumber: string;
  readonly totalAmountPaise: bigint;
};

export type WorkshopDeliveryEntity = WorkshopEntity & {
  readonly deliveryNumber: string;
};
