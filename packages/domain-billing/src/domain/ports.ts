import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { CreditNoteEntity, EInvoiceEntity, InvoiceEntity, InvoiceLine, ReceiptEntity } from "./models.js";
import type { CreditNoteCreateInput, EInvoiceGenerateInput, InvoiceCreateInput, ReceiptCreateInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };
export interface InvoiceRepository { create(context: ServiceContext, input: InvoiceCreateInput, lines: readonly InvoiceLine[], totals: { readonly taxablePaise: bigint; readonly taxPaise: bigint; readonly totalPaise: bigint }): Promise<InvoiceEntity>; issue(context: ServiceContext, invoiceId: Uuid, issuedAt: Date): Promise<InvoiceEntity>; }
export interface ReceiptRepository { create(context: ServiceContext, input: ReceiptCreateInput): Promise<ReceiptEntity>; }
export interface CreditNoteRepository { create(context: ServiceContext, input: CreditNoteCreateInput): Promise<CreditNoteEntity>; }
export interface EInvoiceRepository { generate(context: ServiceContext, input: EInvoiceGenerateInput): Promise<EInvoiceEntity>; }
