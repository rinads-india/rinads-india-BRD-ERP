import { notFound } from 'next/navigation';
import { ActivityTimeline } from '@/components/pipeline/activity-timeline';
import { WorkshopStatusBadge } from '@/components/workshop/workshop-status-badge';
import { WorkshopTable } from '@/components/workshop/workshop-table';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatIndianPhone, formatINR } from '@/lib/formatters';
import { workshopJobCards } from '@/lib/fixtures/workshop';

const dateTime = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

export default async function WorkshopJobCardDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const jobCard = workshopJobCards.find((item) => item.id === id);

  if (!jobCard) {
    notFound();
  }

  const labourTotal = jobCard.labour.reduce((sum, line) => sum + line.amount, 0);
  const partsTotal = jobCard.parts.reduce((sum, line) => sum + line.amount, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Workshop / Job card detail"
        title={`${jobCard.id} · ${jobCard.vehicle}`}
        description="Repair-order detail with customer context, bay status, labour operations, parts issue, and workshop timeline."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">{jobCard.roNumber}</p>
          <h2 className="mt-4 font-display text-4xl font-semibold">{jobCard.regNo}</h2>
          <p className="mt-2 text-[#F1EEFB]/72">{jobCard.vin}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F1EEFB]/58">Advisor</p>
              <p className="mt-1 font-bold">{jobCard.advisor}</p>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F1EEFB]/58">Technician</p>
              <p className="mt-1 font-bold">{jobCard.technician}</p>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F1EEFB]/58">Bay</p>
              <p className="mt-1 font-bold">{jobCard.bay}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7C3AED]">Customer</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">{jobCard.customer}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{formatIndianPhone(jobCard.phone)}</p>
            </div>
            <WorkshopStatusBadge status={jobCard.status} />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-border bg-card/75 p-4">
              <p className="text-sm text-muted-foreground">Opened</p>
              <p className="mt-1 font-bold">{dateTime.format(new Date(jobCard.openedAt))}</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/75 p-4">
              <p className="text-sm text-muted-foreground">Promised</p>
              <p className="mt-1 font-bold">{dateTime.format(new Date(jobCard.promisedAt))}</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/75 p-4">
              <p className="text-sm text-muted-foreground">Odometer</p>
              <p className="mt-1 font-bold">{jobCard.odometer.toLocaleString('en-IN')} km</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Labour total</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(labourTotal)}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">{jobCard.labour.length} operations</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Parts total</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(partsTotal)}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">{jobCard.parts.length} issued / ordered lines</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">RO estimate</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(jobCard.estimate)}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Customer approval captured</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <WorkshopTable title="Labour operations" description="Technician work lines for productivity and billing.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4 text-right">Hours</th>
                <th className="px-5 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {jobCard.labour.map((line) => (
                <tr key={line.code}>
                  <td className="px-5 py-4 font-bold">{line.code}</td>
                  <td className="px-5 py-4 text-muted-foreground">{line.description}</td>
                  <td className="px-5 py-4 text-right">{line.hours.toFixed(1)}</td>
                  <td className="px-5 py-4 text-right font-bold">{formatINR(line.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </WorkshopTable>

        <WorkshopTable title="Parts issue" description="Parts counter lines with issue, order, and OEM sync status.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Part</th>
                <th className="px-5 py-4">Qty</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {jobCard.parts.map((part) => (
                <tr key={part.partNo}>
                  <td className="px-5 py-4">
                    <p className="font-bold">{part.partNo}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{part.name}</p>
                  </td>
                  <td className="px-5 py-4">{part.quantity}</td>
                  <td className="px-5 py-4 text-muted-foreground">{part.status.replace(/_/g, ' ')}</td>
                  <td className="px-5 py-4 text-right font-bold">{formatINR(part.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </WorkshopTable>
      </div>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Status timeline</h2>
        <div className="mt-5">
          <ActivityTimeline items={jobCard.timeline} />
        </div>
      </Card>
    </div>
  );
}
