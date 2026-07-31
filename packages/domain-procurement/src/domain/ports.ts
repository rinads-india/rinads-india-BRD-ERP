import type { EventBus } from '@brd-one/events';
import type { TenantContext, UserId, Uuid } from '@brd-one/shared';

import type {
  GrnPostInput,
  PurchaseOrderApproveInput,
  PurchaseRequisitionCreateInput,
  VendorBillMatchInput,
  VendorCreateInput,
  VendorPaymentExecuteInput,
} from '../application/schemas.js';
import type {
  GrnEntity,
  PurchaseOrderEntity,
  PurchaseRequisitionEntity,
  VendorBillEntity,
  VendorEntity,
  VendorPaymentEntity,
} from './models.js';

export type DomainEventPublisher = Pick<EventBus, 'publish'>;
export type ServiceContext = TenantContext & {
  readonly actorId?: UserId;
  readonly correlationId?: Uuid;
};

export interface VendorRepository {
  create(context: ServiceContext, input: VendorCreateInput): Promise<VendorEntity>;
}

export interface PurchaseRequisitionRepository {
  create(
    context: ServiceContext,
    input: PurchaseRequisitionCreateInput,
  ): Promise<PurchaseRequisitionEntity>;
}

export interface PurchaseOrderRepository {
  approve(context: ServiceContext, input: PurchaseOrderApproveInput): Promise<PurchaseOrderEntity>;
}

export interface GrnRepository {
  post(context: ServiceContext, input: GrnPostInput): Promise<GrnEntity>;
}

export interface VendorBillRepository {
  match(context: ServiceContext, input: VendorBillMatchInput): Promise<VendorBillEntity>;
}

export interface VendorPaymentRepository {
  execute(context: ServiceContext, input: VendorPaymentExecuteInput): Promise<VendorPaymentEntity>;
}
