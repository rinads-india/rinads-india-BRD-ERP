import Link from 'next/link';
import { ArrowRight, CalendarCheck2, ClipboardList, Gauge, ShieldCheck, Wrench } from 'lucide-react';
import { WorkshopStatusBadge } from '@/components/workshop/workshop-status-badge';
import { WorkshopTable } from '@/components/workshop/workshop-table';
import { Card, SectionHeader } from '@/components/ui/card';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { warrantyClaims, workshopAppointments, workshopBays, workshopJobCards, workshopKpis } from '@/lib/fixtures/workshop';

const modules = [
  { title: 'Appointments', href: '/workshop/appointments', icon: CalendarCheck2, copy: 'Service booking queue, advisor slots, and arrival status.' },
  { title: 'Job Cards', href: '/workshop/job-cards', icon: ClipboardList, copy: 'Repair orders, labour, parts, estimates, and promises.' },
  { title: 'Bays', href: '/workshop/bays', icon: Gauge, copy: 'Live bay load, technicians, next slots, and bottlenecks.' },
  { title: 'Warranty', href: '/workshop/warranty', icon: ShieldCheck, copy: 'OEM claim queue, ageing, approval, and settlement follow-up.' },
];

export default function WorkshopDashboardPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Workshop portal"
        title="Service workshop operating desk"
        description="Bay control, job-card throughput, appointments, warranty, AMC renewals, and service revenue for BRD CAR WORLD workshops."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        {workshopKpis.map((metric) => (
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
                  Open workspace <ArrowRight className="size-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <WorkshopTable title="Open job-card control" description="Priority repair orders by promise time and workshop status.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Job card</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Vehicle</th>
                <th className="px-5 py-4">Bay</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {workshopJobCards.map((jobCard) => (
                <tr key={jobCard.id} className="hover:bg-secondary/35">
                  <td className="px-5 py-4">
                    <Link href={`/workshop/job-cards/${jobCard.id}`} className="font-bold text-[#171325] underline-offset-4 hover:underline dark:text-[#F1EEFB]">
                      {jobCard.id}
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">{jobCard.roNumber}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold">{jobCard.customer}</td>
                  <td className="px-5 py-4 text-muted-foreground">{jobCard.vehicle}</td>
                  <td className="px-5 py-4">{jobCard.bay}</td>
                  <td className="px-5 py-4">
                    <WorkshopStatusBadge status={jobCard.status} />
                  </td>
                  <td className="px-5 py-4 text-right font-bold">{formatINR(jobCard.estimate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </WorkshopTable>

        <div className="space-y-6">
          <Card className="bg-[#171325] text-[#F1EEFB]">
            <Wrench className="size-9 text-[#7C3AED]" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Bay board</p>
            <p className="mt-2 font-display text-5xl font-semibold">86%</p>
            <p className="mt-3 text-sm leading-6 text-[#F1EEFB]/72">
              Hybrid and express bays are the current load drivers. Warranty diagnosis is waiting on parts ETA.
            </p>
          </Card>

          <Card>
            <h2 className="font-display text-2xl font-semibold">Today at a glance</h2>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-muted-foreground">Appointments checked in</span>
                <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{workshopAppointments.filter((item) => item.status !== 'scheduled').length}/{workshopAppointments.length}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-muted-foreground">Active bays</span>
                <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{workshopBays.length}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-muted-foreground">Warranty queue</span>
                <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{warrantyClaims.length}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
