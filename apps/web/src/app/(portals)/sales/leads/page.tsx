import Link from 'next/link';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { SectionHeader } from '@/components/ui/card';
import { formatIndianPhone, formatINR } from '@/lib/formatters';
import { leads, pipelineStages } from '@/lib/fixtures/sales';

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Sales / Leads"
        title="Status pipeline with disciplined ageing"
        description="Realistic BRD Group lead fixtures for NEXA Thrissur with source, model, owner, ageing, and next conversion stage."
      />

      <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
        {pipelineStages.map((stage) => {
          const stageLeads = leads.filter((lead) => lead.status === stage);
          const value = stageLeads.reduce((sum, lead) => sum + lead.value, 0);

          return (
            <div key={stage} className="rounded-[1.25rem] border border-border bg-card/75 p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{stage}</p>
              <p className="mt-4 font-display text-3xl font-semibold">{stageLeads.length}</p>
              <p className="mt-1 text-xs font-semibold text-[#B87333]">{formatINR(value)}</p>
            </div>
          );
        })}
      </div>

      <DataTableShell title="Lead command table" description="Prepared for AG Grid saved views and inline follow-up actions.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Lead ID</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Source</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4">Age</th>
              <th className="px-5 py-4 text-right">Deal value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <Link href="/sales/customers/CUS-10248" className="font-bold text-[#0B3D3A] underline-offset-4 hover:underline dark:text-[#F4EBDD]">
                    {lead.id}
                  </Link>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{lead.name}</p>
                  <p className="text-xs text-muted-foreground">{formatIndianPhone(lead.phone)}</p>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{lead.source}</td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{lead.model}</p>
                  <p className="text-xs text-muted-foreground">{lead.variant}</p>
                </td>
                <td className="px-5 py-4">{lead.owner}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">
                    {lead.ageHours}h
                  </span>
                </td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(lead.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
