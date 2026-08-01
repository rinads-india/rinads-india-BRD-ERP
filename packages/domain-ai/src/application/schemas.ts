import { z } from 'zod';

const metadataSchema = z.record(z.string(), z.unknown()).default({});
const featureMapSchema = z.record(z.string(), z.unknown()).default({});

const modelSchema = z.string().trim().min(1).max(160);
const collectionSchema = z.string().trim().min(1).max(160);
const identifierSchema = z.string().trim().min(1).max(160);

export const aiProviderNameSchema = z.enum(['openai', 'anthropic', 'gemini']);

export const indexDocumentSchema = z.object({
  documentId: identifierSchema.optional(),
  text: z.string().trim().min(1),
  source: z.string().trim().min(1).max(1000).optional(),
  metadata: metadataSchema,
});

export const indexDocumentsSchema = z
  .object({
    collection: collectionSchema,
    documents: z.array(indexDocumentSchema).min(1),
    chunkSize: z.number().int().min(200).max(4000).default(1000),
    chunkOverlap: z.number().int().min(0).max(1000).default(120),
    model: modelSchema.default('text-embedding-3-small'),
  })
  .refine((value) => value.chunkOverlap < value.chunkSize, {
    message: 'chunkOverlap must be smaller than chunkSize',
    path: ['chunkOverlap'],
  });
export type IndexDocumentsInput = z.input<typeof indexDocumentsSchema>;

export const documentSearchSchema = z.object({
  collection: collectionSchema,
  query: z.string().trim().min(1),
  topK: z.number().int().min(1).max(25).default(5),
  filter: metadataSchema.optional(),
  model: modelSchema.default('text-embedding-3-small'),
});
export type DocumentSearchInput = z.input<typeof documentSearchSchema>;

export const ragAskSchema = z.object({
  question: z.string().trim().min(1).max(4000),
  collection: collectionSchema,
  topK: z.number().int().min(1).max(25).default(5),
  model: modelSchema.default('gpt-4o-mini'),
  embeddingModel: modelSchema.default('text-embedding-3-small'),
});
export type RagAskInput = z.input<typeof ragAskSchema>;

export const leadScoringSchema = z.object({
  leadId: identifierSchema,
  features: featureMapSchema,
  model: modelSchema.default('gpt-4o-mini'),
});
export type LeadScoringInput = z.input<typeof leadScoringSchema>;

const allocationCandidateSchema = z
  .object({
    candidateId: identifierSchema.optional(),
    vehicleId: identifierSchema.optional(),
    vin: z.string().trim().min(6).max(32).optional(),
    availabilityDate: z.coerce.date().optional(),
    attributes: metadataSchema,
  })
  .refine((value) => Boolean(value.candidateId ?? value.vehicleId ?? value.vin), {
    message: 'candidateId, vehicleId, or vin is required',
  });

export const allocationSuggestionSchema = z.object({
  bookingId: identifierSchema,
  candidates: z.array(allocationCandidateSchema).min(1),
  requirements: metadataSchema,
  model: modelSchema.default('gpt-4o-mini'),
});
export type AllocationSuggestionInput = z.input<typeof allocationSuggestionSchema>;

export const churnScoringSchema = z.object({
  customerId: identifierSchema,
  features: featureMapSchema,
  model: modelSchema.default('gpt-4o-mini'),
});
export type ChurnScoringInput = z.input<typeof churnScoringSchema>;

const timeSeriesPointSchema = z.object({
  timestamp: z.coerce.date(),
  value: z.number().finite(),
});

export const forecastSeriesSchema = z.object({
  metric: z.string().trim().min(1).max(160),
  points: z.array(timeSeriesPointSchema).min(2),
  horizon: z.number().int().min(1).max(365),
});
export type ForecastSeriesInput = z.input<typeof forecastSeriesSchema>;

export const anomalyDetectionSchema = z.object({
  series: z.array(timeSeriesPointSchema).min(2),
  threshold: z.number().positive().max(10).default(3),
});
export type AnomalyDetectionInput = z.input<typeof anomalyDetectionSchema>;

export const recommendationSchema = z.object({
  customerId: identifierSchema,
  context: featureMapSchema,
  model: modelSchema.default('gpt-4o-mini'),
});
export type RecommendationInput = z.input<typeof recommendationSchema>;

export const executiveInsightSchema = z.object({
  kpis: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])),
  narrativePrompt: z.string().trim().min(1).max(2000).optional(),
  model: modelSchema.default('gpt-4o-mini'),
});
export type ExecutiveInsightInput = z.input<typeof executiveInsightSchema>;
