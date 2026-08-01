import type { Metadata } from 'next';
import { BadgeCheck, ClipboardCheck, Repeat, ShieldCheck, Sparkle, Wallet } from 'lucide-react';
import { Container, SectionHeading } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Pre-Owned Cars — True Value & LUXE | BRD Car World Limited',
};

const trueValueSteps = [
  { icon: ClipboardCheck, title: '150-point inspection', copy: 'Every car is checked across engine, body, electricals, and safety systems.' },
  { icon: ShieldCheck, title: 'Warranty backed', copy: 'Extended warranty plans available on every certified True Value car.' },
  { icon: Repeat, title: 'Fair exchange', copy: 'Transparent, market-linked valuation for your current vehicle.' },
  { icon: Wallet, title: 'Easy finance', copy: 'Pre-approved used-car loans from partner financiers.' },
];

const accessoryCategories = [
  { label: 'Exterior', items: ['Body Graphics', 'Alloy Wheels', 'Mud Flaps', 'Bumper Protector'] },
  { label: 'Interior', items: ['Seat Covers', 'Dash Camera', 'Floor Mats', 'Perfume & Ambience'] },
  { label: 'Car Care', items: ['Ceramic Coating', 'Detailing Kits', 'Wheel Covers', 'Spoilers'] },
];

export default function PreOwnedPage() {
  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white/80">
            True Value &middot; LUXE
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Certified pre-owned cars & genuine lifestyle accessories.
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Buy or sell a used car with total confidence through Maruti Suzuki True Value, and personalise
            your ride with genuine LUXE accessories.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <SectionHeading
            eyebrow="True Value"
            title="Every certified pre-owned car, inspected and warrantied."
            description="BRD Car World's True Value outlet in Konikkara stocks 150-point inspected Maruti Suzuki and multi-brand used cars."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trueValueSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-3xl border border-border bg-white p-6 shadow-card">
                  <span className="grid size-12 place-items-center rounded-2xl bg-arena-red/10 text-arena-red">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.copy}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/contact" variant="primary">
              Sell my car
            </LinkButton>
            <LinkButton href="/contact" variant="outline">
              Browse pre-owned stock
            </LinkButton>
          </div>
        </Container>
      </section>

      <section id="accessories" className="bg-muted/60 py-14">
        <Container>
          <SectionHeading
            eyebrow="LUXE"
            title="Genuine accessories & lifestyle merchandise"
            description="Curated exterior, interior, and car-care accessories available at the LUXE lounge in Konikkara and every BRD Car World showroom."
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {accessoryCategories.map((category) => (
              <div key={category.label} className="rounded-3xl border border-border bg-white p-6 shadow-card">
                <div className="flex items-center gap-2">
                  <Sparkle className="size-5 text-arena-red" />
                  <h3 className="font-display text-lg font-bold text-navy">{category.label}</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <BadgeCheck className="size-3.5 shrink-0 text-arena-red" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <LinkButton href="/contact" variant="primary">
              Enquire about accessories
            </LinkButton>
          </div>
        </Container>
      </section>
    </div>
  );
}
