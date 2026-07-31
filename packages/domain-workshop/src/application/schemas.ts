import { inrMoneySchema, indianPhoneSchema, userIdSchema, uuidSchema } from '@brd-one/shared';
import { z } from 'zod';

const metadataSchema = z.record(z.string(), z.unknown()).default({});
const moneyPaiseSchema = inrMoneySchema.transform((money) => money.paise);
const registrationNumberSchema = z
  .string()
  .trim()
  .min(6)
  .max(24)
  .transform((value) => value.toUpperCase());
const vinSchema = z
  .string()
  .trim()
  .regex(/^[A-HJ-NPR-Z0-9]{17}$/)
  .optional();
const lineInputSchema = z.object({
  code: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(500),
  quantity: z.number().positive().default(1),
  amountPaise: moneyPaiseSchema.default(0n),
});

export const appointmentCreateSchema = z.object({
  appointmentNumber: z.string().trim().min(1).max(64).optional(),
  customerId: uuidSchema.optional(),
  vehicleId: uuidSchema.optional(),
  registrationNumber: registrationNumberSchema,
  vin: vinSchema,
  customerName: z.string().trim().min(2).max(160),
  customerPhone: indianPhoneSchema,
  serviceType: z.enum([
    'free_service',
    'paid_service',
    'running_repair',
    'bodyshop',
    'express',
    'pickup_drop',
  ]),
  serviceAdvisorId: userIdSchema.optional(),
  scheduledStartAt: z.coerce.date(),
  scheduledEndAt: z.coerce.date(),
  promisedReadyAt: z.coerce.date().optional(),
  odometerReading: z.number().int().nonnegative().optional(),
  waitingCustomer: z.boolean().default(false),
  sourceChannel: z
    .enum(['walk_in', 'phone', 'web', 'app', 'call_center', 'oem'])
    .default('walk_in'),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type AppointmentCreateInput = z.infer<typeof appointmentCreateSchema>;

export const jobCardOpenSchema = z.object({
  jobCardNumber: z.string().trim().min(1).max(64).optional(),
  serviceAppointmentId: uuidSchema.optional(),
  customerId: uuidSchema.optional(),
  vehicleId: uuidSchema.optional(),
  registrationNumber: registrationNumberSchema,
  vin: vinSchema,
  serviceAdvisorId: userIdSchema,
  leadTechnicianId: userIdSchema.optional(),
  jobCardType: z.enum([
    'periodic_service',
    'running_repair',
    'warranty',
    'amc',
    'bodyshop',
    'campaign',
  ]),
  serviceCategory: z.string().trim().min(1).max(80),
  odometerIn: z.number().int().nonnegative(),
  promisedReadyAt: z.coerce.date().optional(),
  customerVoice: z.string().trim().max(2000).optional(),
  complaints: z.array(z.string().trim().min(1).max(1000)).default([]),
  metadata: metadataSchema,
});
export type JobCardOpenInput = z.infer<typeof jobCardOpenSchema>;

export const jobCardCloseSchema = z.object({
  jobCardId: uuidSchema,
  closedAt: z.coerce.date().default(() => new Date()),
  odometerOut: z.number().int().nonnegative().optional(),
  closureRemarks: z.string().trim().max(1000).optional(),
  serviceCompleted: z.boolean().default(true),
  metadata: metadataSchema,
});
export type JobCardCloseInput = z.infer<typeof jobCardCloseSchema>;

export const technicianAssignSchema = z.object({
  jobCardId: uuidSchema,
  technicianId: userIdSchema,
  bayId: uuidSchema.optional(),
  assignmentType: z.enum(['diagnosis', 'repair', 'service', 'quality_rework']).default('service'),
  plannedStartAt: z.coerce.date().optional(),
  plannedEndAt: z.coerce.date().optional(),
  skillCodes: z.array(z.string().trim().min(1).max(80)).default([]),
  remarks: z.string().trim().max(1000).optional(),
});
export type TechnicianAssignInput = z.infer<typeof technicianAssignSchema>;

export const partsIssueSchema = z.object({
  issueNumber: z.string().trim().min(1).max(64).optional(),
  jobCardId: uuidSchema,
  jobCardLineId: uuidSchema.optional(),
  partId: uuidSchema,
  partNumber: z.string().trim().min(1).max(80),
  quantity: z.number().positive(),
  unitSellingPricePaise: moneyPaiseSchema.default(0n),
  issuedBy: userIdSchema,
  issuedToTechnicianId: userIdSchema.optional(),
  remarks: z.string().trim().max(1000).optional(),
});
export type PartsIssueInput = z.infer<typeof partsIssueSchema>;

export const warrantyClaimSubmitSchema = z.object({
  claimNumber: z.string().trim().min(1).max(64).optional(),
  jobCardId: uuidSchema,
  registrationNumber: registrationNumberSchema,
  vin: z
    .string()
    .trim()
    .regex(/^[A-HJ-NPR-Z0-9]{17}$/),
  claimType: z.enum(['standard_warranty', 'extended_warranty', 'goodwill', 'campaign']),
  failureOdometer: z.number().int().nonnegative().optional(),
  diagnosis: z.string().trim().min(10).max(4000),
  lines: z.array(lineInputSchema).min(1),
  documents: z.array(uuidSchema).default([]),
  metadata: metadataSchema,
});
export type WarrantyClaimSubmitInput = z.infer<typeof warrantyClaimSubmitSchema>;

export const amcContractCreateSchema = z.object({
  contractNumber: z.string().trim().min(1).max(64).optional(),
  packageId: uuidSchema,
  customerId: uuidSchema.optional(),
  vehicleId: uuidSchema.optional(),
  registrationNumber: registrationNumberSchema,
  vin: z
    .string()
    .trim()
    .regex(/^[A-HJ-NPR-Z0-9]{17}$/),
  startsOn: z.coerce.date(),
  expiresOn: z.coerce.date(),
  startOdometer: z.number().int().nonnegative().default(0),
  visitsAllowed: z.number().int().positive(),
  contractAmountPaise: moneyPaiseSchema.default(0n),
  soldBy: userIdSchema.optional(),
  metadata: metadataSchema,
});
export type AmcContractCreateInput = z.infer<typeof amcContractCreateSchema>;

export const qualityInspectionCompleteSchema = z.object({
  inspectionNumber: z.string().trim().min(1).max(64).optional(),
  jobCardId: uuidSchema,
  inspectionType: z.enum(['floor_qc', 'road_test', 'final', 'rework']),
  inspectorUserId: userIdSchema,
  items: z
    .array(
      z.object({
        itemCode: z.string().trim().min(1).max(80),
        result: z.enum(['pass', 'fail', 'not_applicable']),
        remarks: z.string().trim().max(1000).optional(),
      }),
    )
    .min(1),
  completedAt: z.coerce.date().default(() => new Date()),
  remarks: z.string().trim().max(1000).optional(),
});
export type QualityInspectionCompleteInput = z.infer<typeof qualityInspectionCompleteSchema>;

export const workshopInvoiceGenerateSchema = z.object({
  invoiceNumber: z.string().trim().min(1).max(64).optional(),
  jobCardId: uuidSchema,
  estimateId: uuidSchema.optional(),
  customerId: uuidSchema.optional(),
  invoiceDate: z.coerce.date().default(() => new Date()),
  invoiceType: z.enum(['retail', 'warranty', 'amc', 'internal']).default('retail'),
  lines: z.array(lineInputSchema).min(1),
  discountPaise: moneyPaiseSchema.default(0n),
  taxPaise: moneyPaiseSchema.default(0n),
  generatedBy: userIdSchema.optional(),
  metadata: metadataSchema,
});
export type WorkshopInvoiceGenerateInput = z.infer<typeof workshopInvoiceGenerateSchema>;

export const workshopDeliveryCompleteSchema = z.object({
  deliveryNumber: z.string().trim().min(1).max(64).optional(),
  jobCardId: uuidSchema,
  invoiceId: uuidSchema.optional(),
  deliveredToName: z.string().trim().min(2).max(160),
  deliveredToPhone: indianPhoneSchema,
  deliveredBy: userIdSchema,
  deliveredAt: z.coerce.date().default(() => new Date()),
  odometerOut: z.number().int().nonnegative().optional(),
  invoiceSettled: z.boolean().default(false),
  feedbackRating: z.number().int().min(1).max(5).optional(),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type WorkshopDeliveryCompleteInput = z.infer<typeof workshopDeliveryCompleteSchema>;
