import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { churnRisks } from '@/lib/fixtures/ai';

export default function AiChurnPage() {
  const criticalRisks = churnRisks.filter((risk) => risk.riskBand === 'critical').length;
  const averageRisk = Math.round(churnRisks.reduce((sum, risk) => sum + risk.riskScore, 0) / churnRisks.length);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / Churn"
        title="At-risk customer queue"
        description="Customer retention signals combining service gaps, PSF sentiment, renewal leakage, and recommended save actions."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">At-risk customers</p>
          <p className="mt-4 font-display text-4xl font-semibold">{churnRisks.length}</p>
          <p className="mt-2 text-sm text-[#F4EBDD]/72">Seeded watch list</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Critical risks</p>
          <p className="mt-4 font-display text-4xl font-semibold">{criticalRisks}</p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Manager intervention</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Average risk score</p>
          <p className="mt-4 font-display text-4xl font-semibold">{averageRisk}</p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Across queue</p>
        </Card>
      </div>

      <DataTableShell title="Churn risks" description="Fixture response shape for `/api/v1/ai/churn`.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Risk</th>
              <th className="px-5 py-4">Predicted reason</th>
              <th className="px-5 py-4">Next best action</th>
              <th className="px-5 py-4">Owner</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {churnRisks.map((risk) => (
              <tr key={risk.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{risk.customerName}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{risk.customerId} / {risk.branch}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{risk.vehicle}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{risk.daysSinceService} days since service</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
                    {risk.riskBand} / {risk.riskScore}
                  </span>
                </td>
                <td className="px-5 py-4 max-w-sm text-muted-foreground">{risk.predictedReason}</td>
                <td className="px-5 py-4 max-w-sm font-semibold">{risk.nextBestAction}</td>
                <td className="px-5 py-4">{risk.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
