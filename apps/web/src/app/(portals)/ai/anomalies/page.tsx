import { AlertTriangle } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { anomalies } from '@/lib/fixtures/ai';

export default function AiAnomaliesPage() {
  const openEvents = anomalies.filter((anomaly) => anomaly.status === 'open').length;
  const criticalEvents = anomalies.filter((anomaly) => anomaly.severity === 'critical').length;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / Anomalies"
        title="Anomaly event list"
        description="Metric deviations detected across BRD CAR WORLD sales, marketing, and workshop signals with ownership and explanations."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Anomaly events</p>
          <p className="mt-4 font-display text-4xl font-semibold">{anomalies.length}</p>
          <p className="mt-2 text-sm text-[#F1EEFB]/72">Watched by AI command center</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Open</p>
          <p className="mt-4 font-display text-4xl font-semibold">{openEvents}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Require action</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Critical</p>
          <p className="mt-4 font-display text-4xl font-semibold">{criticalEvents}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Escalated severity</p>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {anomalies.map((anomaly) => (
          <Card key={anomaly.id} className="h-full">
            <div className="flex items-start justify-between gap-3">
              <AlertTriangle className="size-6 shrink-0 text-[#7C3AED]" />
              <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                {anomaly.severity}
              </span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold">{anomaly.title}</h2>
            <p className="mt-2 text-sm font-semibold text-muted-foreground">{anomaly.branch} / {anomaly.domain}</p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{anomaly.explanation}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-secondary/60 p-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Expected</p>
                <p className="mt-2 font-display text-2xl font-semibold">{anomaly.expected}</p>
              </div>
              <div className="rounded-2xl bg-[#7C3AED]/12 p-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED]">Observed</p>
                <p className="mt-2 font-display text-2xl font-semibold text-[#7C3AED]">{anomaly.observed}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <DataTableShell title="Anomaly register" description="Fixture response shape for `/api/v1/ai/anomalies`.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Detected</th>
              <th className="px-5 py-4">Event</th>
              <th className="px-5 py-4">Metric</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Owner</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {anomalies.map((anomaly) => (
              <tr key={anomaly.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">{new Date(anomaly.detectedAt).toLocaleString('en-IN')}</td>
                <td className="px-5 py-4">
                  <p className="font-bold">{anomaly.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{anomaly.id}</p>
                </td>
                <td className="px-5 py-4">
                  {anomaly.metric}: {anomaly.expected} to <span className="font-bold text-[#7C3AED]">{anomaly.observed}</span>
                </td>
                <td className="px-5 py-4">{anomaly.status}</td>
                <td className="px-5 py-4 font-semibold">{anomaly.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
