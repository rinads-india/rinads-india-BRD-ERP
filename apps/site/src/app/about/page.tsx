import type { Metadata } from 'next';
import { Award, Building2, MapPinned, Users } from 'lucide-react';
import { networkSummary } from '@brd-one/dealer-network';
import { Container, SectionHeading } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'About Us — Know Your Dealer | BRD Car World Limited',
};

const milestones = [
  { year: '2009', label: 'BRD Car World Limited founded in Thrissur' },
  { year: '2013', label: 'Expanded to Kunnamkulam and Chalakudy' },
  { year: '2017', label: 'First NEXA showroom opened in Kokkalai' },
  { year: '2021', label: 'True Value and LUXE outlets launched at Konikkara' },
  { year: '2024', label: 'Network crosses into Ernakulam and Palakkad districts' },
  { year: String(new Date().getFullYear()), label: `${networkSummary.totalLocations} outlets across ${networkSummary.districts} districts` },
];

const stats = [
  { icon: Building2, label: 'Outlets', value: `${networkSummary.totalLocations}+` },
  { icon: MapPinned, label: 'Districts served', value: String(networkSummary.districts) },
  { icon: Award, label: 'Years of trust', value: `${networkSummary.yearsOfTrust}+` },
  { icon: Users, label: 'Verticals', value: String(networkSummary.verticals) },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white/80">
            Know Your Dealer
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Our Story, Your Journey.
          </h1>
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-base leading-7 text-muted-foreground">
            <p>
              BRD Car World Limited was established in the year {networkSummary.establishedYear} to enable
              our customers to experience the finest range of Maruti Suzuki cars in an exclusive and
              inspiring environment. Every BRD Car World showroom is designed to give customers an
              enchanting experience of a lifetime.
            </p>
            <p>
              BRD Car World is a Royal Platinum Dealer of Maruti Suzuki India Limited, with dealerships
              across Thrissur District — where we are the market leader of the passenger car market — and
              we have since spread our wings to the neighbouring districts of Ernakulam and Palakkad.
            </p>
            <p>
              Today, the group operates {networkSummary.totalLocations} showrooms and service centres across
              ARENA, NEXA, True Value, LUXE, and Commercial verticals, united by one promise: an honest,
              transparent, and enjoyable car ownership journey for every customer.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-3xl border border-border bg-white p-6 text-center shadow-card">
                  <Icon className="mx-auto size-7 text-arena-red" />
                  <p className="mt-3 font-display text-3xl font-bold text-navy">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-muted/60 py-14">
        <Container>
          <SectionHeading eyebrow="Our Journey" title="16 years on the road with Kerala" align="center" className="mx-auto" />
          <div className="mt-10 space-y-0">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-arena-red text-xs font-bold text-white">
                    {milestone.year.slice(-2)}
                  </span>
                  {index < milestones.length - 1 ? <span className="mt-1 w-px flex-1 bg-border" /> : null}
                </div>
                <div className="pb-8">
                  <p className="text-sm font-bold text-navy">{milestone.year}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{milestone.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
