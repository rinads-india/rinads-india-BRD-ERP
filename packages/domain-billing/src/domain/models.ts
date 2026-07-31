import type { BranchId, TenantId, Uuid } from "@brd-one/shared";
export type DomainEntity = { readonly id: Uuid; readonly tenantId: TenantId; readonly branchId: BranchId | null; readonly createdAt: Date; readonly updatedAt: Date };
export type TaxBreakup = { readonly taxablePaise: bigint; readonly cgstPaise: bigint; readonly sgstPaise: bigint; readonly igstPaise: bigint; readonly totalPaise: bigint };
export type InvoiceLine = { readonly itemCode: string; readonly description: string; readonly hsnSac: string; readonly quantity: number; readonly unitPricePaise: bigint; readonly discountPaise: bigint; readonly gstRateBps: number; readonly interstate: boolean; readonly tax: TaxBreakup };
export type InvoiceEntity = DomainEntity & { readonly invoiceNumber: string; readonly customerId: Uuid; readonly lines: readonly InvoiceLine[]; readonly taxablePaise: bigint; readonly taxPaise: bigint; readonly totalPaise: bigint; readonly status: "draft" | "issued" | "cancelled" };
export type ReceiptEntity = DomainEntity & { readonly invoiceId: Uuid; readonly amountPaise: bigint; readonly mode: string; readonly status: "received" | "reversed" };
export type CreditNoteEntity = DomainEntity & { readonly invoiceId: Uuid; readonly amountPaise: bigint; readonly reason: string; readonly status: "issued" | "cancelled" };
export type EInvoiceEntity = DomainEntity & { readonly invoiceId: Uuid; readonly irn: string; readonly ackNumber: string; readonly qrCode: string; readonly status: "generated" | "cancelled" };
