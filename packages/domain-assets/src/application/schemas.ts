import { inrMoneySchema, uuidSchema } from '@brd-one/shared';
import { z } from 'zod';

const metadataSchema = z.record(z.string(), z.unknown()).default({});
const moneyPaiseSchema = inrMoneySchema.transform((money) => money.paise);

export const fixedAssetRegisterSchema = z.object({
  assetNumber: z.string().trim().min(1).max(80).optional(),
  assetName: z.string().trim().min(2).max(200),
  categoryId: uuidSchema,
  locationId: uuidSchema.optional(),
  assetType: z.enum(['vehicle', 'building', 'it', 'furniture', 'equipment', 'fixture', 'software']),
  acquisitionMode: z.enum([
    'purchase',
    'lease',
    'transfer',
    'capital_work_in_progress',
    'donation',
  ]),
  acquisitionDate: z.coerce.date(),
  capitalizationDate: z.coerce.date().optional(),
  originalCostPaise: moneyPaiseSchema,
  residualValuePaise: moneyPaiseSchema.default(0n),
  usefulLifeMonths: z.number().int().positive().default(60),
  custodianUserId: uuidSchema.optional(),
  metadata: metadataSchema,
});
export type FixedAssetRegisterInput = z.infer<typeof fixedAssetRegisterSchema>;

export const demoVehicleAssignSchema = z.object({
  demoVehicleId: uuidSchema,
  assignedToUserId: uuidSchema,
  assignmentType: z.enum(['test_drive', 'manager_pool', 'display_rotation', 'service_loaner']),
  assignedAt: z.coerce.date().default(() => new Date()),
  expectedReturnAt: z.coerce.date().optional(),
  odometerOut: z.number().int().nonnegative(),
  fuelLevelOutPercent: z.number().min(0).max(100).optional(),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type DemoVehicleAssignInput = z.infer<typeof demoVehicleAssignSchema>;

export const facilityTicketCreateSchema = z.object({
  ticketNumber: z.string().trim().min(1).max(80).optional(),
  buildingId: uuidSchema.optional(),
  roomId: uuidSchema.optional(),
  assetId: uuidSchema.optional(),
  issueType: z.string().trim().min(1).max(64),
  priority: z.enum(['low', 'normal', 'high', 'critical']).default('normal'),
  reportedBy: uuidSchema,
  description: z.string().trim().min(5).max(2000),
  metadata: metadataSchema,
});
export type FacilityTicketCreateInput = z.infer<typeof facilityTicketCreateSchema>;

export const itAssetAssignSchema = z.object({
  itAssetId: uuidSchema,
  assignedToUserId: uuidSchema,
  assignmentType: z.enum(['primary', 'temporary', 'shared', 'replacement']).default('primary'),
  assignedAt: z.coerce.date().default(() => new Date()),
  expectedReturnAt: z.coerce.date().optional(),
  conditionOut: z.string().trim().max(80).optional(),
  remarks: z.string().trim().max(1000).optional(),
  metadata: metadataSchema,
});
export type ItAssetAssignInput = z.infer<typeof itAssetAssignSchema>;

export const assetInsurancePolicyCreateSchema = z.object({
  policyNumber: z.string().trim().min(1).max(120).optional(),
  insurerName: z.string().trim().min(2).max(160),
  policyType: z.enum([
    'property',
    'fire',
    'theft',
    'vehicle',
    'electronics',
    'machinery_breakdown',
  ]),
  assetIds: z.array(uuidSchema).min(1),
  startsOn: z.coerce.date(),
  expiresOn: z.coerce.date(),
  sumInsuredPaise: moneyPaiseSchema,
  premiumPaise: moneyPaiseSchema.default(0n),
  metadata: metadataSchema,
});
export type AssetInsurancePolicyCreateInput = z.infer<typeof assetInsurancePolicyCreateSchema>;

export const assetTransferCreateSchema = z.object({
  transferNumber: z.string().trim().min(1).max(80).optional(),
  transferType: z.enum(['location', 'custodian', 'branch', 'repair', 'temporary']),
  assetIds: z.array(uuidSchema).min(1),
  fromLocationId: uuidSchema.optional(),
  toLocationId: uuidSchema.optional(),
  fromCustodianId: uuidSchema.optional(),
  toCustodianId: uuidSchema.optional(),
  requestedBy: uuidSchema,
  reason: z.string().trim().min(5).max(1000),
  metadata: metadataSchema,
});
export type AssetTransferCreateInput = z.infer<typeof assetTransferCreateSchema>;

export const assetDisposalCreateSchema = z.object({
  disposalNumber: z.string().trim().min(1).max(80).optional(),
  disposalType: z.enum(['sale', 'scrap', 'donation', 'auction', 'insurance_total_loss']),
  assetIds: z.array(uuidSchema).min(1),
  requestedBy: uuidSchema,
  reason: z.string().trim().min(5).max(1000),
  expectedRealizationPaise: moneyPaiseSchema.default(0n),
  metadata: metadataSchema,
});
export type AssetDisposalCreateInput = z.infer<typeof assetDisposalCreateSchema>;
