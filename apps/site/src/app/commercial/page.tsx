import type { Metadata } from 'next';
import { Boxes, HandCoins, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { dealerLocations } from '@brd-one/dealer-network';
import { Container, SectionHeading } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Commercial Vehicles — Eeco Cargo & Super Carry | BRD Car World Limited',
};

const commercialModels = [
  { name: 'Eeco Cargo', use: 'Last-mile delivery & small trade', payload: 'Up to 625 kg' },
  { name: 'Super Carry', use: 'Mini-truck logistics & fleet operations', payload: 'Up to 740 kg' },
];

const businessPerks = [
  { icon: HandCoins, title: 'Fleet finance', copy: 'Flexible commercial loans and hypothecation support for fleet buyers.' },
  { icon: Wrench, title: 'Priority service slots', copy: 'Dedicated commercial bays to minimise vehicle downtime.' },
  { icon: ShieldCheck, title: 'Extended AMC', copy: 'Annual maintenance contracts tailored for high-usage fleets.' },
  { icon: Boxes, title: 'Bulk spares', copy: 'Genuine parts stocked for rapid turnaround on fleet vehicles.' },
];

export default function CommercialPage() {
  const commercialCentre = dealerLocations.find((location) => location.vertical === 'COMMERCIAL');

  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white/80">
            <Truck className="size-3.5" /> Commercial
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Built for business. Backed by BRD.
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Eeco Cargo and Super Carry with dedicated fleet finance, AMC, and priority service at{' '}
            {commercialCentre?.name ?? 'our Commercial centre'}, {commercialCentre?.locality}.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <SectionHeading
            eyebrow="Fleet & LCV Range"
            title="Light commercial vehicles for every business"
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {commercialModels.map((model) => (
              <div key={model.name} className="rounded-3xl border border-border bg-white p-6 shadow-card">
                <span className="grid size-14 place-items-center rounded-2xl bg-arena-red/10 text-arena-red">
                  <Truck className="size-7" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">{model.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{model.use}</p>
                <p className="mt-3 text-sm font-bold text-navy">Payload: {model.payload}</p>
                <div className="mt-5 flex gap-2">
                  <LinkButton href="/finance-insurance" variant="outline" size="sm">
                    Fleet Finance
                  </LinkButton>
                  <LinkButton href="/contact" variant="primary" size="sm">
                    Request Quote
                  </LinkButton>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-muted/60 py-14">
        <Container>
          <SectionHeading eyebrow="Business benefits" title="Everything a fleet owner needs" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessPerks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div key={perk.title} className="rounded-3xl border border-border bg-white p-6 shadow-card">
                  <span className="grid size-12 place-items-center rounded-2xl bg-nexa-blue/10 text-nexa-blue">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{perk.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{perk.copy}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
