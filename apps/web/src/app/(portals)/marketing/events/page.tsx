import { CalendarDays } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { marketingEvents } from '@/lib/fixtures/marketing';

const eventDate = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

export default function MarketingEventsPage() {
  const pipelineBudget = marketingEvents.reduce((sum, event) => sum + event.budget, 0);
  const capturedLeads = marketingEvents.reduce((sum, event) => sum + event.leadsCaptured, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Marketing / Events"
        title="Event pipeline"
        description="Mall activations, trail previews, and campus finance desks with lead capture and budget control."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <CalendarDays className="size-8 text-[#7C3AED]" />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Events</p>
          <p className="mt-2 font-display text-5xl font-semibold">{marketingEvents.length}</p>
          <p className="mt-2 text-sm text-[#F1EEFB]/72">Planned and active dealer events</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Pipeline budget</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(pipelineBudget)}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Vendor and venue spend</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Captured leads</p>
          <p className="mt-4 font-display text-4xl font-semibold">{capturedLeads}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">From events in follow-up</p>
        </Card>
      </div>

      <DataTableShell title="Event calendar" description="Production-shaped activation rows for marketing operations and sales follow-up.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Event</th>
              <th className="px-5 py-4">Venue</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4 text-right">Target</th>
              <th className="px-5 py-4 text-right">Captured</th>
              <th className="px-5 py-4 text-right">Budget</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {marketingEvents.map((event) => (
              <tr key={event.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{event.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {event.id} · {eventDate.format(new Date(event.eventDate))}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{event.venue}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{event.branch}</p>
                </td>
                <td className="px-5 py-4">{event.owner}</td>
                <td className="px-5 py-4 text-right">{event.leadsTarget}</td>
                <td className="px-5 py-4 text-right font-bold">{event.leadsCaptured}</td>
                <td className="px-5 py-4 text-right">{formatINR(event.budget)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
