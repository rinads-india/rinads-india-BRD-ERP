import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, QuoteEntity, PolicyEntity, ClaimEntity, RenewalEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, QuoteRepository, PolicyRepository, ClaimRepository, RenewalRepository } from "../domain/ports.js";
import { QuotecreateInput, quoteCreateSchema, QuoteacceptInput, quoteAcceptSchema, PolicyissueInput, policyIssueSchema, PolicycancelInput, policyCancelSchema, ClaimraiseInput, claimRaiseSchema, ClaimupdatestatusInput, claimUpdatestatusSchema, RenewalscheduleInput, renewalScheduleSchema, RenewalmarkInput, renewalMarkSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class QuoteService {
  constructor(private readonly repository: QuoteRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: QuotecreateInput): Promise<QuoteEntity> {
    const parsed = quoteCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as QuotecreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Quote", result, "insurance.quote.create", { input: parsed });
    return result;
  }
  async accept(context: ServiceContext, input: QuoteacceptInput): Promise<QuoteEntity> {
    const parsed = quoteAcceptSchema.parse(input);
     const command = parsed;
    const result = await this.repository.accept(context, command as QuoteacceptInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Quote", result, "insurance.quote.accept", { input: parsed });
    return result;
  }
}
export class PolicyService {
  constructor(private readonly repository: PolicyRepository, private readonly publisher?: DomainEventPublisher) {}
  async issue(context: ServiceContext, input: PolicyissueInput): Promise<PolicyEntity> {
    const parsed = policyIssueSchema.parse(input);
     const command = parsed;
    const result = await this.repository.issue(context, command as PolicyissueInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Policy", result, "insurance.policy.issue", { input: parsed });
    return result;
  }
  async cancel(context: ServiceContext, input: PolicycancelInput): Promise<PolicyEntity> {
    const parsed = policyCancelSchema.parse(input);
     const command = parsed;
    const result = await this.repository.cancel(context, command as PolicycancelInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Policy", result, "insurance.policy.cancel", { input: parsed });
    return result;
  }
}
export class ClaimService {
  constructor(private readonly repository: ClaimRepository, private readonly publisher?: DomainEventPublisher) {}
  async raise(context: ServiceContext, input: ClaimraiseInput): Promise<ClaimEntity> {
    const parsed = claimRaiseSchema.parse(input);
     const command = parsed;
    const result = await this.repository.raise(context, command as ClaimraiseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Claim", result, "insurance.claim.raise", { input: parsed });
    return result;
  }
  async updateStatus(context: ServiceContext, input: ClaimupdatestatusInput): Promise<ClaimEntity> {
    const parsed = claimUpdatestatusSchema.parse(input);
     const command = parsed;
    const result = await this.repository.updateStatus(context, command as ClaimupdatestatusInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Claim", result, "insurance.claim.update_status", { input: parsed });
    return result;
  }
}
export class RenewalService {
  constructor(private readonly repository: RenewalRepository, private readonly publisher?: DomainEventPublisher) {}
  async schedule(context: ServiceContext, input: RenewalscheduleInput): Promise<RenewalEntity> {
    const parsed = renewalScheduleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.schedule(context, command as RenewalscheduleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Renewal", result, "insurance.renewal.schedule", { input: parsed });
    return result;
  }
  async mark(context: ServiceContext, input: RenewalmarkInput): Promise<RenewalEntity> {
    const parsed = renewalMarkSchema.parse(input);
     const command = parsed;
    const result = await this.repository.mark(context, command as RenewalmarkInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Renewal", result, "insurance.renewal.mark", { input: parsed });
    return result;
  }
}
