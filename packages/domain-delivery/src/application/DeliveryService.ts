import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, DeliveryPlanEntity, DeliveryAppointmentEntity, HandoverEntity, GatePassEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, DeliveryPlanRepository, DeliveryAppointmentRepository, HandoverRepository, GatePassRepository } from "../domain/ports.js";
import { DeliveryplancreateInput, deliveryplanCreateSchema, DeliveryplanmarkreadyInput, deliveryplanMarkreadySchema, DeliveryappointmentscheduleInput, deliveryappointmentScheduleSchema, DeliveryappointmentcompleteInput, deliveryappointmentCompleteSchema, HandovercompleteInput, handoverCompleteSchema, GatepassissueInput, gatepassIssueSchema, GatepassuseInput, gatepassUseSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class DeliveryPlanService {
  constructor(private readonly repository: DeliveryPlanRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: DeliveryplancreateInput): Promise<DeliveryPlanEntity> {
    const parsed = deliveryplanCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as DeliveryplancreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "DeliveryPlan", result, "delivery.delivery_plan.create", { input: parsed });
    return result;
  }
  async markReady(context: ServiceContext, input: DeliveryplanmarkreadyInput): Promise<DeliveryPlanEntity> {
    const parsed = deliveryplanMarkreadySchema.parse(input);
     const command = parsed;
    const result = await this.repository.markReady(context, command as DeliveryplanmarkreadyInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "DeliveryPlan", result, "delivery.delivery_plan.mark_ready", { input: parsed });
    return result;
  }
}
export class DeliveryAppointmentService {
  constructor(private readonly repository: DeliveryAppointmentRepository, private readonly publisher?: DomainEventPublisher) {}
  async schedule(context: ServiceContext, input: DeliveryappointmentscheduleInput): Promise<DeliveryAppointmentEntity> {
    const parsed = deliveryappointmentScheduleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.schedule(context, command as DeliveryappointmentscheduleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "DeliveryAppointment", result, "delivery.delivery_appointment.schedule", { input: parsed });
    return result;
  }
  async complete(context: ServiceContext, input: DeliveryappointmentcompleteInput): Promise<DeliveryAppointmentEntity> {
    const parsed = deliveryappointmentCompleteSchema.parse(input);
     const command = parsed;
    const result = await this.repository.complete(context, command as DeliveryappointmentcompleteInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "DeliveryAppointment", result, "delivery.delivery_appointment.complete", { input: parsed });
    return result;
  }
}
export class HandoverService {
  constructor(private readonly repository: HandoverRepository, private readonly publisher?: DomainEventPublisher) {}
  async complete(context: ServiceContext, input: HandovercompleteInput): Promise<HandoverEntity> {
    const parsed = handoverCompleteSchema.parse(input);
     const command = parsed;
    const result = await this.repository.complete(context, command as HandovercompleteInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Handover", result, "delivery.handover.complete", { input: parsed });
    return result;
  }
}
export class GatePassService {
  constructor(private readonly repository: GatePassRepository, private readonly publisher?: DomainEventPublisher) {}
  async issue(context: ServiceContext, input: GatepassissueInput): Promise<GatePassEntity> {
    const parsed = gatepassIssueSchema.parse(input);
     const command = parsed;
    const result = await this.repository.issue(context, command as GatepassissueInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "GatePass", result, "delivery.gate_pass.issue", { input: parsed });
    return result;
  }
  async use(context: ServiceContext, input: GatepassuseInput): Promise<GatePassEntity> {
    const parsed = gatepassUseSchema.parse(input);
     const command = parsed;
    const result = await this.repository.use(context, command as GatepassuseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "GatePass", result, "delivery.gate_pass.use", { input: parsed });
    return result;
  }
}
