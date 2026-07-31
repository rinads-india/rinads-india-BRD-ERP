import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, LenderEntity, LoanApplicationEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, LenderRepository, LoanApplicationRepository } from "../domain/ports.js";
import { LendercreateInput, lenderCreateSchema, LenderlistInput, lenderListSchema, LoanapplicationsubmitInput, loanapplicationSubmitSchema, LoanapplicationcibilcheckInput, loanapplicationCibilcheckSchema, LoanapplicationapproveInput, loanapplicationApproveSchema, LoanapplicationsanctionInput, loanapplicationSanctionSchema, LoanapplicationdisburseInput, loanapplicationDisburseSchema, LoanapplicationsettleInput, loanapplicationSettleSchema, LoanapplicationcommissionInput, loanapplicationCommissionSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class LenderService {
  constructor(private readonly repository: LenderRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: LendercreateInput): Promise<LenderEntity> {
    const parsed = lenderCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as LendercreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lender", result, "finance.lender.create", { input: parsed });
    return result;
  }
  async list(context: ServiceContext, input: LenderlistInput): Promise<readonly LenderEntity[]> {
    const parsed = lenderListSchema.parse(input);
     const command = parsed;
    const result = await this.repository.list(context, command as LenderlistInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lender", result, "finance.lender.list", { input: parsed });
    return result;
  }
}
export class LoanApplicationService {
  constructor(private readonly repository: LoanApplicationRepository, private readonly publisher?: DomainEventPublisher) {}
  async submit(context: ServiceContext, input: LoanapplicationsubmitInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationSubmitSchema.parse(input);
     const command = parsed;
    const result = await this.repository.submit(context, command as LoanapplicationsubmitInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.submit", { input: parsed });
    return result;
  }
  async cibilCheck(context: ServiceContext, input: LoanapplicationcibilcheckInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationCibilcheckSchema.parse(input);
     const command = parsed;
    const result = await this.repository.cibilCheck(context, command as LoanapplicationcibilcheckInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.cibil_check", { input: parsed });
    return result;
  }
  async approve(context: ServiceContext, input: LoanapplicationapproveInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationApproveSchema.parse(input);
     const command = parsed;
    const result = await this.repository.approve(context, command as LoanapplicationapproveInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.approve", { input: parsed });
    return result;
  }
  async sanction(context: ServiceContext, input: LoanapplicationsanctionInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationSanctionSchema.parse(input);
     const command = parsed;
    const result = await this.repository.sanction(context, command as LoanapplicationsanctionInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.sanction", { input: parsed });
    return result;
  }
  async disburse(context: ServiceContext, input: LoanapplicationdisburseInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationDisburseSchema.parse(input);
     const command = parsed;
    const result = await this.repository.disburse(context, command as LoanapplicationdisburseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.disburse", { input: parsed });
    return result;
  }
  async settle(context: ServiceContext, input: LoanapplicationsettleInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationSettleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.settle(context, command as LoanapplicationsettleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.settle", { input: parsed });
    return result;
  }
  async commission(context: ServiceContext, input: LoanapplicationcommissionInput): Promise<LoanApplicationEntity> {
    const parsed = loanapplicationCommissionSchema.parse(input);
     const command = parsed;
    const result = await this.repository.commission(context, command as LoanapplicationcommissionInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "LoanApplication", result, "finance.loan_application.commission", { input: parsed });
    return result;
  }
}
