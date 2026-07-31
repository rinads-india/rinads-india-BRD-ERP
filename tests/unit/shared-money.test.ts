import { describe, expect, it } from 'vitest';

import { INRMoney, inrMoneySchema } from '@brd-one/shared';

describe('INRMoney', () => {
  it('normalizes rupees to paise and preserves two decimal places', () => {
    const amount = INRMoney.fromRupees('1234.5');

    expect(amount.paise).toBe(123450n);
    expect(amount.toRupeesDecimal()).toBe('1234.50');
    expect(amount.toJSON()).toEqual({
      currency: 'INR',
      paise: '123450',
      amount: '1234.50',
    });
  });

  it('adds, subtracts, and handles negative balances exactly', () => {
    const advance = INRMoney.fromRupees('25000.00');
    const refund = INRMoney.fromRupees('5000.75');
    const balance = advance.subtract(refund);

    expect(balance.toRupeesDecimal()).toBe('19999.25');
    expect(refund.subtract(advance).isNegative()).toBe(true);
    expect(refund.add(INRMoney.fromPaise(25)).toRupeesDecimal()).toBe('5001.00');
  });

  it('rejects amounts with more than two fraction digits', () => {
    expect(() => INRMoney.fromRupees('10.999')).toThrow(/at most two fraction digits/);
  });

  it('parses the zod schema from rupee strings and paise payloads', () => {
    expect(inrMoneySchema.parse('42.10').toRupeesDecimal()).toBe('42.10');
    expect(inrMoneySchema.parse({ currency: 'INR', paise: '4210' }).toRupeesDecimal()).toBe('42.10');
  });
});
