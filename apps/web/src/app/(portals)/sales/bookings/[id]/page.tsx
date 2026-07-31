import { CalendarDays, CarFront, CreditCard, FileCheck2, UserRound } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatIndianPhone, formatINR } from '@/lib/formatters';
import { bookingDetail } from '@/lib/fixtures/sales';
import { cn } from '@/lib/utils';

const bookingStats = [
  { label: 'Booking amount', value: formatINR(bookingDetail.bookingAmount), icon: CreditCard },
  { label: 'On-road price', value: formatINR(bookingDetail.onRoadPrice), icon: FileCheck2 },
  { label: 'Expected delivery', value: bookingDetail.expectedDelivery, icon: CalendarDays },
  { label: 'Finance', value: bookingDetail.finance, icon: CreditCard },
];

export default function BookingDetailPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Booking lifecycle"
        title={`${bookingDetail.id} · ${bookingDetail.model}`}
        description="From payment capture through allocation, PDI, invoicing, RTO, insurance, delivery, PSF, and NPS."
      />

      <div className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <CarFront className="size-10 text-[#B87333]" />
          <h2 className="mt-6 font-display text-4xl font-semibold">{bookingDetail.model}</h2>
          <p className="mt-2 text-[#F4EBDD]/68">{bookingDetail.color}</p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <UserRound className="size-5 text-[#B87333]" />
              <span>{bookingDetail.customer}</span>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="size-5 text-[#B87333]" />
              <span>{formatIndianPhone(bookingDetail.phone)}</span>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F4EBDD]/58">VIN status</p>
              <p className="mt-2 text-xl font-bold">{bookingDetail.vinStatus}</p>
            </div>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {bookingStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card key={stat.label}>
                <Icon className="size-6 text-[#B87333]" />
                <p className="mt-5 text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-2 text-xl font-bold">{stat.value}</p>
              </Card>
            );
          })}
        </div>
      </div>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Lifecycle timeline</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-6">
          {bookingDetail.timeline.map((event, index) => (
            <div key={event.label} className="relative">
              {index < bookingDetail.timeline.length - 1 ? (
                <div className="absolute left-6 top-6 hidden h-px w-full bg-border lg:block" />
              ) : null}
              <div
                className={cn(
                  'relative z-10 grid size-12 place-items-center rounded-full border-4 bg-card font-bold',
                  event.state === 'complete' && 'border-[#B87333] text-[#B87333]',
                  event.state === 'current' && 'border-[#0B3D3A] text-[#0B3D3A] dark:border-[#F4EBDD] dark:text-[#F4EBDD]',
                  event.state === 'upcoming' && 'border-border text-muted-foreground',
                )}
              >
                {index + 1}
              </div>
              <p className="mt-4 font-bold">{event.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{event.date}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
