import { inrMoneySchema, uuidSchema } from '@brd-one/shared';
import { z } from 'zod';

const metadataSchema = z.record(z.string(), z.unknown()).default({});
const moneyPaiseSchema = inrMoneySchema.transform((money) => money.paise);
const lineSchema = z.object({
  itemId: uuidSchema.optional(),
  description: z.string().trim().min(1).max(500),
  quantity: z.number().positive(),
  uomCode: z.string().trim().min(1).max(24),
  unitPricePaise: moneyPaiseSchema.default(0n),
  taxPaise: moneyPaiseSchema.default(0n),
});

export const vendorCreateSchema = z.object({
  vendorCode: z.string().trim().min(1).max(64).optional(),
  legalName: z.string().trim().min(2).max(200),
  tradeName: z.string().trim().max(200).optional(),
  vendorType: z.enum(['goods', 'services', 'capex', 'statutory', 'logistics', 'utilities']),
  gstin: z
    .string()
    .trim()
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/)
    .optional(),
  pan: z
    .string()
    .trim()
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/)
    .optional(),
  email: z.string().trim().email().optional(),
  phone: z.string().trim().min(8).max(32).optional(),
  paymentTermCode: z.string().trim().min(1).max(40).optional(),
  metadata: metadataSchema,
});
export type VendorCreateInput = z.infer<typeof vendorCreateSchema>;

export const purchaseRequisitionCreateSchema = z.object({
  requisitionNumber: z.string().trim().min(1).max(80).optional(),
  requisitionType: z.enum(['stock', 'expense', 'capex', 'service', 'project']),
  requesterUserId: uuidSchema,
  requestingDepartmentId: uuidSchema.optional(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
  requiredBy: z.coerce.date().optional(),
  businessJustification: z.string().trim().min(5).max(2000),
  lines: z.array(lineSchema).min(1),
  metadata: metadataSchema,
});
export type PurchaseRequisitionCreateInput = z.infer<typeof purchaseRequisitionCreateSchema>;

export const purchaseOrderApproveSchema = z.object({
  poId: uuidSchema,
  approvedBy: uuidSchema,
  approvedAt: z.coerce.date().default(() => new Date()),
  approvalLevel: z.number().int().positive().default(1),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type PurchaseOrderApproveInput = z.infer<typeof purchaseOrderApproveSchema>;

export const grnPostSchema = z.object({
  grnId: uuidSchema,
  postedBy: uuidSchema,
  postedAt: z.coerce.date().default(() => new Date()),
  warehouseId: uuidSchema.optional(),
  acceptedLineCount: z.number().int().nonnegative().default(0),
  rejectedLineCount: z.number().int().nonnegative().default(0),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type GrnPostInput = z.infer<typeof grnPostSchema>;

export const vendorBillMatchSchema = z.object({
  vendorBillId: uuidSchema,
  matchedBy: uuidSchema,
  matchedAt: z.coerce.date().default(() => new Date()),
  matchType: z.enum(['two_way', 'three_way', 'service_entry']).default('three_way'),
  matchedAmountPaise: moneyPaiseSchema.default(0n),
  hasExceptions: z.boolean().default(false),
  exceptionSummary: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type VendorBillMatchInput = z.infer<typeof vendorBillMatchSchema>;

export const vendorPaymentExecuteSchema = z.object({
  paymentId: uuidSchema,
  executedBy: uuidSchema,
  executedAt: z.coerce.date().default(() => new Date()),
  paymentMode: z.enum(['neft', 'rtgs', 'imps', 'upi', 'cheque', 'cash', 'adjustment']),
  bankReference: z.string().trim().min(1).max(120).optional(),
  netAmountPaise: moneyPaiseSchema,
  metadata: metadataSchema,
});
export type VendorPaymentExecuteInput = z.infer<typeof vendorPaymentExecuteSchema>;
