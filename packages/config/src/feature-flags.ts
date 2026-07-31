import type { BranchId, TenantContext, TenantId, UserId } from "@brd-one/shared";

export type FeatureFlagOverride = {
  readonly enabled: boolean;
  readonly reason?: string;
};

export type FeatureFlagDefinition = {
  readonly key: string;
  readonly enabled: boolean;
  readonly rolloutPercentage: number;
  readonly tenantOverrides?: Readonly<Record<string, FeatureFlagOverride>>;
  readonly branchOverrides?: Readonly<Record<string, FeatureFlagOverride>>;
  readonly allowedRoles?: readonly string[];
};

export type FeatureFlagEvaluationContext = TenantContext & {
  readonly userId?: UserId;
  readonly roles?: readonly string[];
};

export type FeatureFlagEvaluation = {
  readonly key: string;
  readonly enabled: boolean;
  readonly reason: "global_disabled" | "tenant_override" | "branch_override" | "role_mismatch" | "percentage_rollout" | "global_enabled";
  readonly rolloutBucket: number;
};

export const evaluateFeatureFlag = (
  flag: FeatureFlagDefinition,
  context: FeatureFlagEvaluationContext,
): FeatureFlagEvaluation => {
  const branchOverride = context.branchId ? flag.branchOverrides?.[context.branchId] : undefined;
  if (branchOverride) {
    return evaluation(flag.key, branchOverride.enabled, "branch_override", bucketFor(flag.key, context.tenantId, context.branchId, context.userId));
  }

  const tenantOverride = flag.tenantOverrides?.[context.tenantId];
  if (tenantOverride) {
    return evaluation(flag.key, tenantOverride.enabled, "tenant_override", bucketFor(flag.key, context.tenantId, context.branchId, context.userId));
  }

  if (!flag.enabled) {
    return evaluation(flag.key, false, "global_disabled", bucketFor(flag.key, context.tenantId, context.branchId, context.userId));
  }

  if (flag.allowedRoles && flag.allowedRoles.length > 0) {
    const roles = new Set((context.roles ?? []).map((role) => role.toLowerCase()));
    if (!flag.allowedRoles.some((role) => roles.has(role.toLowerCase()))) {
      return evaluation(flag.key, false, "role_mismatch", bucketFor(flag.key, context.tenantId, context.branchId, context.userId));
    }
  }

  const bucket = bucketFor(flag.key, context.tenantId, context.branchId, context.userId);
  if (bucket <= clampPercentage(flag.rolloutPercentage)) {
    return evaluation(flag.key, true, flag.rolloutPercentage >= 100 ? "global_enabled" : "percentage_rollout", bucket);
  }

  return evaluation(flag.key, false, "percentage_rollout", bucket);
};

const evaluation = (
  key: string,
  enabled: boolean,
  reason: FeatureFlagEvaluation["reason"],
  rolloutBucket: number,
): FeatureFlagEvaluation => ({
  key,
  enabled,
  reason,
  rolloutBucket,
});

const clampPercentage = (percentage: number): number => Math.max(0, Math.min(100, percentage));

const bucketFor = (key: string, tenantId: TenantId, branchId?: BranchId, userId?: UserId): number => {
  const seed = `${key}:${tenantId}:${branchId ?? "tenant"}:${userId ?? "anonymous"}`;
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (Math.abs(hash) % 100) + 1;
};
