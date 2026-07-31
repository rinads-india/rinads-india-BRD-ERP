import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WorkshopStatusBadge } from '@/components/workshop/workshop-status-badge';
import { WorkshopTable } from '@/components/workshop/workshop-table';
import { SectionHeader } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { workshopJobCards } from '@/lib/fixtures/workshop';

const promiseTime = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

export default function WorkshopJobCardsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Workshop / Job cards"
        title="Repair order job cards"
        description="Open job cards with advisor, technician, bay, estimate, status, and promised delivery tracking."
      />

      <WorkshopTable title="Job-card list" description="Production-shaped repair-order rows for service billing, parts issue, and quality control.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Job card</th>
              <th className="px-5 py-4">Customer / Vehicle</th>
              <th className="px-5 py-4">Advisor</th>
              <th className="px-5 py-4">Technician</th>
              <th className="px-5 py-4">Bay</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Estimate</th>
              <th className="px-5 py-4 text-right">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {workshopJobCards.map((jobCard) => (
              <tr key={jobCard.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <Link href={`/workshop/job-cards/${jobCard.id}`} className="font-bold text-[#0B3D3A] underline-offset-4 hover:underline dark:text-[#F4EBDD]">
                    {jobCard.id}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Promise {promiseTime.format(new Date(jobCard.promisedAt))}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{jobCard.customer}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {jobCard.vehicle} · {jobCard.regNo}
                  </p>
                </td>
                <td className="px-5 py-4">{jobCard.advisor}</td>
                <td className="px-5 py-4">{jobCard.technician}</td>
                <td className="px-5 py-4 text-muted-foreground">{jobCard.bay}</td>
                <td className="px-5 py-4">
                  <WorkshopStatusBadge status={jobCard.status} />
                </td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(jobCard.estimate)}</td>
                <td className="px-5 py-4 text-right">
                  <Link href={`/workshop/job-cards/${jobCard.id}`} className="inline-flex items-center gap-2 font-bold text-[#B87333]">
                    Detail <ArrowRight className="size-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </WorkshopTable>
    </div>
  );
}
