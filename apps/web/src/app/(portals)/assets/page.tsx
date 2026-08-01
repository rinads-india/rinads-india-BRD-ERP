import Link from 'next/link';
import { ArrowRight, Building2, CarFront, Laptop, Wrench } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { assetKpis, demoFleet, facilitiesTickets, fixedAssets } from '@/lib/fixtures/assets';

const modules = [
  { title: 'Register', href: '/assets/register', icon: Building2, copy: 'Gross block, book value, branch, custodian, and insurance.' },
  { title: 'Demo fleet', href: '/assets/demo-fleet', icon: CarFront, copy: 'Demo car utilization, bookings, odometer, insurance, and status.' },
  { title: 'Facilities', href: '/assets/facilities', icon: Wrench, copy: 'Maintenance ticket queue for buildings and equipment.' },
  { title: 'IT', href: '/assets/it', icon: Laptop, copy: 'Assigned devices, warranty, repair, and replacement cycle.' },
];

export default function AssetsDashboardPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Assets portal"
        title="Asset register and facilities control desk"
        description="Asset register value, demo fleet utilization, open maintenance, and insurance due tracking for BRD Group."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {assetKpis.map((kpi) => (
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

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <DataTableShell title="Insurance due watch" description="Fixed assets and demo vehicles due for insurance renewal.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Asset</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4">Custodian</th>
                <th className="px-5 py-4">Insurance due</th>
                <th className="px-5 py-4 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {fixedAssets.slice(0, 3).map((asset) => (
                <tr key={asset.id} className="hover:bg-secondary/35">
                  <td className="px-5 py-4">
                    <p className="font-bold">{asset.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{asset.assetTag}</p>
                  </td>
                  <td className="px-5 py-4">{asset.branch}</td>
                  <td className="px-5 py-4 text-muted-foreground">{asset.custodian}</td>
                  <td className="px-5 py-4">{asset.insuranceDue}</td>
                  <td className="px-5 py-4 text-right font-bold">{formatINR(asset.bookValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataTableShell>

        <div className="space-y-6">
          <Card className="bg-[#171325] text-[#F1EEFB]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Demo utilization</p>
            <p className="mt-2 font-display text-5xl font-semibold">
              {Math.round(demoFleet.reduce((sum, vehicle) => sum + vehicle.utilization, 0) / demoFleet.length)}%
            </p>
            <p className="mt-3 text-sm leading-6 text-[#F1EEFB]/72">Average weekly utilization across seeded demo fleet.</p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl font-semibold">Maintenance pulse</h2>
            <div className="mt-5 space-y-4">
              {facilitiesTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-muted-foreground">{ticket.asset}</span>
                  <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{ticket.status.replace(/_/g, ' ')}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
