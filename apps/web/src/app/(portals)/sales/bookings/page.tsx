import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { bookingStageHref } from '@/components/pipeline/stage-routes';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { SectionHeader } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { bookingsList, pipelineStages } from '@/lib/fixtures/booking-pipeline';

function stageLabel(code: (typeof bookingsList)[number]['currentStage']) {
  return pipelineStages.find((stage) => stage.code === code)?.label ?? code;
}

export default function BookingsPage() {
  const delivered = bookingsList.filter((booking) => booking.currentStage === 'closed_won').length;
  const inProcess = bookingsList.filter((booking) => booking.status === 'in_progress').length;
  const avgTat = Math.round(bookingsList.reduce((sum, booking) => sum + booking.tatDays, 0) / bookingsList.length);
  const slaCompliance = Math.round(
    bookingsList.reduce((sum, booking) => sum + Number.parseInt(booking.sla, 10), 0) / bookingsList.length,
  );

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Sales / Bookings"
        title="Booking pipeline command center"
        description="Track every BRD ONE booking from verification through clearances, invoicing, insurance, RTO, fitment, delivery, and closed-won handover."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Total Bookings" value={bookingsList.length} delta="Live pipeline rows" />
        <KpiCard label="Delivered" value={delivered} delta="Closed-won this cycle" />
        <KpiCard label="In Process" value={inProcess} delta="Needs stage movement" />
        <KpiCard label="Avg TAT" value={avgTat} suffix="d" delta="Booking to delivery" />
        <KpiCard label="SLA Compliance" value={slaCompliance} suffix="%" delta="Weighted by active SLA" />
      </div>

      <DataTableShell
        title="Bookings pipeline"
        description="Current-stage view prepared for dense filters, saved views, and operational actions."
      >
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Booking</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Current Stage</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Amount</th>
              <th className="px-5 py-4">Executive</th>
              <th className="px-5 py-4 text-right">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookingsList.map((booking) => (
              <tr key={booking.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <Link
                    href={`/sales/bookings/${booking.id}`}
                    className="font-bold text-[#0B3D3A] underline-offset-4 hover:underline dark:text-[#F4EBDD]"
                  >
                    {booking.id}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">Delivery {booking.expectedDelivery}</p>
                </td>
                <td className="px-5 py-4 font-semibold">{booking.customer}</td>
                <td className="px-5 py-4 text-muted-foreground">{booking.vehicle}</td>
                <td className="px-5 py-4">
                  <Link
                    href={bookingStageHref(booking.id, booking.currentStage)}
                    className="font-semibold text-[#B87333] underline-offset-4 hover:underline"
                  >
                    {stageLabel(booking.currentStage)}
                  </Link>
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={booking.status} />
                </td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(booking.amount)}</td>
                <td className="px-5 py-4 text-muted-foreground">{booking.executive}</td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={bookingStageHref(booking.id, booking.currentStage)}
                    className="inline-flex items-center gap-2 font-bold text-[#0B3D3A] dark:text-[#F4EBDD]"
                  >
                    Open <ArrowRight className="size-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
