import { describe, expect, it } from 'vitest';

import { isIndianE164Phone, normalizeIndianPhone } from '@brd-one/shared';

describe('Indian phone helpers', () => {
  it('normalizes common Indian mobile formats to E.164', () => {
    expect(normalizeIndianPhone('98765 43210')).toBe('+919876543210');
    expect(normalizeIndianPhone('+91-98765-43210')).toBe('+919876543210');
  });

  it('identifies valid E.164 Indian mobile numbers', () => {
    expect(isIndianE164Phone('+919876543210')).toBe(true);
    expect(isIndianE164Phone('+915876543210')).toBe(false);
    expect(isIndianE164Phone('9876543210')).toBe(false);
  });

  it('rejects landline and malformed inputs during normalization', () => {
    expect(() => normalizeIndianPhone('0487 232 1000')).toThrow(/Indian E\.164/);
    expect(() => normalizeIndianPhone('12345')).toThrow(/Indian E\.164/);
  });
});
