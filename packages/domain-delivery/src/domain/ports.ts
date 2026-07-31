import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { DeliveryPlanEntity, DeliveryAppointmentEntity, HandoverEntity, GatePassEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { DeliveryplancreateInput, DeliveryplanmarkreadyInput, DeliveryappointmentscheduleInput, DeliveryappointmentcompleteInput, HandovercompleteInput, GatepassissueInput, GatepassuseInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface DeliveryPlanRepository {
  create(context: ServiceContext, input: DeliveryplancreateInput): Promise<DeliveryPlanEntity>;
  markReady(context: ServiceContext, input: DeliveryplanmarkreadyInput): Promise<DeliveryPlanEntity>;
}
export interface DeliveryAppointmentRepository {
  schedule(context: ServiceContext, input: DeliveryappointmentscheduleInput): Promise<DeliveryAppointmentEntity>;
  complete(context: ServiceContext, input: DeliveryappointmentcompleteInput): Promise<DeliveryAppointmentEntity>;
}
export interface HandoverRepository {
  complete(context: ServiceContext, input: HandovercompleteInput): Promise<HandoverEntity>;
}
export interface GatePassRepository {
  issue(context: ServiceContext, input: GatepassissueInput): Promise<GatePassEntity>;
  use(context: ServiceContext, input: GatepassuseInput): Promise<GatePassEntity>;
}
