import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { marketingCampaigns } from '@/lib/fixtures/marketing';

export default function MarketingCampaignsPage() {
  const totalSpend = marketingCampaigns.reduce((sum, campaign) => sum + campaign.spend, 0);
  const totalLeads = marketingCampaigns.reduce((sum, campaign) => sum + campaign.leads, 0);
  const totalBookings = marketingCampaigns.reduce((sum, campaign) => sum + campaign.bookings, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Marketing / Campaigns"
        title="Campaign list"
        description="Group campaign register with budget, spend, lead, booking, CPL, and ROI readiness."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">Spend MTD</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(totalSpend)}</p>
          <p className="mt-2 text-sm text-[#F4EBDD]/72">Across active and planned campaigns</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Attributed leads</p>
          <p className="mt-4 font-display text-4xl font-semibold">{totalLeads}</p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">All campaign sources</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Bookings</p>
          <p className="mt-4 font-display text-4xl font-semibold">{totalBookings}</p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Attributed campaign wins</p>
        </Card>
      </div>

      <DataTableShell title="Campaign register" description="Fixture-backed marketing campaign list for future domain package integration.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Campaign</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4 text-right">Budget</th>
              <th className="px-5 py-4 text-right">Spend</th>
              <th className="px-5 py-4 text-right">Bookings</th>
              <th className="px-5 py-4 text-right">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {marketingCampaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <Link href={`/marketing/campaigns/${campaign.id}`} className="font-bold text-[#0B3D3A] underline-offset-4 hover:underline dark:text-[#F4EBDD]">
                    {campaign.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">{campaign.id}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
                    {campaign.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td className="px-5 py-4">{campaign.branch}</td>
                <td className="px-5 py-4 text-right">{formatINR(campaign.budget)}</td>
                <td className="px-5 py-4 text-right font-semibold">{formatINR(campaign.spend)}</td>
                <td className="px-5 py-4 text-right font-bold">{campaign.bookings}</td>
                <td className="px-5 py-4 text-right">
                  <Link href={`/marketing/campaigns/${campaign.id}`} className="inline-flex items-center gap-2 font-bold text-[#B87333]">
                    Detail <ArrowRight className="size-4" />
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
