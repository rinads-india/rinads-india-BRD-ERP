import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  BrainCircuit,
  CarFront,
  Lightbulb,
  LineChart,
  Search,
  ShieldAlert,
  Target,
  TrendingUp,
} from 'lucide-react';
import { AiCommandCharts } from '@/components/charts/ai-command-charts';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { aiKpis, anomalies, recommendations, usageCostDaily } from '@/lib/fixtures/ai';

const modules = [
  { title: 'RAG', href: '/ai/rag', icon: Search, copy: 'Ask grounded dealership questions with citations.' },
  { title: 'Lead Scoring', href: '/ai/lead-scoring', icon: Target, copy: 'Prioritized leads, model lift, and next action.' },
  { title: 'Allocation', href: '/ai/allocation', icon: CarFront, copy: 'Booking-to-VIN suggestions and confidence.' },
  { title: 'Churn', href: '/ai/churn', icon: ShieldAlert, copy: 'At-risk owners and service save actions.' },
  { title: 'Forecasts', href: '/ai/forecasts', icon: LineChart, copy: 'Bookings and deliveries forecast versus actual.' },
  { title: 'Anomalies', href: '/ai/anomalies', icon: AlertTriangle, copy: 'Open metric events requiring owner action.' },
  { title: 'Recommendations', href: '/ai/recommendations', icon: Lightbulb, copy: 'Next best action cards ranked by impact.' },
  { title: 'Usage', href: '/ai', icon: BrainCircuit, copy: 'Inference volume, cost, and RAG usage trend.' },
];

export default function AiCommandCenterPage() {
  const latestUsage = usageCostDaily.at(-1);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI Command Center"
        title="BRD Group AI operating console"
        description="Lead scoring, allocation, churn, forecasts, anomaly detection, RAG answers, next best actions, and AI usage/cost for the dealership group."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {aiKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <Card className="bg-[#171325] text-[#F1EEFB]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Bot className="size-8 text-[#7C3AED]" />
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F1EEFB]/58">Production-shaped AI services</p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold">Validated fixtures now, domain-ai composition when available</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-[#F1EEFB]/72">
              APIs use the same route guard and response envelope as other BRD CAR WORLD modules. The server composition root can swap from fixture responses to
              `@brd-one/domain-ai` with an in-memory vector store and provider router when the package and provider keys are present.
            </p>
          </div>
          <div className="rounded-3xl bg-[#F1EEFB]/10 p-5">
            <p className="text-sm font-semibold text-[#F1EEFB]/64">Today</p>
            <p className="mt-2 font-display text-4xl font-semibold">{formatINR(latestUsage?.costInr ?? 0)}</p>
            <p className="mt-1 text-sm text-[#F1EEFB]/72">{latestUsage?.inferences.toLocaleString('en-IN')} inferences</p>
          </div>
        </div>
      </Card>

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
                  Open AI workspace <ArrowRight className="size-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <AiCommandCharts />

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <DataTableShell title="Open anomaly watch" description="Highest-priority AI events across sales, marketing, and workshop operations.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Event</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4">Metric</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {anomalies.map((anomaly) => (
                <tr key={anomaly.id} className="hover:bg-secondary/35">
                  <td className="px-5 py-4">
                    <p className="font-bold">{anomaly.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{anomaly.severity}</p>
                  </td>
                  <td className="px-5 py-4">{anomaly.branch}</td>
                  <td className="px-5 py-4">
                    {anomaly.metric}: <span className="font-bold text-[#7C3AED]">{anomaly.observed}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                      {anomaly.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataTableShell>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Next best actions</h2>
          <div className="mt-5 space-y-4">
            {recommendations.slice(0, 3).map((recommendation) => (
              <div key={recommendation.id} className="rounded-3xl bg-secondary/45 p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold">{recommendation.title}</h3>
                  <TrendingUp className="size-5 shrink-0 text-[#7C3AED]" />
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{recommendation.impact}</p>
                <p className="mt-3 text-sm font-bold text-[#171325] dark:text-[#F1EEFB]">{formatINR(recommendation.expectedValueInr)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
