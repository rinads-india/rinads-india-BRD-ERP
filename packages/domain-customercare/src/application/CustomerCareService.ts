import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, PsfEntity, NpsEntity, ComplaintEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, PsfRepository, NpsRepository, ComplaintRepository } from "../domain/ports.js";
import { PsfscheduleInput, psfScheduleSchema, PsfcompleteInput, psfCompleteSchema, NpsrecordInput, npsRecordSchema, ComplaintraiseInput, complaintRaiseSchema, ComplaintescalateInput, complaintEscalateSchema, ComplaintresolveInput, complaintResolveSchema, ComplaintcloseInput, complaintCloseSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class PsfService {
  constructor(private readonly repository: PsfRepository, private readonly publisher?: DomainEventPublisher) {}
  async schedule(context: ServiceContext, input: PsfscheduleInput): Promise<PsfEntity> {
    const parsed = psfScheduleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.schedule(context, command as PsfscheduleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Psf", result, "customercare.psf.schedule", { input: parsed });
    return result;
  }
  async complete(context: ServiceContext, input: PsfcompleteInput): Promise<PsfEntity> {
    const parsed = psfCompleteSchema.parse(input);
     const command = parsed;
    const result = await this.repository.complete(context, command as PsfcompleteInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Psf", result, "customercare.psf.complete", { input: parsed });
    return result;
  }
}
export class NpsService {
  constructor(private readonly repository: NpsRepository, private readonly publisher?: DomainEventPublisher) {}
  async record(context: ServiceContext, input: NpsrecordInput): Promise<NpsEntity> {
    const parsed = npsRecordSchema.parse(input);
     const command = parsed;
    const result = await this.repository.record(context, command as NpsrecordInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Nps", result, "customercare.nps.record", { input: parsed });
    return result;
  }
}
export class ComplaintService {
  constructor(private readonly repository: ComplaintRepository, private readonly publisher?: DomainEventPublisher) {}
  async raise(context: ServiceContext, input: ComplaintraiseInput): Promise<ComplaintEntity> {
    const parsed = complaintRaiseSchema.parse(input);
     const slaDueAt = new Date(parsed.raisedAt.getTime() + (parsed.severity === "critical" ? 4 : parsed.severity === "high" ? 8 : parsed.severity === "medium" ? 24 : 72) * 3600000); const command = { ...parsed, slaDueAt };
    const result = await this.repository.raise(context, command as ComplaintraiseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Complaint", result, "customercare.complaint.raise", { input: parsed });
    return result;
  }
  async escalate(context: ServiceContext, input: ComplaintescalateInput): Promise<ComplaintEntity> {
    const parsed = complaintEscalateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.escalate(context, command as ComplaintescalateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Complaint", result, "customercare.complaint.escalate", { input: parsed });
    return result;
  }
  async resolve(context: ServiceContext, input: ComplaintresolveInput): Promise<ComplaintEntity> {
    const parsed = complaintResolveSchema.parse(input);
     const command = parsed;
    const result = await this.repository.resolve(context, command as ComplaintresolveInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Complaint", result, "customercare.complaint.resolve", { input: parsed });
    return result;
  }
  async close(context: ServiceContext, input: ComplaintcloseInput): Promise<ComplaintEntity> {
    const parsed = complaintCloseSchema.parse(input);
     const command = parsed;
    const result = await this.repository.close(context, command as ComplaintcloseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Complaint", result, "customercare.complaint.close", { input: parsed });
    return result;
  }
}
