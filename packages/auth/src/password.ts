import argon2 from "argon2";

export type PasswordPolicy = {
  readonly minLength: number;
  readonly requireUppercase: boolean;
  readonly requireLowercase: boolean;
  readonly requireDigit: boolean;
  readonly requireSymbol: boolean;
};

export type PasswordPolicyResult = {
  readonly valid: boolean;
  readonly violations: readonly string[];
};

export const DEFAULT_PASSWORD_POLICY: PasswordPolicy = {
  minLength: 12,
  requireUppercase: true,
  requireLowercase: true,
  requireDigit: true,
  requireSymbol: true,
};

export const validatePasswordPolicy = (
  password: string,
  policy: PasswordPolicy = DEFAULT_PASSWORD_POLICY,
): PasswordPolicyResult => {
  const violations: string[] = [];

  if (password.length < policy.minLength) {
    violations.push(`Password must be at least ${policy.minLength} characters long`);
  }
  if (policy.requireUppercase && !/[A-Z]/.test(password)) {
    violations.push("Password must include an uppercase letter");
  }
  if (policy.requireLowercase && !/[a-z]/.test(password)) {
    violations.push("Password must include a lowercase letter");
  }
  if (policy.requireDigit && !/\d/.test(password)) {
    violations.push("Password must include a number");
  }
  if (policy.requireSymbol && !/[^\dA-Za-z]/.test(password)) {
    violations.push("Password must include a symbol");
  }

  return {
    valid: violations.length === 0,
    violations,
  };
};

export const hashPassword = async (password: string, policy: PasswordPolicy = DEFAULT_PASSWORD_POLICY): Promise<string> => {
  const validation = validatePasswordPolicy(password, policy);
  if (!validation.valid) {
    throw new Error(validation.violations.join("; "));
  }

  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
};

export const verifyPassword = async (hash: string, password: string): Promise<boolean> => argon2.verify(hash, password);

export const passwordNeedsRehash = (hash: string): boolean =>
  argon2.needsRehash(hash, {
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
