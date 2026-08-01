'use client';

import { useMemo, useState } from 'react';

function formatInr(value: number) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

export function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(700000);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenureMonths, setTenureMonths] = useState(60);

  const emi = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    if (monthlyRate === 0) return loanAmount / tenureMonths;
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    return (loanAmount * monthlyRate * factor) / (factor - 1);
  }, [loanAmount, interestRate, tenureMonths]);

  return (
    <div id="emi" className="rounded-3xl border border-border bg-white p-6 shadow-card sm:p-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-nexa-blue">EMI Calculator</p>
      <h3 className="mt-2 font-display text-2xl font-bold text-navy">Calculate your monthly EMI</h3>

      <div className="mt-6 space-y-6">
        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-navy">Loan Amount</span>
            <span className="font-bold text-arena-red">₹{formatInr(loanAmount)}</span>
          </div>
          <input
            type="range"
            min={100000}
            max={2500000}
            step={10000}
            value={loanAmount}
            onChange={(event) => setLoanAmount(Number(event.target.value))}
            className="mt-2 w-full accent-arena-red"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-navy">Interest Rate</span>
            <span className="font-bold text-arena-red">{interestRate.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min={7}
            max={16}
            step={0.1}
            value={interestRate}
            onChange={(event) => setInterestRate(Number(event.target.value))}
            className="mt-2 w-full accent-arena-red"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-navy">Loan Tenure</span>
            <span className="font-bold text-arena-red">{tenureMonths} months</span>
          </div>
          <input
            type="range"
            min={12}
            max={84}
            step={6}
            value={tenureMonths}
            onChange={(event) => setTenureMonths(Number(event.target.value))}
            className="mt-2 w-full accent-arena-red"
          />
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-navy p-6 text-center text-white">
        <p className="text-xs uppercase tracking-[0.14em] text-white/60">Estimated Monthly EMI</p>
        <p className="mt-2 font-display text-4xl font-bold">₹{formatInr(emi)}</p>
        <p className="mt-1 text-xs text-white/50">*Indicative only. Final EMI depends on lender approval.</p>
      </div>
    </div>
  );
}
