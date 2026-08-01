import type { Metadata } from 'next';
import { Car, Sparkles } from 'lucide-react';
import { Container, SectionHeading } from '@/components/ui/section';
import { NewCarsExplorer } from './new-cars-explorer';

export const metadata: Metadata = {
  title: 'New Cars — Maruti Suzuki ARENA & NEXA | BRD Car World Limited',
};

export default function NewCarsPage() {
  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-arena-red px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em]">
              <Car className="size-3.5" /> ARENA
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-nexa-blue px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em]">
              <Sparkles className="size-3.5" /> NEXA
            </span>
          </div>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            All the features, in every package.
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            15 Maruti Suzuki models across hatchbacks, sedans, MUVs, and SUVs — with on-road pricing,
            EMI calculators, and test drives available at every BRD Car World showroom.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <SectionHeading
            eyebrow="Browse by segment"
            title="Find the right Maruti Suzuki for you"
            description="Filter by brand or body type to compare ex-showroom pricing across the full BRD Car World range."
          />
          <div className="mt-8">
            <NewCarsExplorer />
          </div>
        </Container>
      </section>
    </div>
  );
}
