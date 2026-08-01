import {
  BadgeIndianRupee,
  CarFront,
  CheckCircle2,
  ClipboardList,
  FileText,
  Gauge,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ActivityFeedItem } from '@/components/dashboard/activity-feed';
import { ActivityFeed } from '@/components/dashboard/activity-feed';
import { ProcessOverview } from '@/components/dashboard/process-overview';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { bookingStageHref } from '@/components/pipeline/stage-routes';
import { Card, SectionHeader } from '@/components/ui/card';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { listPipelineBookings } from '@/server/booking-pipeline';

const processSteps = [
  { label: 'Booking' },
  { label: 'Billing Prep' },
  { label: 'Exchange' },
  { label: 'Finance' },
  { label: 'Corporate' },
  { label: 'Invoicing' },
  { label: 'Accounts' },
  { label: 'Insurance' },
  { label: 'Registration' },
  { label: 'Number Plate' },
  { label: 'Fitment & PDI' },
  { label: 'Delivery' },
];

export default async function DashboardPage() {
  const bookingsList = await listPipelineBookings();
  const recentBookings = bookingsList.slice(0, 6);

  const delivered = bookingsList.filter((booking) => booking.currentStage === 'closed_won').length;
  const inProcess = bookingsList.filter((booking) => booking.status === 'in_progress').length;
  const avgTat = bookingsList.length
    ? Math.round(
        (bookingsList.reduce((sum, booking) => sum + booking.tatDays, 0) / bookingsList.length) * 10,
      ) / 10
    : 0;
  const slaCompliance = bookingsList.length
    ? Math.round(
        bookingsList.reduce((sum, booking) => sum + Number.parseInt(booking.sla, 10), 0) /
          bookingsList.length,
      )
    : 0;

  const activityFeed: ActivityFeedItem[] = recentBookings.slice(0, 6).map((booking, index) => {
    const templates: Array<Omit<ActivityFeedItem, 'id' | 'href'>> = [
      {
        icon: CheckCircle2,
        tone: 'emerald',
        message: `Booking ${booking.id} — ${booking.stageLabel} verification completed`,
        time: `${index * 15 + 10} min ago`,
      },
      {
        icon: FileText,
        tone: 'sky',
        message: `Invoice generated for ${booking.id} (${booking.customer})`,
        time: `${index * 20 + 25} min ago`,
      },
      {
        icon: ShieldCheck,
        tone: 'amber',
        message: `Insurance issued for ${booking.id}`,
        time: `${index + 1}h ago`,
      },
      {
        icon: BadgeIndianRupee,
        tone: 'violet',
        message: `HSRP ordered for ${booking.id}`,
        time: `${index + 2}h ago`,
      },
      {
        icon: CarFront,
        tone: 'emerald',
        message: `Vehicle delivered — ${booking.id} · ${booking.customer}`,
        time: 'Yesterday',
      },
      {
        icon: Sparkles,
        tone: 'rose',
        message: `New booking ${booking.id} created for ${booking.customer}`,
        time: 'Yesterday',
      },
    ];

    const template = templates[index % templates.length];

    return {
      id: booking.id,
      href: bookingStageHref(booking.id, booking.currentStage),
      ...template,
    };
  });

  const activeBooking = bookingsList.find((booking) => booking.status === 'in_progress') ?? bookingsList[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="BRD CAR WORLD"
          title="Dashboard"
          description="Welcome back — here is today's booking-to-delivery pulse across BRD Group."
        />
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground shadow-sm">
          <Gauge className="size-4 text-[#7C3AED]" />
          Live pipeline snapshot
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          label="Total Bookings"
          value={bookingsList.length}
          delta="+18% vs last month"
          icon={ClipboardList}
          tone="violet"
          trend="up"
        />
        <KpiCard
          label="Vehicles Delivered"
          value={delivered}
          delta="+22% vs last month"
          icon={CarFront}
          tone="emerald"
          trend="up"
        />
        <KpiCard
          label="In Process"
          value={inProcess}
          delta="-8% vs last month"
          icon={Timer}
          tone="sky"
          trend="down"
        />
        <KpiCard
          label="Average TAT"
          value={avgTat}
          suffix="d"
          delta="-12% vs last month"
          icon={Gauge}
          tone="amber"
          trend="down"
        />
        <KpiCard
          label="SLA Compliance"
          value={slaCompliance}
          suffix="%"
          delta="+15% vs last month"
          icon={ShieldCheck}
          tone="rose"
          trend="up"
        />
      </div>

      <ProcessOverview
        title="Process Overview – 12 Step Optimized Workflow"
        steps={processSteps}
        currentIndex={0}
        currentLabel={activeBooking?.stageLabel ?? 'Booking & Verification'}
        elapsedTime="1h 15m"
        owner="Sales & Call Center"
        viewAllHref="/sales/bookings"
      />

      <div className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <Card className="overflow-hidden p-0">
          <div className="flex items-center justify-between gap-3 border-b border-border/80 px-5 py-4">
            <div>
              <h2 className="font-display text-xl font-semibold">Recent Bookings</h2>
              <p className="mt-1 text-sm text-muted-foreground">Latest booking activity across every branch.</p>
            </div>
            <Link
              href="/sales/bookings"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED] underline-offset-4 hover:underline"
            >
              View All <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <tr>
                  <th className="px-5 py-4">Booking ID</th>
                  <th className="px-5 py-4">Customer Name</th>
                  <th className="px-5 py-4">Vehicle</th>
                  <th className="px-5 py-4">Current Stage</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-secondary/35">
                    <td className="px-5 py-4">
                      <Link
                        href={`/sales/bookings/${booking.id}`}
                        className="font-bold text-[#7C3AED] underline-offset-4 hover:underline"
                      >
                        {booking.id}
                      </Link>
                    </td>
                    <td className="px-5 py-4 font-semibold">{booking.customer}</td>
                    <td className="px-5 py-4 text-muted-foreground">{booking.vehicle}</td>
                    <td className="px-5 py-4">
                      <Link
                        href={bookingStageHref(booking.id, booking.currentStage)}
                        className="font-semibold text-foreground underline-offset-4 hover:underline"
                      >
                        {booking.stageLabel}
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={booking.status} />
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{booking.executive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <ActivityFeed items={activityFeed} viewAllHref="/sales/bookings" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <BadgeIndianRupee className="size-6 text-[#8B5CF6]" />
          <p className="mt-4 font-display text-3xl font-bold">{formatINR(
            bookingsList.reduce((sum, booking) => sum + booking.amount, 0),
          )}</p>
          <p className="mt-1 text-sm text-[#F1EEFB]/60">Total pipeline value</p>
        </Card>
        <Card>
          <ClipboardList className="size-6 text-[#7C3AED]" />
          <p className="mt-4 font-display text-3xl font-bold">{bookingsList.length}</p>
          <p className="mt-1 text-sm text-muted-foreground">Bookings across all branches</p>
        </Card>
        <Card>
          <ShieldCheck className="size-6 text-[#7C3AED]" />
          <p className="mt-4 font-display text-3xl font-bold">{slaCompliance}%</p>
          <p className="mt-1 text-sm text-muted-foreground">Weighted SLA compliance</p>
        </Card>
      </div>
    </div>
  );
}
