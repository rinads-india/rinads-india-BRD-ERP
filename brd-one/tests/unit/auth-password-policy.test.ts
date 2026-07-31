import { describe, expect, it } from 'vitest';

import { DEFAULT_PASSWORD_POLICY, validatePasswordPolicy } from '@brd-one/auth';

describe('password policy', () => {
  it('accepts passwords that satisfy the default enterprise policy', () => {
    expect(validatePasswordPolicy('Nexa@Thrissur2026').valid).toBe(true);
  });

  it('reports all missing password requirements', () => {
    const result = validatePasswordPolicy('short');

    expect(result.valid).toBe(false);
    expect(result.violations).toEqual([
      `Password must be at least ${DEFAULT_PASSWORD_POLICY.minLength} characters long`,
      'Password must include an uppercase letter',
      'Password must include a number',
      'Password must include a symbol',
    ]);
  });

  it('supports stricter tenant-specific policy overrides', () => {
    const result = validatePasswordPolicy('ShortNoSymbol1', {
      ...DEFAULT_PASSWORD_POLICY,
      minLength: 16,
    });

    expect(result.valid).toBe(false);
    expect(result.violations).toContain('Password must be at least 16 characters long');
    expect(result.violations).toContain('Password must include a symbol');
  });
});
