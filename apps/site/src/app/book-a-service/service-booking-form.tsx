'use client';

import { useState } from 'react';
import { dealerLocations } from '@brd-one/dealer-network';
import { Button } from '@/components/ui/button';

const serviceCentres = dealerLocations.filter((location) => location.capabilities.includes('service'));
const serviceTypes = ['General Service', 'Periodic Maintenance', 'Body & Paint', 'Wheel Alignment', 'Warranty Job', 'Accidental Repair'];

export function ServiceBookingForm() {
  const [otpSent, setOtpSent] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [agreed, setAgreed] = useState(false);

  if (confirmed) {
    return (
      <div className="rounded-3xl border border-arena-red/20 bg-arena-red/5 p-8 text-center">
        <h3 className="font-display text-2xl font-bold text-navy">Service appointment requested!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          A BRD Car World service advisor will call you within 2 working hours to confirm your slot.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setConfirmed(true);
      }}
      className="grid gap-5 rounded-3xl border border-border bg-white p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">First Name *</span>
        <input required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Last Name *</span>
        <input required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
      </label>

      <label className="block space-y-1.5 sm:col-span-2">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Mobile Number *</span>
        <div className="flex gap-2">
          <input
            required
            type="tel"
            placeholder="10-digit mobile number"
            className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red"
          />
          <Button type="button" variant="outline" onClick={() => setOtpSent(true)} disabled={otpSent}>
            {otpSent ? 'OTP Sent' : 'Send OTP'}
          </Button>
        </div>
      </label>

      {otpSent ? (
        <label className="block space-y-1.5 sm:col-span-2">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Enter OTP *</span>
          <input required maxLength={6} className="h-12 w-full max-w-xs rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
        </label>
      ) : null}

      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Vehicle Model *</span>
        <input required placeholder="e.g. Swift, Baleno" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Registration Number</span>
        <input placeholder="KL-XX-XXXX" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Service Type *</span>
        <select required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red">
          {serviceTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Preferred Service Centre *</span>
        <select required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red">
          {serviceCentres.map((centre) => (
            <option key={centre.id}>
              {centre.name} — {centre.locality}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Preferred Date *</span>
        <input required type="date" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
      </label>
      <label className="block space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Preferred Time Slot *</span>
        <select required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red">
          <option>Morning (8 AM – 12 PM)</option>
          <option>Afternoon (12 PM – 4 PM)</option>
          <option>Evening (4 PM – 6 PM)</option>
        </select>
      </label>

      <label className="flex items-start gap-2.5 sm:col-span-2">
        <input
          required
          type="checkbox"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
          className="mt-0.5 size-4 rounded border-border text-arena-red"
        />
        <span className="text-xs leading-5 text-muted-foreground">
          I agree to the <a className="font-semibold text-arena-red underline">Privacy Policy</a> and{' '}
          <a className="font-semibold text-arena-red underline">Terms &amp; Conditions</a>. Operation of the
          workshop is subject to approval from Government / Local Authorities.
        </span>
      </label>

      <Button type="submit" variant="primary" size="lg" className="sm:col-span-2" disabled={!agreed}>
        Confirm Booking
      </Button>
    </form>
  );
}
