import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { PsfEntity, NpsEntity, ComplaintEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { PsfscheduleInput, PsfcompleteInput, NpsrecordInput, ComplaintraiseInput, ComplaintescalateInput, ComplaintresolveInput, ComplaintcloseInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface PsfRepository {
  schedule(context: ServiceContext, input: PsfscheduleInput): Promise<PsfEntity>;
  complete(context: ServiceContext, input: PsfcompleteInput): Promise<PsfEntity>;
}
export interface NpsRepository {
  record(context: ServiceContext, input: NpsrecordInput): Promise<NpsEntity>;
}
export interface ComplaintRepository {
  raise(context: ServiceContext, input: ComplaintraiseInput): Promise<ComplaintEntity>;
  escalate(context: ServiceContext, input: ComplaintescalateInput): Promise<ComplaintEntity>;
  resolve(context: ServiceContext, input: ComplaintresolveInput): Promise<ComplaintEntity>;
  close(context: ServiceContext, input: ComplaintcloseInput): Promise<ComplaintEntity>;
}
