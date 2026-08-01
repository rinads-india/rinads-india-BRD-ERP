import Link from 'next/link';
import { ArrowRight, CalendarDays, Megaphone, PieChart, Target } from 'lucide-react';
import { MarketingCharts } from '@/components/charts/marketing-charts';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { marketingCampaigns, marketingKpis } from '@/lib/fixtures/marketing';

const modules = [
  { title: 'Campaigns', href: '/marketing/campaigns', icon: Megaphone, copy: 'Budget, spend, CPL, ROI, and booking attribution.' },
  { title: 'Events', href: '/marketing/events', icon: CalendarDays, copy: 'Mall activations, trail drives, campus desks, and follow-up.' },
  { title: 'Attribution', href: '/marketing/attribution', icon: PieChart, copy: 'Lead source mix, booking credit, and channel economics.' },
  { title: 'Targets', href: '/marketing/campaigns', icon: Target, copy: 'Campaign objectives tied to model and branch targets.' },
];

export default function MarketingDashboardPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Marketing portal"
        title="Campaign command desk for BRD Group demand generation"
        description="Active campaigns, cost per lead, ROI, event pipeline, and attribution mix across BRD CAR WORLD marketing operations."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {marketingKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link key={module.title} href={module.href}>
              <Card className="h-full transition hover:-translate-y-1 hover:border-[#7C3AED]/45">
                <Icon className="size-7 text-[#7C3AED]" />
                <h2 className="mt-5 font-display text-2xl font-semibold">{module.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{module.copy}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#7C3AED]">
                  Open workspace <ArrowRight className="size-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <MarketingCharts />

      <DataTableShell title="Active campaign control" description="Production-shaped campaign rows ready for marketing domain persistence.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Campaign</th>
              <th className="px-5 py-4">Branch / Channel</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4 text-right">Leads</th>
              <th className="px-5 py-4 text-right">CPL</th>
              <th className="px-5 py-4 text-right">ROI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {marketingCampaigns.filter((campaign) => campaign.status === 'active').map((campaign) => (
              <tr key={campaign.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <Link href={`/marketing/campaigns/${campaign.id}`} className="font-bold text-[#171325] underline-offset-4 hover:underline dark:text-[#F1EEFB]">
                    {campaign.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">{campaign.id}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{campaign.branch}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{campaign.channel}</p>
                </td>
                <td className="px-5 py-4">{campaign.owner}</td>
                <td className="px-5 py-4 text-right font-bold">{campaign.leads}</td>
                <td className="px-5 py-4 text-right">{formatINR(campaign.cpl)}</td>
                <td className="px-5 py-4 text-right font-bold text-[#7C3AED]">{campaign.roi.toFixed(1)}x</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
