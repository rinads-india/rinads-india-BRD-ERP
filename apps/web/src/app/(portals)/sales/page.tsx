import Link from 'next/link';
import { ArrowRight, CalendarCheck2, CarFront, IndianRupee, UsersRound } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { leads } from '@/lib/fixtures/sales';

const salesMetrics = [
  { label: 'Open leads', value: 186, delta: '36 hot prospects' },
  { label: 'Followups due', value: 42, delta: '12 overdue' },
  { label: 'Test drives today', value: 18, delta: '+5 vs plan' },
  { label: 'Bookings MTD', value: 386, delta: '+8.1% vs last month' },
];

const modules = [
  { title: 'Leads', href: '/sales/leads', icon: UsersRound, copy: 'Capture, score, assign, and age every enquiry.' },
  { title: 'Quotations', href: '/sales/leads', icon: IndianRupee, copy: 'Variant offers, accessories, exchange, finance.' },
  { title: 'Test drives', href: '/sales/leads', icon: CalendarCheck2, copy: 'Slots, demos, feedback, next action.' },
  { title: 'Bookings', href: '/sales/bookings', icon: CarFront, copy: 'Seven-stage booking pipeline from verification to closed won.' },
];

export default function SalesPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Sales portal"
        title="Lead-to-delivery operating desk for NEXA Thrissur"
        description="Clean sales density for enquiries, followups, customers, quotations, test drives, bookings, and allocation readiness."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {salesMetrics.map((metric) => (
          <KpiCard key={metric.label} {...metric} />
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
                  Open module <ArrowRight className="size-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <DataTableShell title="Priority sales board" description="Mock dense table; AG Grid will replace this shell.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Lead</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.slice(0, 4).map((lead) => (
              <tr key={lead.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4 font-bold">{lead.id}</td>
                <td className="px-5 py-4">{lead.name}</td>
                <td className="px-5 py-4 text-muted-foreground">
                  {lead.model} · {lead.variant}
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {lead.status}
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
