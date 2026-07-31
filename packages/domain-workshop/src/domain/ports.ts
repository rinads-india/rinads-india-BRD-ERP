import type { EventBus } from '@brd-one/events';
import type { TenantContext, UserId, Uuid } from '@brd-one/shared';

import type {
  AmcContractCreateInput,
  AppointmentCreateInput,
  JobCardCloseInput,
  JobCardOpenInput,
  PartsIssueInput,
  QualityInspectionCompleteInput,
  TechnicianAssignInput,
  WarrantyClaimSubmitInput,
  WorkshopDeliveryCompleteInput,
  WorkshopInvoiceGenerateInput,
} from '../application/schemas.js';
import type {
  AmcContractEntity,
  JobCardEntity,
  PartsIssueEntity,
  QualityInspectionEntity,
  ServiceAppointmentEntity,
  TechnicianEntity,
  WarrantyClaimEntity,
  WorkshopDeliveryEntity,
  WorkshopInvoiceEntity,
} from './models.js';

export type DomainEventPublisher = Pick<EventBus, 'publish'>;
export type ServiceContext = TenantContext & {
  readonly actorId?: UserId;
  readonly correlationId?: Uuid;
};

export interface AppointmentRepository {
  create(context: ServiceContext, input: AppointmentCreateInput): Promise<ServiceAppointmentEntity>;
}

export interface JobCardRepository {
  open(context: ServiceContext, input: JobCardOpenInput): Promise<JobCardEntity>;
  close(context: ServiceContext, input: JobCardCloseInput): Promise<JobCardEntity>;
}

export interface TechnicianRepository {
  assign(context: ServiceContext, input: TechnicianAssignInput): Promise<TechnicianEntity>;
}

export interface PartsIssueRepository {
  issue(context: ServiceContext, input: PartsIssueInput): Promise<PartsIssueEntity>;
}

export interface WarrantyClaimRepository {
  submit(context: ServiceContext, input: WarrantyClaimSubmitInput): Promise<WarrantyClaimEntity>;
}

export interface AmcRepository {
  createContract(
    context: ServiceContext,
    input: AmcContractCreateInput,
  ): Promise<AmcContractEntity>;
}

export interface QualityInspectionRepository {
  complete(
    context: ServiceContext,
    input: QualityInspectionCompleteInput,
  ): Promise<QualityInspectionEntity>;
}

export interface WorkshopInvoiceRepository {
  generate(
    context: ServiceContext,
    input: WorkshopInvoiceGenerateInput,
  ): Promise<WorkshopInvoiceEntity>;
}

export interface WorkshopDeliveryRepository {
  complete(
    context: ServiceContext,
    input: WorkshopDeliveryCompleteInput,
  ): Promise<WorkshopDeliveryEntity>;
}
