import { notFound } from 'next/navigation';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { marketingCampaigns } from '@/lib/fixtures/marketing';

export default async function MarketingCampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = marketingCampaigns.find((item) => item.id === id);

  if (!campaign) {
    notFound();
  }

  const conversion = campaign.leads === 0 ? 0 : (campaign.bookings / campaign.leads) * 100;
  const spendPercent = Math.round((campaign.spend / campaign.budget) * 100);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Marketing / Campaign detail"
        title={campaign.name}
        description={campaign.objective}
      />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">{campaign.id}</p>
          <h2 className="mt-4 font-display text-4xl font-semibold">{campaign.branch}</h2>
          <p className="mt-2 text-[#F4EBDD]/72">{campaign.channel}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F4EBDD]/58">Owner</p>
              <p className="mt-1 font-bold">{campaign.owner}</p>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F4EBDD]/58">Spend</p>
              <p className="mt-1 font-bold">{spendPercent}%</p>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <p className="text-sm text-[#F4EBDD]/58">Status</p>
              <p className="mt-1 font-bold">{campaign.status.replace(/_/g, ' ')}</p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B87333]">Audience</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Targeting and economics</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{campaign.audience}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-border bg-card/75 p-4">
              <p className="text-sm text-muted-foreground">CPL</p>
              <p className="mt-1 font-bold">{formatINR(campaign.cpl)}</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/75 p-4">
              <p className="text-sm text-muted-foreground">Conversion</p>
              <p className="mt-1 font-bold">{conversion.toFixed(1)}%</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/75 p-4">
              <p className="text-sm text-muted-foreground">ROI</p>
              <p className="mt-1 font-bold">{campaign.roi.toFixed(1)}x</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Budget</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(campaign.budget)}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Spend</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(campaign.spend)}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Leads</p>
          <p className="mt-4 font-display text-4xl font-semibold">{campaign.leads}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Revenue</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(campaign.revenue)}</p>
        </Card>
      </div>

      <DataTableShell title="Attribution lines" description="Source-level lead and booking credit for this campaign.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Source</th>
              <th className="px-5 py-4 text-right">Leads</th>
              <th className="px-5 py-4 text-right">Bookings</th>
              <th className="px-5 py-4 text-right">Booking rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {campaign.attribution.map((line) => (
              <tr key={line.source} className="hover:bg-secondary/35">
                <td className="px-5 py-4 font-bold">{line.source}</td>
                <td className="px-5 py-4 text-right">{line.leads}</td>
                <td className="px-5 py-4 text-right font-bold">{line.bookings}</td>
                <td className="px-5 py-4 text-right text-[#B87333]">{((line.bookings / line.leads) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
