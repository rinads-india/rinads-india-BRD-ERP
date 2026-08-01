'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function InsuranceForm() {
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-3xl border border-nexa-blue/20 bg-nexa-blue/5 p-8 text-center">
        <h3 className="font-display text-2xl font-bold text-navy">Request received!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Our insurance desk will share your renewal quote shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      id="insurance"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-5 rounded-3xl border border-border bg-white p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Policy No.</span>
        <input className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Insurance Company</span>
        <input className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Policy Date</span>
        <input type="date" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Select Model *</span>
        <input required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Registration Number *</span>
        <input required placeholder="KL-XX-XXXX" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Full Name *</span>
        <input required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Phone Number *</span>
        <input required type="tel" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Email ID</span>
        <input type="email" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-nexa-blue" />
      </label>

      <label className="flex items-start gap-2.5 sm:col-span-2">
        <input
          required
          type="checkbox"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
          className="mt-0.5 size-4 rounded border-border text-nexa-blue"
        />
        <span className="text-xs leading-5 text-muted-foreground">
          I have read and understood the <a className="font-semibold text-nexa-blue underline">disclaimer</a>.
        </span>
      </label>

      <Button type="submit" variant="secondary" size="lg" className="sm:col-span-2" disabled={!agreed}>
        Submit
      </Button>
    </form>
  );
}
