import { branchIdSchema, uuidSchema } from "@brd-one/shared";
import { z } from "zod";

const metadataSchema = z.record(z.string(), z.unknown());

export const tenantCreateSchema = z.object({
  code: z.string().trim().min(2).max(40),
  name: z.string().trim().min(2).max(180),
  countryCode: z.string().length(2).default("IN"),
  status: z.string().default("active"),
});
export const tenantUpdateSchema = tenantCreateSchema.partial();

export const organizationCreateSchema = z.object({
  code: z.string().trim().min(2).max(40),
  name: z.string().trim().min(2).max(180),
  organizationType: z.enum(["company", "region", "branch", "department"]),
  parentOrganizationId: uuidSchema.nullable().default(null),
  status: z.string().default("active"),
});
export const organizationUpdateSchema = organizationCreateSchema.partial();

export const userCreateSchema = z.object({
  email: z.string().email(),
  displayName: z.string().trim().min(2).max(160),
  roles: z.array(z.string().min(1)).default([]),
  branchIds: z.array(branchIdSchema).default([]),
  status: z.string().default("invited"),
});
export const userUpdateSchema = userCreateSchema.partial();

export const roleCreateSchema = z.object({
  code: z.string().trim().min(2).max(80),
  name: z.string().trim().min(2).max(160),
  permissions: z.array(z.string().min(1)).default([]),
  status: z.string().default("active"),
});
export const roleUpdateSchema = roleCreateSchema.partial();

export const auditCreateSchema = z.object({
  action: z.string().trim().min(1).max(120),
  entityType: z.string().trim().min(1).max(120),
  entityId: uuidSchema.nullable().default(null),
  actorUserId: uuidSchema.nullable().default(null),
  outcome: z.string().default("success"),
  details: metadataSchema.default({}),
});
export const auditUpdateSchema = auditCreateSchema.partial();

export const notificationCreateSchema = z.object({
  channel: z.enum(["email", "sms", "whatsapp", "push", "in_app"]),
  recipient: z.string().trim().min(1).max(240),
  subject: z.string().trim().min(1).max(240),
  body: z.string().trim().min(1),
  status: z.string().default("queued"),
});
export const notificationUpdateSchema = notificationCreateSchema.partial();

export const documentCreateSchema = z.object({
  fileName: z.string().trim().min(1).max(255),
  mimeType: z.string().trim().min(1).max(120),
  objectKey: z.string().trim().min(1).max(500),
  sizeBytes: z.number().int().nonnegative(),
  status: z.string().default("active"),
});
export const documentUpdateSchema = documentCreateSchema.partial();

export const activityTimelineCreateSchema = z.object({
  subjectType: z.string().trim().min(1).max(120),
  subjectId: uuidSchema,
  activityType: z.string().trim().min(1).max(120),
  message: z.string().trim().min(1),
  metadata: metadataSchema.default({}),
});
export const activityTimelineUpdateSchema = activityTimelineCreateSchema.partial();

export const searchCreateSchema = z.object({
  indexName: z.string().trim().min(1).max(120),
  documentId: z.string().trim().min(1).max(180),
  title: z.string().trim().min(1).max(240),
  body: z.string().trim().min(1),
  metadata: metadataSchema.default({}),
});
export const searchUpdateSchema = searchCreateSchema.partial();

export type TenantCreateInput = z.infer<typeof tenantCreateSchema>;
export type TenantUpdateInput = z.infer<typeof tenantUpdateSchema>;
export type OrganizationCreateInput = z.infer<typeof organizationCreateSchema>;
export type OrganizationUpdateInput = z.infer<typeof organizationUpdateSchema>;
export type UserCreateInput = z.infer<typeof userCreateSchema>;
export type UserUpdateInput = z.infer<typeof userUpdateSchema>;
export type RoleCreateInput = z.infer<typeof roleCreateSchema>;
export type RoleUpdateInput = z.infer<typeof roleUpdateSchema>;
export type AuditCreateInput = z.infer<typeof auditCreateSchema>;
export type AuditUpdateInput = z.infer<typeof auditUpdateSchema>;
export type NotificationCreateInput = z.infer<typeof notificationCreateSchema>;
export type NotificationUpdateInput = z.infer<typeof notificationUpdateSchema>;
export type DocumentCreateInput = z.infer<typeof documentCreateSchema>;
export type DocumentUpdateInput = z.infer<typeof documentUpdateSchema>;
export type ActivityTimelineCreateInput = z.infer<typeof activityTimelineCreateSchema>;
export type ActivityTimelineUpdateInput = z.infer<typeof activityTimelineUpdateSchema>;
export type SearchCreateInput = z.infer<typeof searchCreateSchema>;
export type SearchUpdateInput = z.infer<typeof searchUpdateSchema>;
