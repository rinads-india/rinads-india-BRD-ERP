import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { LenderEntity, LoanApplicationEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { LendercreateInput, LenderlistInput, LoanapplicationsubmitInput, LoanapplicationcibilcheckInput, LoanapplicationapproveInput, LoanapplicationsanctionInput, LoanapplicationdisburseInput, LoanapplicationsettleInput, LoanapplicationcommissionInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface LenderRepository {
  create(context: ServiceContext, input: LendercreateInput): Promise<LenderEntity>;
  list(context: ServiceContext, input: LenderlistInput): Promise<readonly LenderEntity[]>;
}
export interface LoanApplicationRepository {
  submit(context: ServiceContext, input: LoanapplicationsubmitInput): Promise<LoanApplicationEntity>;
  cibilCheck(context: ServiceContext, input: LoanapplicationcibilcheckInput): Promise<LoanApplicationEntity>;
  approve(context: ServiceContext, input: LoanapplicationapproveInput): Promise<LoanApplicationEntity>;
  sanction(context: ServiceContext, input: LoanapplicationsanctionInput): Promise<LoanApplicationEntity>;
  disburse(context: ServiceContext, input: LoanapplicationdisburseInput): Promise<LoanApplicationEntity>;
  settle(context: ServiceContext, input: LoanapplicationsettleInput): Promise<LoanApplicationEntity>;
  commission(context: ServiceContext, input: LoanapplicationcommissionInput): Promise<LoanApplicationEntity>;
}
