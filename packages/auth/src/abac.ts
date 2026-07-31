import type { RequestContext } from "@brd-one/shared";

export type AbacPrimitive = string | number | boolean | Date | null;
export type AbacAttributes = Record<string, AbacPrimitive | readonly AbacPrimitive[]>;
export type AbacOperator = "eq" | "neq" | "in" | "not_in" | "contains" | "gt" | "gte" | "lt" | "lte";

export type AbacCondition = {
  readonly attribute: string;
  readonly operator: AbacOperator;
  readonly value: AbacPrimitive | readonly AbacPrimitive[];
};

export type AbacPolicy = {
  readonly effect: "allow" | "deny";
  readonly actions: readonly string[];
  readonly resources: readonly string[];
  readonly conditions?: readonly AbacCondition[];
};

export type AbacEvaluationInput = {
  readonly policies: readonly AbacPolicy[];
  readonly context: RequestContext;
  readonly resource: string;
  readonly action: string;
  readonly attributes: AbacAttributes;
};

export type AbacDecision = {
  readonly allowed: boolean;
  readonly matchedPolicies: readonly AbacPolicy[];
  readonly deniedBy: readonly AbacPolicy[];
};

export const evaluateAbacPolicy = (
  context: RequestContext,
  resource: string,
  action: string,
  attributes: AbacAttributes,
  policies: readonly AbacPolicy[] = [],
): AbacDecision => {
  const evaluableAttributes: AbacAttributes = {
    ...attributes,
    tenantId: context.tenantId,
    branchId: context.branchId ?? null,
    actorId: context.actorId ?? null,
    roles: context.roles,
  };

  const matchedPolicies = policies.filter(
    (policy) =>
      patternMatches(policy.actions, action) &&
      patternMatches(policy.resources, resource) &&
      (policy.conditions ?? []).every((condition) => evaluateCondition(condition, evaluableAttributes)),
  );
  const deniedBy = matchedPolicies.filter((policy) => policy.effect === "deny");
  const allowedBy = matchedPolicies.filter((policy) => policy.effect === "allow");

  return {
    allowed: deniedBy.length === 0 && allowedBy.length > 0,
    matchedPolicies,
    deniedBy,
  };
};

const patternMatches = (patterns: readonly string[], candidate: string): boolean =>
  patterns.some((pattern) => pattern === "*" || pattern === candidate || (pattern.endsWith("*") && candidate.startsWith(pattern.slice(0, -1))));

const evaluateCondition = (condition: AbacCondition, attributes: AbacAttributes): boolean => {
  const actual = attributes[condition.attribute];
  const expectedValues = Array.isArray(condition.value) ? condition.value : [condition.value];

  switch (condition.operator) {
    case "eq":
      return valueEquals(actual, condition.value);
    case "neq":
      return !valueEquals(actual, condition.value);
    case "in":
      return expectedValues.some((expected) => valueEquals(actual, expected));
    case "not_in":
      return expectedValues.every((expected) => !valueEquals(actual, expected));
    case "contains":
      return Array.isArray(actual) && expectedValues.every((expected) => actual.some((value) => valueEquals(value, expected)));
    case "gt":
      return compare(actual, condition.value) > 0;
    case "gte":
      return compare(actual, condition.value) >= 0;
    case "lt":
      return compare(actual, condition.value) < 0;
    case "lte":
      return compare(actual, condition.value) <= 0;
  }
};

const valueEquals = (
  actual: AbacPrimitive | readonly AbacPrimitive[] | undefined,
  expected: AbacPrimitive | readonly AbacPrimitive[],
): boolean => {
  if (Array.isArray(actual)) {
    return actual.some((value) => valueEquals(value, expected));
  }
  if (Array.isArray(expected)) {
    return expected.some((value) => valueEquals(actual, value));
  }
  if (actual instanceof Date && expected instanceof Date) {
    return actual.getTime() === expected.getTime();
  }
  return actual === expected;
};

const compare = (
  actual: AbacPrimitive | readonly AbacPrimitive[] | undefined,
  expected: AbacPrimitive | readonly AbacPrimitive[],
): number => {
  if (Array.isArray(actual) || Array.isArray(expected) || actual === null || expected === null || actual === undefined) {
    return Number.NaN;
  }

  const left = actual instanceof Date ? actual.getTime() : actual;
  const right = expected instanceof Date ? expected.getTime() : expected;

  if (typeof left === "number" && typeof right === "number") {
    return left - right;
  }
  if (typeof left === "string" && typeof right === "string") {
    return left.localeCompare(right);
  }
  if (typeof left === "boolean" && typeof right === "boolean") {
    return Number(left) - Number(right);
  }

  return Number.NaN;
};
