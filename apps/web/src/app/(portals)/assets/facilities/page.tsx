import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { facilitiesTickets } from '@/lib/fixtures/assets';

const openedAt = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

export default function AssetsFacilitiesPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Assets / Facilities"
        title="Facilities maintenance"
        description="Open facilities and equipment maintenance tickets with priority, owner, branch, status, and estimate."
      />

      <DataTableShell title="Facilities ticket queue" description="Maintenance rows ready for SLA, vendor, and purchase requisition linkage.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Ticket</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Issue</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4">Priority</th>
              <th className="px-5 py-4 text-right">Estimate</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {facilitiesTickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{ticket.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{openedAt.format(new Date(ticket.openedAt))}</p>
                </td>
                <td className="px-5 py-4">{ticket.branch}</td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{ticket.asset}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{ticket.issue}</p>
                </td>
                <td className="px-5 py-4">{ticket.owner}</td>
                <td className="px-5 py-4">{ticket.priority}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(ticket.estimate)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {ticket.status.replace(/_/g, ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
