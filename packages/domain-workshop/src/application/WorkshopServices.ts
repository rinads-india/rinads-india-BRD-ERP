import type { AggregateId, Uuid } from '@brd-one/shared';
import { createUuid, EVENT_NAMES } from '@brd-one/shared';

import type { DomainEntity } from '../domain/models.js';
import type {
  AmcRepository,
  AppointmentRepository,
  DomainEventPublisher,
  JobCardRepository,
  PartsIssueRepository,
  QualityInspectionRepository,
  ServiceContext,
  TechnicianRepository,
  WarrantyClaimRepository,
  WorkshopDeliveryRepository,
  WorkshopInvoiceRepository,
} from '../domain/ports.js';
import {
  type AmcContractCreateInput,
  amcContractCreateSchema,
  type AppointmentCreateInput,
  appointmentCreateSchema,
  type JobCardCloseInput,
  jobCardCloseSchema,
  type JobCardOpenInput,
  jobCardOpenSchema,
  type PartsIssueInput,
  partsIssueSchema,
  type QualityInspectionCompleteInput,
  qualityInspectionCompleteSchema,
  type TechnicianAssignInput,
  technicianAssignSchema,
  type WarrantyClaimSubmitInput,
  warrantyClaimSubmitSchema,
  type WorkshopDeliveryCompleteInput,
  workshopDeliveryCompleteSchema,
  type WorkshopInvoiceGenerateInput,
  workshopInvoiceGenerateSchema,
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

export class AppointmentService {
  constructor(
    private readonly repository: AppointmentRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async create(context: ServiceContext, input: AppointmentCreateInput) {
    const parsed = appointmentCreateSchema.parse(input);
    const appointment = await this.repository.create(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'ServiceAppointment',
      appointment,
      EVENT_NAMES.SERVICE_APPOINTMENT_CREATED,
      { appointmentId: appointment.id, input: parsed },
    );
    return appointment;
  }
}

export class JobCardService {
  constructor(
    private readonly repository: JobCardRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async open(context: ServiceContext, input: JobCardOpenInput) {
    const parsed = jobCardOpenSchema.parse(input);
    const jobCard = await this.repository.open(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'JobCard',
      jobCard,
      EVENT_NAMES.JOB_CARD_OPENED,
      {
        jobCardId: jobCard.id,
        input: parsed,
      },
    );
    return jobCard;
  }

  async close(context: ServiceContext, input: JobCardCloseInput) {
    const parsed = jobCardCloseSchema.parse(input);
    const jobCard = await this.repository.close(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'JobCard',
      jobCard,
      EVENT_NAMES.JOB_CARD_CLOSED,
      {
        jobCardId: jobCard.id,
        input: parsed,
      },
    );
    if (parsed.serviceCompleted) {
      await publishDomainEvent(
        this.publisher,
        context,
        'JobCard',
        jobCard,
        EVENT_NAMES.SERVICE_COMPLETED,
        {
          jobCardId: jobCard.id,
          closedAt: parsed.closedAt,
        },
      );
    }
    return jobCard;
  }
}

export class TechnicianService {
  constructor(
    private readonly repository: TechnicianRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async assign(context: ServiceContext, input: TechnicianAssignInput) {
    const parsed = technicianAssignSchema.parse(input);
    const technician = await this.repository.assign(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'TechnicianAssignment',
      technician,
      'TechnicianAssigned',
      {
        technicianId: technician.id,
        input: parsed,
      },
    );
    return technician;
  }
}

export class PartsIssueService {
  constructor(
    private readonly repository: PartsIssueRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async issue(context: ServiceContext, input: PartsIssueInput) {
    const parsed = partsIssueSchema.parse(input);
    const issue = await this.repository.issue(context, parsed);
    await publishDomainEvent(this.publisher, context, 'PartsIssue', issue, 'WorkshopPartsIssued', {
      partsIssueId: issue.id,
      input: parsed,
    });
    return issue;
  }
}

export class WarrantyClaimService {
  constructor(
    private readonly repository: WarrantyClaimRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async submit(context: ServiceContext, input: WarrantyClaimSubmitInput) {
    const parsed = warrantyClaimSubmitSchema.parse(input);
    const claim = await this.repository.submit(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'WarrantyClaim',
      claim,
      EVENT_NAMES.WARRANTY_CLAIM_SUBMITTED,
      { warrantyClaimId: claim.id, input: parsed },
    );
    return claim;
  }
}

export class AmcService {
  constructor(
    private readonly repository: AmcRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async createContract(context: ServiceContext, input: AmcContractCreateInput) {
    const parsed = amcContractCreateSchema.parse(input);
    const contract = await this.repository.createContract(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'AmcContract',
      contract,
      'AmcContractCreated',
      {
        amcContractId: contract.id,
        input: parsed,
      },
    );
    return contract;
  }
}

export class QualityInspectionService {
  constructor(
    private readonly repository: QualityInspectionRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async complete(context: ServiceContext, input: QualityInspectionCompleteInput) {
    const parsed = qualityInspectionCompleteSchema.parse(input);
    const inspection = await this.repository.complete(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'QualityInspection',
      inspection,
      'QualityInspectionCompleted',
      {
        qualityInspectionId: inspection.id,
        input: parsed,
      },
    );
    return inspection;
  }
}

export class WorkshopInvoiceService {
  constructor(
    private readonly repository: WorkshopInvoiceRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async generate(context: ServiceContext, input: WorkshopInvoiceGenerateInput) {
    const parsed = workshopInvoiceGenerateSchema.parse(input);
    const invoice = await this.repository.generate(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'WorkshopInvoice',
      invoice,
      EVENT_NAMES.WORKSHOP_INVOICE_GENERATED,
      { workshopInvoiceId: invoice.id, input: parsed },
    );
    return invoice;
  }
}

export class WorkshopDeliveryService {
  constructor(
    private readonly repository: WorkshopDeliveryRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async complete(context: ServiceContext, input: WorkshopDeliveryCompleteInput) {
    const parsed = workshopDeliveryCompleteSchema.parse(input);
    const delivery = await this.repository.complete(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'WorkshopDelivery',
      delivery,
      'WorkshopDeliveryCompleted',
      {
        workshopDeliveryId: delivery.id,
        input: parsed,
      },
    );
    return delivery;
  }
}
