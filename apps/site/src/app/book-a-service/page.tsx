import type { Metadata } from 'next';
import { CalendarCheck, Car, ShieldCheck, Wrench } from 'lucide-react';
import { Container, SectionHeading } from '@/components/ui/section';
import { ServiceBookingForm } from './service-booking-form';

export const metadata: Metadata = {
  title: 'Book a Service Appointment | BRD Car World Limited',
};

const highlights = [
  { icon: CalendarCheck, label: 'No queue, book online' },
  { icon: Wrench, label: 'Genuine parts & labour' },
  { icon: ShieldCheck, label: 'Warranty-safe service' },
  { icon: Car, label: 'Pick-up & drop available' },
];

export default function BookAServicePage() {
  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
              Your Car Service, Simplified.
            </h1>
            <p className="mt-4 max-w-xl text-white/70">
              A seamless car ownership experience goes hand in hand with timely maintenance. Whether it&rsquo;s
              periodic service, wheel alignment, or an accidental repair, BRD Car World&rsquo;s authorised
              Maruti Suzuki service centres across Thrissur, Ernakulam, and Palakkad get you back on the
              road, fast.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-2xl bg-white/10 p-4">
                  <Icon className="size-6 text-arena-red-light" />
                  <p className="mt-3 text-sm font-bold">{item.label}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Book a Service Appointment"
              title="Don't wait in queue. Book your slot online."
              description="Choose your nearest BRD Car World service centre, pick a convenient date and time, and our team will confirm your appointment."
            />
            <div className="mt-8 space-y-4 text-sm leading-6 text-muted-foreground">
              <p>
                BRD Car World Limited is a tech-enabled, state-of-the-art service centre network where you
                can rest assured about the quality of service — be it a car wash, wheel alignment, or major
                body-shop work.
              </p>
              <p>
                Every job card runs through genuine Maruti Suzuki parts, trained technicians, and transparent
                billing, with SMS and WhatsApp updates at every stage.
              </p>
            </div>
          </div>

          <ServiceBookingForm />
        </Container>
      </section>
    </div>
  );
}
