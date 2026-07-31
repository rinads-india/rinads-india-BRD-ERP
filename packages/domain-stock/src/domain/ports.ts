import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { CatalogEntity, VehicleInventoryEntity, AllocationEntity, TransitEntity, PdiEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { CatalogupsertInput, CataloglistactiveInput, VehicleinventoryreceivestockInput, VehicleinventorymoveyardInput, VehicleinventoryrecorddamageInput, VehicleinventoryagingreportInput, AllocationrequestallocationInput, AllocationallocatevinInput, AllocationblockInput, AllocationreleaseInput, AllocationsuggestpriorityInput, TransitcreateInput, TransitupdatestatusInput, PdistartInput, PdicompleteInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface CatalogRepository {
  upsert(context: ServiceContext, input: CatalogupsertInput): Promise<CatalogEntity>;
  listActive(context: ServiceContext, input: CataloglistactiveInput): Promise<readonly CatalogEntity[]>;
}
export interface VehicleInventoryRepository {
  receiveStock(context: ServiceContext, input: VehicleinventoryreceivestockInput): Promise<VehicleInventoryEntity>;
  moveYard(context: ServiceContext, input: VehicleinventorymoveyardInput): Promise<VehicleInventoryEntity>;
  recordDamage(context: ServiceContext, input: VehicleinventoryrecorddamageInput): Promise<VehicleInventoryEntity>;
  agingReport(context: ServiceContext, input: VehicleinventoryagingreportInput): Promise<AgingReport>;
}
export interface AllocationRepository {
  requestAllocation(context: ServiceContext, input: AllocationrequestallocationInput): Promise<AllocationEntity>;
  allocateVin(context: ServiceContext, input: AllocationallocatevinInput): Promise<AllocationEntity>;
  block(context: ServiceContext, input: AllocationblockInput): Promise<AllocationEntity>;
  release(context: ServiceContext, input: AllocationreleaseInput): Promise<AllocationEntity>;
  suggestPriority(context: ServiceContext, input: AllocationsuggestpriorityInput): Promise<readonly AllocationPrioritySuggestion[]>;
}
export interface TransitRepository {
  create(context: ServiceContext, input: TransitcreateInput): Promise<TransitEntity>;
  updateStatus(context: ServiceContext, input: TransitupdatestatusInput): Promise<TransitEntity>;
}
export interface PdiRepository {
  start(context: ServiceContext, input: PdistartInput): Promise<PdiEntity>;
  complete(context: ServiceContext, input: PdicompleteInput): Promise<PdiEntity>;
}
