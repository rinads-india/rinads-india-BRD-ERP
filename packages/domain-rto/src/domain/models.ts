import type { BranchId, TenantId, Uuid } from "@brd-one/shared";
export type DomainEntity = { readonly id: Uuid; readonly tenantId: TenantId; readonly branchId: BranchId | null; readonly createdAt: Date; readonly updatedAt: Date };
export type RegistrationEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type HsrpEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type HypothecationEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type FastagEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type RcTransferEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };

export type MoneyAmount = { readonly currency: "INR"; readonly paise: bigint };
export type Customer360Profile = { readonly customerId: Uuid; readonly sections: Record<string, unknown>; readonly generatedAt: Date };
export type AgingReport = { readonly asOf: Date; readonly buckets: readonly { readonly label: string; readonly count: number; readonly vins: readonly string[] }[] };
export type AllocationPrioritySuggestion = { readonly requestId: Uuid; readonly priorityScore: number; readonly reasons: readonly string[] };

