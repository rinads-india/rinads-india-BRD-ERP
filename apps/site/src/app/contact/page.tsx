import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CUSTOMER_CARE_HOURS, groupByDistrict, headOffice, HEAD_OFFICE_EMAIL } from '@brd-one/dealer-network';
import { Container, SectionHeading } from '@/components/ui/section';
import { CUSTOMER_CARE_NUMBER } from '@/lib/nav';
import { TestDriveForm } from './test-drive-form';

export const metadata: Metadata = {
  title: 'Contact Us & Showroom Network | BRD Car World Limited',
};

const districtGroups = groupByDistrict();

export default function ContactPage() {
  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white/80">
            Contact Us
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Find your nearest BRD Car World showroom.
          </h1>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-5">
              <Phone className="size-5 text-arena-red-light" />
              <p className="mt-3 text-sm font-bold">{CUSTOMER_CARE_NUMBER}</p>
              <p className="text-xs text-white/50">Customer Support</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-5">
              <Clock className="size-5 text-arena-red-light" />
              <p className="mt-3 text-sm font-bold">{CUSTOMER_CARE_HOURS}</p>
              <p className="text-xs text-white/50">Working Hours</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-5">
              <Mail className="size-5 text-arena-red-light" />
              <p className="mt-3 text-sm font-bold">{HEAD_OFFICE_EMAIL}</p>
              <p className="text-xs text-white/50">Email Support</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Head Office"
              title={headOffice.name}
              description={headOffice.address}
            />
            <div className="mt-4 flex flex-wrap gap-3">
              {headOffice.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-navy"
                >
                  <Phone className="size-3.5 text-arena-red" />
                  {phone}
                </a>
              ))}
            </div>

            <div className="mt-10 space-y-8">
              {districtGroups.map((group) => (
                <div key={group.district}>
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-arena-red">
                    {group.district} District &middot; {group.locations.length} outlets
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {group.locations.map((location) => (
                      <div key={location.id} className="rounded-2xl border border-border bg-white p-5 shadow-card">
                        <p className="text-sm font-bold text-navy">{location.name}</p>
                        <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-arena-red" />
                          {location.address}
                        </p>
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Phone className="size-3.5 shrink-0 text-arena-red" />
                          {location.phones[0]}
                        </p>
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="size-3.5 shrink-0 text-arena-red" />
                          {location.hours}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <TestDriveForm />
          </div>
        </Container>
      </section>
    </div>
  );
}
