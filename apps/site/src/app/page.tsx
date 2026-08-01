import {
  BadgeCheck,
  CalendarClock,
  Car,
  Fuel,
  Handshake,
  ShieldCheck,
  Sparkles,
  Truck,
  Wallet,
  Wrench,
} from 'lucide-react';
import { networkSummary, verticalMeta } from '@brd-one/dealer-network';
import { Container, SectionHeading } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';
import { CarTile } from '@/components/car-tile';
import { carModels } from '@/lib/models';

const verticalIcon = {
  ARENA: Car,
  NEXA: Sparkles,
  TRUE_VALUE: BadgeCheck,
  LUXE: Wallet,
  COMMERCIAL: Truck,
} as const;

const trustHighlights = [
  { icon: ShieldCheck, label: '150-point inspection', copy: 'On every True Value certified pre-owned car.' },
  { icon: Wrench, label: 'Doorstep service', copy: 'Pick-up & drop service across every district.' },
  { icon: Wallet, label: 'Smart Finance', copy: 'Pre-approved loans from 12+ leading financiers.' },
  { icon: Handshake, label: 'Genuine parts', copy: 'MGP-certified parts with warranty on every job card.' },
];

export default function HomePage() {
  return (
    <div>
      <section className="hero-diagonal relative overflow-hidden bg-navy">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, rgba(211,22,27,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(10,47,160,0.45), transparent 50%)',
          }}
        />
        <Container className="relative z-10 grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="space-y-6 text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white/80">
              Royal Platinum Dealer &middot; Maruti Suzuki India Limited
            </span>
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Driven by Trust.
              <br />
              <span className="text-arena-red-light">Sustained by Excellence.</span>
            </h1>
            <p className="max-w-xl text-base leading-7 text-white/70">
              For over {networkSummary.yearsOfTrust} years, BRD Car World Limited has been Kerala&rsquo;s
              trusted home for Maruti Suzuki ARENA, NEXA, True Value, LUXE, and Commercial vehicles —
              {' '}
              {networkSummary.totalLocations} showrooms and service centres strong across{' '}
              {networkSummary.districts} districts.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <LinkButton href="/new-cars" variant="primary" size="lg">
                Explore New Cars
              </LinkButton>
              <LinkButton href="/contact" variant="white" size="lg">
                Book a Test Drive
              </LinkButton>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/50">
              Find your on-road price
            </p>
            <div className="mt-5 space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-white/60">Select Model</span>
                <select className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white outline-none focus:border-arena-red-light">
                  <option className="text-navy">Choose a Maruti Suzuki model</option>
                  {carModels.map((model) => (
                    <option key={model.name} className="text-navy">
                      {model.name} ({model.vertical})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-white/60">Select Showroom / District</span>
                <select className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white outline-none focus:border-arena-red-light">
                  <option className="text-navy">Thrissur</option>
                  <option className="text-navy">Ernakulam</option>
                  <option className="text-navy">Palakkad</option>
                </select>
              </label>
              <LinkButton href="/finance-insurance" variant="primary" className="w-full justify-center">
                Explore On-Road Price
              </LinkButton>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
              <div>
                <p className="font-display text-2xl font-bold text-white">{networkSummary.totalLocations}</p>
                <p className="text-[0.65rem] uppercase tracking-[0.1em] text-white/50">Outlets</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">{networkSummary.districts}</p>
                <p className="text-[0.65rem] uppercase tracking-[0.1em] text-white/50">Districts</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">{networkSummary.yearsOfTrust}+</p>
                <p className="text-[0.65rem] uppercase tracking-[0.1em] text-white/50">Years</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Verticals"
            title="One dealer group, five ways to move."
            description="From your first hatchback to a premium NEXA upgrade, a certified pre-owned car, or a light commercial vehicle for your business — BRD Car World covers the full journey."
            align="center"
            className="mx-auto"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {verticalMeta.map((vertical) => {
              const Icon = verticalIcon[vertical.id];
              const href =
                vertical.id === 'ARENA' || vertical.id === 'NEXA'
                  ? '/new-cars'
                  : vertical.id === 'COMMERCIAL'
                    ? '/commercial'
                    : '/pre-owned';

              return (
                <div
                  key={vertical.id}
                  className="flex flex-col rounded-3xl border border-border bg-white p-6 shadow-card"
                >
                  <span
                    className={
                      vertical.id === 'ARENA'
                        ? 'grid size-12 place-items-center rounded-2xl bg-arena-red/10 text-arena-red'
                        : vertical.id === 'NEXA'
                          ? 'grid size-12 place-items-center rounded-2xl bg-nexa-blue/10 text-nexa-blue'
                          : 'grid size-12 place-items-center rounded-2xl bg-navy/8 text-navy'
                    }
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{vertical.fullName}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                    {vertical.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{vertical.description}</p>
                  <LinkButton href={href} variant="ghost" size="sm" className="mt-4 justify-start px-0">
                    Explore &rarr;
                  </LinkButton>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-muted/60 py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Popular Models"
              title="Bestsellers across ARENA & NEXA"
              description="Ex-showroom pricing shown for reference — final on-road pricing depends on your district and variant."
            />
            <LinkButton href="/new-cars" variant="outline">
              View all cars
            </LinkButton>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {carModels.slice(0, 8).map((model) => (
              <CarTile key={model.name} model={model} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why BRD Car World"
            title="Trust and service built over 17 years."
            align="center"
            className="mx-auto"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-3xl border border-border bg-white p-6 text-center shadow-card">
                  <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-arena-red/10 text-arena-red">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{item.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="brand-gradient">
        <Container className="flex flex-col items-center gap-6 py-14 text-center text-white">
          <CalendarClock className="size-10" />
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Your dream car is just a click away.
          </h2>
          <p className="max-w-xl text-white/85">
            Share your details and a BRD Car World relationship manager will call you back within 30
            minutes — for a test drive, exchange valuation, or service booking.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <LinkButton href="/contact" variant="white" size="lg">
              Request a Callback
            </LinkButton>
            <LinkButton href="/book-a-service" variant="secondary" size="lg">
              <Fuel className="size-4" />
              Book a Service
            </LinkButton>
          </div>
        </Container>
      </section>
    </div>
  );
}
