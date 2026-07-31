import type { BranchId, TenantId, Uuid } from '@brd-one/shared';

export type DomainEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type ProcurementEntity = DomainEntity & {
  readonly status: string;
  readonly code: string | null;
  readonly attributes: Record<string, unknown>;
};

export type VendorEntity = ProcurementEntity & {
  readonly vendorCode: string;
  readonly legalName: string;
};

export type PurchaseRequisitionEntity = ProcurementEntity & {
  readonly requisitionNumber: string;
};

export type PurchaseOrderEntity = ProcurementEntity & {
  readonly poNumber: string;
  readonly vendorId: Uuid;
};

export type GrnEntity = ProcurementEntity & {
  readonly grnNumber: string;
  readonly poId: Uuid;
};

export type VendorBillEntity = ProcurementEntity & {
  readonly billNumber: string;
  readonly vendorId: Uuid;
};

export type VendorPaymentEntity = ProcurementEntity & {
  readonly paymentNumber: string;
  readonly vendorId: Uuid;
};

export const PROCUREMENT_EVENTS = {
  PurchaseRequisitionCreated: 'PurchaseRequisitionCreated',
  PurchaseOrderApproved: 'PurchaseOrderApproved',
  GrnPosted: 'GrnPosted',
  VendorBillMatched: 'VendorBillMatched',
  VendorPaymentExecuted: 'VendorPaymentExecuted',
} as const;

export type ProcurementEventName = (typeof PROCUREMENT_EVENTS)[keyof typeof PROCUREMENT_EVENTS];
