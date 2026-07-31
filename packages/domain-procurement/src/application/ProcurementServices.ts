import type { AggregateId, Uuid } from '@brd-one/shared';
import { createUuid } from '@brd-one/shared';

import type { DomainEntity, ProcurementEventName } from '../domain/models.js';
import { PROCUREMENT_EVENTS } from '../domain/models.js';
import type {
  DomainEventPublisher,
  GrnRepository,
  PurchaseOrderRepository,
  PurchaseRequisitionRepository,
  ServiceContext,
  VendorBillRepository,
  VendorPaymentRepository,
  VendorRepository,
} from '../domain/ports.js';
import {
  type GrnPostInput,
  grnPostSchema,
  type PurchaseOrderApproveInput,
  purchaseOrderApproveSchema,
  type PurchaseRequisitionCreateInput,
  purchaseRequisitionCreateSchema,
  type VendorBillMatchInput,
  vendorBillMatchSchema,
  type VendorCreateInput,
  vendorCreateSchema,
  type VendorPaymentExecuteInput,
  vendorPaymentExecuteSchema,
} from './schemas.js';

const eventPayload = (value: unknown): unknown => {
  if (typeof value === 'bigint') return value.toString();
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(eventPayload);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [key, eventPayload(nestedValue)]),
    );
  }
  return value;
};

const publishDomainEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: ServiceContext,
  aggregateType: string,
  entity: DomainEntity,
  eventName: ProcurementEventName,
  payload: Record<string, unknown>,
): Promise<void> => {
  if (!publisher) return;

  await publisher.publish({
    eventId: createUuid(),
    eventName,
    aggregateType,
    aggregateId: entity.id as Uuid as AggregateId,
    tenantId: context.tenantId,
    branchId: context.branchId ?? null,
    occurredAt: new Date(),
    actorId: context.actorId ?? null,
    correlationId: context.correlationId ?? createUuid(),
    causationId: null,
    payload: eventPayload(payload) as Record<string, unknown>,
    schemaVersion: 1,
  });
};

export class VendorService {
  constructor(
    private readonly repository: VendorRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async create(context: ServiceContext, input: VendorCreateInput) {
    const parsed = vendorCreateSchema.parse(input);
    return this.repository.create(context, parsed);
  }
}

export class PurchaseRequisitionService {
  constructor(
    private readonly repository: PurchaseRequisitionRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async create(context: ServiceContext, input: PurchaseRequisitionCreateInput) {
    const parsed = purchaseRequisitionCreateSchema.parse(input);
    const requisition = await this.repository.create(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'PurchaseRequisition',
      requisition,
      PROCUREMENT_EVENTS.PurchaseRequisitionCreated,
      { requisitionId: requisition.id, input: parsed },
    );
    return requisition;
  }
}

export class PurchaseOrderService {
  constructor(
    private readonly repository: PurchaseOrderRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async approve(context: ServiceContext, input: PurchaseOrderApproveInput) {
    const parsed = purchaseOrderApproveSchema.parse(input);
    const purchaseOrder = await this.repository.approve(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'PurchaseOrder',
      purchaseOrder,
      PROCUREMENT_EVENTS.PurchaseOrderApproved,
      { purchaseOrderId: purchaseOrder.id, input: parsed },
    );
    return purchaseOrder;
  }
}

export class GrnService {
  constructor(
    private readonly repository: GrnRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async post(context: ServiceContext, input: GrnPostInput) {
    const parsed = grnPostSchema.parse(input);
    const grn = await this.repository.post(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'GoodsReceiptNote',
      grn,
      PROCUREMENT_EVENTS.GrnPosted,
      {
        grnId: grn.id,
        input: parsed,
      },
    );
    return grn;
  }
}

export class VendorBillService {
  constructor(
    private readonly repository: VendorBillRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async match(context: ServiceContext, input: VendorBillMatchInput) {
    const parsed = vendorBillMatchSchema.parse(input);
    const bill = await this.repository.match(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'VendorBill',
      bill,
      PROCUREMENT_EVENTS.VendorBillMatched,
      { vendorBillId: bill.id, input: parsed },
    );
    return bill;
  }
}

export class VendorPaymentService {
  constructor(
    private readonly repository: VendorPaymentRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async execute(context: ServiceContext, input: VendorPaymentExecuteInput) {
    const parsed = vendorPaymentExecuteSchema.parse(input);
    const payment = await this.repository.execute(context, parsed);
    await publishDomainEvent(
      this.publisher,
      context,
      'VendorPayment',
      payment,
      PROCUREMENT_EVENTS.VendorPaymentExecuted,
      { vendorPaymentId: payment.id, input: parsed },
    );
    return payment;
  }
}
