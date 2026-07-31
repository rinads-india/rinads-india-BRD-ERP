import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, RegistrationEntity, HsrpEntity, HypothecationEntity, FastagEntity, RcTransferEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, RegistrationRepository, HsrpRepository, HypothecationRepository, FastagRepository, RcTransferRepository } from "../domain/ports.js";
import { RegistrationsubmitInput, registrationSubmitSchema, RegistrationupdatestatusInput, registrationUpdatestatusSchema, HsrporderInput, hsrpOrderSchema, HsrpfitInput, hsrpFitSchema, HypothecationcreateInput, hypothecationCreateSchema, HypothecationupdatestatusInput, hypothecationUpdatestatusSchema, FastagissueInput, fastagIssueSchema, FastagactivateInput, fastagActivateSchema, RctransferinitiateInput, rctransferInitiateSchema, RctransferupdatestatusInput, rctransferUpdatestatusSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class RegistrationService {
  constructor(private readonly repository: RegistrationRepository, private readonly publisher?: DomainEventPublisher) {}
  async submit(context: ServiceContext, input: RegistrationsubmitInput): Promise<RegistrationEntity> {
    const parsed = registrationSubmitSchema.parse(input);
     const command = parsed;
    const result = await this.repository.submit(context, command as RegistrationsubmitInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Registration", result, "rto.registration.submit", { input: parsed });
    return result;
  }
  async updateStatus(context: ServiceContext, input: RegistrationupdatestatusInput): Promise<RegistrationEntity> {
    const parsed = registrationUpdatestatusSchema.parse(input);
     const command = parsed;
    const result = await this.repository.updateStatus(context, command as RegistrationupdatestatusInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Registration", result, "rto.registration.update_status", { input: parsed });
    return result;
  }
}
export class HsrpService {
  constructor(private readonly repository: HsrpRepository, private readonly publisher?: DomainEventPublisher) {}
  async order(context: ServiceContext, input: HsrporderInput): Promise<HsrpEntity> {
    const parsed = hsrpOrderSchema.parse(input);
     const command = parsed;
    const result = await this.repository.order(context, command as HsrporderInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Hsrp", result, "rto.hsrp.order", { input: parsed });
    return result;
  }
  async fit(context: ServiceContext, input: HsrpfitInput): Promise<HsrpEntity> {
    const parsed = hsrpFitSchema.parse(input);
     const command = parsed;
    const result = await this.repository.fit(context, command as HsrpfitInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Hsrp", result, "rto.hsrp.fit", { input: parsed });
    return result;
  }
}
export class HypothecationService {
  constructor(private readonly repository: HypothecationRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: HypothecationcreateInput): Promise<HypothecationEntity> {
    const parsed = hypothecationCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as HypothecationcreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Hypothecation", result, "rto.hypothecation.create", { input: parsed });
    return result;
  }
  async updateStatus(context: ServiceContext, input: HypothecationupdatestatusInput): Promise<HypothecationEntity> {
    const parsed = hypothecationUpdatestatusSchema.parse(input);
     const command = parsed;
    const result = await this.repository.updateStatus(context, command as HypothecationupdatestatusInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Hypothecation", result, "rto.hypothecation.update_status", { input: parsed });
    return result;
  }
}
export class FastagService {
  constructor(private readonly repository: FastagRepository, private readonly publisher?: DomainEventPublisher) {}
  async issue(context: ServiceContext, input: FastagissueInput): Promise<FastagEntity> {
    const parsed = fastagIssueSchema.parse(input);
     const command = parsed;
    const result = await this.repository.issue(context, command as FastagissueInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Fastag", result, "rto.fastag.issue", { input: parsed });
    return result;
  }
  async activate(context: ServiceContext, input: FastagactivateInput): Promise<FastagEntity> {
    const parsed = fastagActivateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.activate(context, command as FastagactivateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Fastag", result, "rto.fastag.activate", { input: parsed });
    return result;
  }
}
export class RcTransferService {
  constructor(private readonly repository: RcTransferRepository, private readonly publisher?: DomainEventPublisher) {}
  async initiate(context: ServiceContext, input: RctransferinitiateInput): Promise<RcTransferEntity> {
    const parsed = rctransferInitiateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.initiate(context, command as RctransferinitiateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "RcTransfer", result, "rto.rc_transfer.initiate", { input: parsed });
    return result;
  }
  async updateStatus(context: ServiceContext, input: RctransferupdatestatusInput): Promise<RcTransferEntity> {
    const parsed = rctransferUpdatestatusSchema.parse(input);
     const command = parsed;
    const result = await this.repository.updateStatus(context, command as RctransferupdatestatusInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "RcTransfer", result, "rto.rc_transfer.update_status", { input: parsed });
    return result;
  }
}
