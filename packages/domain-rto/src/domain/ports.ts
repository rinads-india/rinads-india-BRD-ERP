import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { RegistrationEntity, HsrpEntity, HypothecationEntity, FastagEntity, RcTransferEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { RegistrationsubmitInput, RegistrationupdatestatusInput, HsrporderInput, HsrpfitInput, HypothecationcreateInput, HypothecationupdatestatusInput, FastagissueInput, FastagactivateInput, RctransferinitiateInput, RctransferupdatestatusInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface RegistrationRepository {
  submit(context: ServiceContext, input: RegistrationsubmitInput): Promise<RegistrationEntity>;
  updateStatus(context: ServiceContext, input: RegistrationupdatestatusInput): Promise<RegistrationEntity>;
}
export interface HsrpRepository {
  order(context: ServiceContext, input: HsrporderInput): Promise<HsrpEntity>;
  fit(context: ServiceContext, input: HsrpfitInput): Promise<HsrpEntity>;
}
export interface HypothecationRepository {
  create(context: ServiceContext, input: HypothecationcreateInput): Promise<HypothecationEntity>;
  updateStatus(context: ServiceContext, input: HypothecationupdatestatusInput): Promise<HypothecationEntity>;
}
export interface FastagRepository {
  issue(context: ServiceContext, input: FastagissueInput): Promise<FastagEntity>;
  activate(context: ServiceContext, input: FastagactivateInput): Promise<FastagEntity>;
}
export interface RcTransferRepository {
  initiate(context: ServiceContext, input: RctransferinitiateInput): Promise<RcTransferEntity>;
  updateStatus(context: ServiceContext, input: RctransferupdatestatusInput): Promise<RcTransferEntity>;
}
