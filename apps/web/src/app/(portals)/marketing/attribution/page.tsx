import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { leadAttributionMix } from '@/lib/fixtures/marketing';

export default function MarketingAttributionPage() {
  const totalLeads = leadAttributionMix.reduce((sum, source) => sum + source.leads, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Marketing / Attribution"
        title="Lead attribution mix"
        description="Channel-level lead and booking attribution ready for marketing cost and campaign source reconciliation."
      />

      <DataTableShell title="Attribution source mix" description="Source contribution to lead volume and booking outcomes across BRD Group.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Source</th>
              <th className="px-5 py-4 text-right">Leads</th>
              <th className="px-5 py-4 text-right">Mix</th>
              <th className="px-5 py-4 text-right">Bookings</th>
              <th className="px-5 py-4 text-right">Booking rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leadAttributionMix.map((source) => (
              <tr key={source.source} className="hover:bg-secondary/35">
                <td className="px-5 py-4 font-bold">{source.source}</td>
                <td className="px-5 py-4 text-right">{source.leads}</td>
                <td className="px-5 py-4 text-right">{((source.leads / totalLeads) * 100).toFixed(1)}%</td>
                <td className="px-5 py-4 text-right font-bold">{source.bookings}</td>
                <td className="px-5 py-4 text-right text-[#B87333]">
                  {((source.bookings / source.leads) * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
