'use client';

import { useState } from 'react';
import { dealerLocations } from '@brd-one/dealer-network';
import { carModels } from '@/lib/models';
import { Button } from '@/components/ui/button';

const showrooms = dealerLocations.filter((location) => location.capabilities.includes('sales'));

export function TestDriveForm() {
  const [transmission, setTransmission] = useState<'Automatic' | 'Manual'>('Automatic');
  const [location, setLocation] = useState<'Showroom' | 'Doorstep'>('Showroom');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div id="test-drive" className="rounded-3xl border border-arena-red/20 bg-arena-red/5 p-8 text-center">
        <h3 className="font-display text-2xl font-bold text-navy">Test drive booked!</h3>
        <p className="mt-2 text-sm text-muted-foreground">Our sales team will confirm your slot shortly.</p>
      </div>
    );
  }

  return (
    <form
      id="test-drive"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-3xl border border-border bg-white p-6 shadow-card sm:p-8"
    >
      <h3 className="font-display text-2xl font-bold text-navy">Book a Test Drive in Seconds</h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Select Vehicle *</span>
          <select required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red">
            {carModels.map((model) => (
              <option key={model.name}>{model.name}</option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Transmission</span>
          <div className="flex gap-2">
            {(['Automatic', 'Manual'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTransmission(option)}
                className={`h-12 flex-1 rounded-xl border text-sm font-bold transition ${
                  transmission === option
                    ? 'border-arena-red bg-arena-red text-white'
                    : 'border-border text-navy/70'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Test Drive At</span>
          <div className="flex gap-2">
            {(['Showroom', 'Doorstep'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLocation(option)}
                className={`h-12 flex-1 rounded-xl border text-sm font-bold transition ${
                  location === option ? 'border-arena-red bg-arena-red text-white' : 'border-border text-navy/70'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {location === 'Showroom' ? (
          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Preferred Showroom *</span>
            <select required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red">
              {showrooms.map((showroom) => (
                <option key={showroom.id}>
                  {showroom.name} — {showroom.locality}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Preferred Date *</span>
          <input required type="date" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Full Name *</span>
          <input required className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
        </label>
        <label className="block space-y-1.5 sm:col-span-2">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Phone Number *</span>
          <input required type="tel" className="h-12 w-full rounded-xl border border-border px-4 text-sm outline-none focus:border-arena-red" />
        </label>
      </div>

      <Button type="submit" variant="primary" size="lg" className="mt-6 w-full">
        Book Test Drive
      </Button>
    </form>
  );
}
