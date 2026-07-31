import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { QuoteEntity, PolicyEntity, ClaimEntity, RenewalEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { QuotecreateInput, QuoteacceptInput, PolicyissueInput, PolicycancelInput, ClaimraiseInput, ClaimupdatestatusInput, RenewalscheduleInput, RenewalmarkInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface QuoteRepository {
  create(context: ServiceContext, input: QuotecreateInput): Promise<QuoteEntity>;
  accept(context: ServiceContext, input: QuoteacceptInput): Promise<QuoteEntity>;
}
export interface PolicyRepository {
  issue(context: ServiceContext, input: PolicyissueInput): Promise<PolicyEntity>;
  cancel(context: ServiceContext, input: PolicycancelInput): Promise<PolicyEntity>;
}
export interface ClaimRepository {
  raise(context: ServiceContext, input: ClaimraiseInput): Promise<ClaimEntity>;
  updateStatus(context: ServiceContext, input: ClaimupdatestatusInput): Promise<ClaimEntity>;
}
export interface RenewalRepository {
  schedule(context: ServiceContext, input: RenewalscheduleInput): Promise<RenewalEntity>;
  mark(context: ServiceContext, input: RenewalmarkInput): Promise<RenewalEntity>;
}
