import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, CatalogEntity, VehicleInventoryEntity, AllocationEntity, TransitEntity, PdiEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, CatalogRepository, VehicleInventoryRepository, AllocationRepository, TransitRepository, PdiRepository } from "../domain/ports.js";
import { CatalogupsertInput, catalogUpsertSchema, CataloglistactiveInput, catalogListactiveSchema, VehicleinventoryreceivestockInput, vehicleinventoryReceivestockSchema, VehicleinventorymoveyardInput, vehicleinventoryMoveyardSchema, VehicleinventoryrecorddamageInput, vehicleinventoryRecorddamageSchema, VehicleinventoryagingreportInput, vehicleinventoryAgingreportSchema, AllocationrequestallocationInput, allocationRequestallocationSchema, AllocationallocatevinInput, allocationAllocatevinSchema, AllocationblockInput, allocationBlockSchema, AllocationreleaseInput, allocationReleaseSchema, AllocationsuggestpriorityInput, allocationSuggestprioritySchema, TransitcreateInput, transitCreateSchema, TransitupdatestatusInput, transitUpdatestatusSchema, PdistartInput, pdiStartSchema, PdicompleteInput, pdiCompleteSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string | undefined; readonly customerCommittedDate?: Date | undefined }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class CatalogService {
  constructor(private readonly repository: CatalogRepository, private readonly publisher?: DomainEventPublisher) {}
  async upsert(context: ServiceContext, input: CatalogupsertInput): Promise<CatalogEntity> {
    const parsed = catalogUpsertSchema.parse(input);
     const command = parsed;
    const result = await this.repository.upsert(context, command as CatalogupsertInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Catalog", result, "stock.catalog.upsert", { input: parsed });
    return result;
  }
  async listActive(context: ServiceContext, input: CataloglistactiveInput): Promise<readonly CatalogEntity[]> {
    const parsed = catalogListactiveSchema.parse(input);
     const command = parsed;
    const result = await this.repository.listActive(context, command as CataloglistactiveInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Catalog", result, "stock.catalog.list_active", { input: parsed });
    return result;
  }
}
export class VehicleInventoryService {
  constructor(private readonly repository: VehicleInventoryRepository, private readonly publisher?: DomainEventPublisher) {}
  async receiveStock(context: ServiceContext, input: VehicleinventoryreceivestockInput): Promise<VehicleInventoryEntity> {
    const parsed = vehicleinventoryReceivestockSchema.parse(input);
     const command = parsed;
    const result = await this.repository.receiveStock(context, command as VehicleinventoryreceivestockInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "VehicleInventory", result, "stock.vehicle_inventory.receive_stock", { input: parsed });
    return result;
  }
  async moveYard(context: ServiceContext, input: VehicleinventorymoveyardInput): Promise<VehicleInventoryEntity> {
    const parsed = vehicleinventoryMoveyardSchema.parse(input);
     const command = parsed;
    const result = await this.repository.moveYard(context, command as VehicleinventorymoveyardInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "VehicleInventory", result, "stock.vehicle_inventory.move_yard", { input: parsed });
    return result;
  }
  async recordDamage(context: ServiceContext, input: VehicleinventoryrecorddamageInput): Promise<VehicleInventoryEntity> {
    const parsed = vehicleinventoryRecorddamageSchema.parse(input);
     const command = parsed;
    const result = await this.repository.recordDamage(context, command as VehicleinventoryrecorddamageInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "VehicleInventory", result, "stock.vehicle_inventory.record_damage", { input: parsed });
    return result;
  }
  async agingReport(context: ServiceContext, input: VehicleinventoryagingreportInput): Promise<AgingReport> {
    const parsed = vehicleinventoryAgingreportSchema.parse(input);
     const command = parsed;
    const result = await this.repository.agingReport(context, command as VehicleinventoryagingreportInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "VehicleInventory", result, "stock.vehicle_inventory.aging_report", { input: parsed });
    return result;
  }
}
export class AllocationService {
  constructor(private readonly repository: AllocationRepository, private readonly publisher?: DomainEventPublisher) {}
  async requestAllocation(context: ServiceContext, input: AllocationrequestallocationInput): Promise<AllocationEntity> {
    const parsed = allocationRequestallocationSchema.parse(input);
     const priorityScore = priorityFor(parsed); const command = { ...parsed, priorityScore };
    const result = await this.repository.requestAllocation(context, command as AllocationrequestallocationInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Allocation", result, "stock.allocation.request_allocation", { input: parsed });
    return result;
  }
  async allocateVin(context: ServiceContext, input: AllocationallocatevinInput): Promise<AllocationEntity> {
    const parsed = allocationAllocatevinSchema.parse(input);
     const command = parsed;
    const result = await this.repository.allocateVin(context, command as AllocationallocatevinInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Allocation", result, "stock.allocation.allocate_vin", { input: parsed });
    return result;
  }
  async block(context: ServiceContext, input: AllocationblockInput): Promise<AllocationEntity> {
    const parsed = allocationBlockSchema.parse(input);
     const command = parsed;
    const result = await this.repository.block(context, command as AllocationblockInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Allocation", result, "stock.allocation.block", { input: parsed });
    return result;
  }
  async release(context: ServiceContext, input: AllocationreleaseInput): Promise<AllocationEntity> {
    const parsed = allocationReleaseSchema.parse(input);
     const command = parsed;
    const result = await this.repository.release(context, command as AllocationreleaseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Allocation", result, "stock.allocation.release", { input: parsed });
    return result;
  }
  async suggestPriority(context: ServiceContext, input: AllocationsuggestpriorityInput): Promise<readonly AllocationPrioritySuggestion[]> {
    const parsed = allocationSuggestprioritySchema.parse(input);
     const command = parsed;
    const result = await this.repository.suggestPriority(context, command as AllocationsuggestpriorityInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Allocation", result, "stock.allocation.suggest_priority", { input: parsed });
    return result;
  }
}
export class TransitService {
  constructor(private readonly repository: TransitRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: TransitcreateInput): Promise<TransitEntity> {
    const parsed = transitCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as TransitcreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Transit", result, "stock.transit.create", { input: parsed });
    return result;
  }
  async updateStatus(context: ServiceContext, input: TransitupdatestatusInput): Promise<TransitEntity> {
    const parsed = transitUpdatestatusSchema.parse(input);
     const command = parsed;
    const result = await this.repository.updateStatus(context, command as TransitupdatestatusInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Transit", result, "stock.transit.update_status", { input: parsed });
    return result;
  }
}
export class PdiService {
  constructor(private readonly repository: PdiRepository, private readonly publisher?: DomainEventPublisher) {}
  async start(context: ServiceContext, input: PdistartInput): Promise<PdiEntity> {
    const parsed = pdiStartSchema.parse(input);
     const command = parsed;
    const result = await this.repository.start(context, command as PdistartInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Pdi", result, "stock.pdi.start", { input: parsed });
    return result;
  }
  async complete(context: ServiceContext, input: PdicompleteInput): Promise<PdiEntity> {
    const parsed = pdiCompleteSchema.parse(input);
     const command = parsed;
    const result = await this.repository.complete(context, command as PdicompleteInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Pdi", result, "stock.pdi.complete", { input: parsed });
    return result;
  }
}
