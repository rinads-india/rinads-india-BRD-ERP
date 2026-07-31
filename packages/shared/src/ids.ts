import { v4 as uuidv4, validate as validateUuid } from "uuid";
import { z } from "zod";

export type Brand<T, TBrand extends string> = T & { readonly __brand: TBrand };

export type Uuid = Brand<string, "Uuid">;
export type TenantId = Brand<Uuid, "TenantId">;
export type BranchId = Brand<Uuid, "BranchId">;
export type UserId = Brand<Uuid, "UserId">;
export type AggregateId = Brand<Uuid, "AggregateId">;

export const uuidSchema = z.string().uuid().transform((value) => value as Uuid);
export const tenantIdSchema = uuidSchema.transform((value) => value as TenantId);
export const branchIdSchema = uuidSchema.transform((value) => value as BranchId);
export const userIdSchema = uuidSchema.transform((value) => value as UserId);
export const aggregateIdSchema = uuidSchema.transform((value) => value as AggregateId);

export const createUuid = (): Uuid => uuidv4() as Uuid;

export const asUuid = (value: string): Uuid => uuidSchema.parse(value);

export const isUuid = (value: string): value is Uuid => validateUuid(value);

export const createTenantId = (): TenantId => createUuid() as TenantId;

export const createBranchId = (): BranchId => createUuid() as BranchId;

export const createUserId = (): UserId => createUuid() as UserId;

export const createAggregateId = (): AggregateId => createUuid() as AggregateId;
