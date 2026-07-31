import { NotFoundError, type BranchId, type TenantContext, type TenantId } from "@brd-one/shared";
import { z } from "zod";

export type ConfigScope = "system" | "tenant" | "branch";

export type ConfigRecord = {
  readonly key: string;
  readonly scope: ConfigScope;
  readonly value: unknown;
  readonly tenantId?: TenantId;
  readonly branchId?: BranchId;
  readonly updatedAt: Date;
};

export interface ConfigurationRepository {
  getSystemConfig(key: string): Promise<ConfigRecord | null>;
  getTenantConfig(tenantId: TenantId, key: string): Promise<ConfigRecord | null>;
  getBranchConfig(tenantId: TenantId, branchId: BranchId, key: string): Promise<ConfigRecord | null>;
  setConfig(record: ConfigRecord): Promise<ConfigRecord>;
}

export type ConfigurationServiceOptions = {
  readonly repository: ConfigurationRepository;
};

export const systemConfigSchema = z.object({
  applicationName: z.string().min(1).default("BRD ONE"),
  supportEmail: z.string().email(),
  defaultLocale: z.string().default("en-IN"),
  timezone: z.string().default("Asia/Kolkata"),
});

export const tenantConfigSchema = z.object({
  tenantDisplayName: z.string().min(1),
  defaultGstin: z.string().length(15).optional(),
  invoicePrefix: z.string().min(1).default("INV"),
  fiscalYearStartMonth: z.number().int().min(1).max(12).default(4),
});

export const branchConfigSchema = z.object({
  dealerCode: z.string().min(1),
  workshopCode: z.string().min(1).optional(),
  deliverySlotMinutes: z.number().int().positive().default(30),
  holidays: z.array(z.string()).default([]),
});

export class ConfigurationService {
  private readonly repository: ConfigurationRepository;

  constructor(options: ConfigurationServiceOptions) {
    this.repository = options.repository;
  }

  async getSystem<T>(key: string, schema: z.ZodType<T>): Promise<T> {
    const record = await this.repository.getSystemConfig(key);
    if (!record) {
      throw new NotFoundError(`System configuration not found: ${key}`);
    }
    return schema.parse(record.value);
  }

  async getTenant<T>(context: TenantContext, key: string, schema: z.ZodType<T>): Promise<T> {
    const record = await this.repository.getTenantConfig(context.tenantId, key);
    if (!record) {
      throw new NotFoundError(`Tenant configuration not found: ${key}`);
    }
    return schema.parse(record.value);
  }

  async getBranch<T>(context: TenantContext, branchId: BranchId, key: string, schema: z.ZodType<T>): Promise<T> {
    const record = await this.repository.getBranchConfig(context.tenantId, branchId, key);
    if (!record) {
      throw new NotFoundError(`Branch configuration not found: ${key}`);
    }
    return schema.parse(record.value);
  }

  async getEffective<T>(context: TenantContext, key: string, schema: z.ZodType<T>): Promise<T> {
    if (context.branchId) {
      const branchRecord = await this.repository.getBranchConfig(context.tenantId, context.branchId, key);
      if (branchRecord) {
        return schema.parse(branchRecord.value);
      }
    }

    const tenantRecord = await this.repository.getTenantConfig(context.tenantId, key);
    if (tenantRecord) {
      return schema.parse(tenantRecord.value);
    }

    const systemRecord = await this.repository.getSystemConfig(key);
    if (systemRecord) {
      return schema.parse(systemRecord.value);
    }

    throw new NotFoundError(`Configuration not found: ${key}`);
  }
}
