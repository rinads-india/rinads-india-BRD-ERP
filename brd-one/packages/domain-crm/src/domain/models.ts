import type { BranchId, TenantId, Uuid } from "@brd-one/shared";
export type DomainEntity = { readonly id: Uuid; readonly tenantId: TenantId; readonly branchId: BranchId | null; readonly createdAt: Date; readonly updatedAt: Date };
export type LeadEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type EnquiryEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type CustomerEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type FollowupEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type CommunicationEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type Customer360Entity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };

export type MoneyAmount = { readonly currency: "INR"; readonly paise: bigint };
export type Customer360Profile = { readonly customerId: Uuid; readonly sections: Record<string, unknown>; readonly generatedAt: Date };
export type AgingReport = { readonly asOf: Date; readonly buckets: readonly { readonly label: string; readonly count: number; readonly vins: readonly string[] }[] };
export type AllocationPrioritySuggestion = { readonly requestId: Uuid; readonly priorityScore: number; readonly reasons: readonly string[] };

