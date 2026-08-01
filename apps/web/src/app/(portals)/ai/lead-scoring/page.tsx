import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatPercent } from '@/lib/formatters';
import { leadScores } from '@/lib/fixtures/ai';

export default function AiLeadScoringPage() {
  const averageScore = Math.round(leadScores.reduce((sum, lead) => sum + lead.score, 0) / leadScores.length);
  const averageLift = leadScores.reduce((sum, lead) => sum + lead.scoreLift, 0) / leadScores.length;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / Lead Scoring"
        title="Lead scoring workbench"
        description="Prioritized lead rows with model score, lift, conversion probability, explainability factors, and recommended owner action."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">Average score</p>
          <p className="mt-4 font-display text-4xl font-semibold">{averageScore}</p>
          <p className="mt-2 text-sm text-[#F4EBDD]/72">Across hot AI-prioritized leads</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Average lift</p>
          <p className="mt-4 font-display text-4xl font-semibold">{averageLift.toFixed(1)} pts</p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Versus baseline scoring</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">High-intent leads</p>
          <p className="mt-4 font-display text-4xl font-semibold">{leadScores.filter((lead) => lead.score >= 80).length}</p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Score 80 and above</p>
        </Card>
      </div>

      <DataTableShell title="Scored leads" description="Validated fixture response shape for `/api/v1/ai/lead-scores`.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Lead</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Score</th>
              <th className="px-5 py-4">Probability</th>
              <th className="px-5 py-4">Factors</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leadScores.map((lead) => (
              <tr key={lead.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{lead.customerName}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{lead.leadId} / {lead.branch}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{lead.model}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{lead.segment}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
                    {lead.score} (+{lead.scoreLift.toFixed(1)})
                  </span>
                </td>
                <td className="px-5 py-4 font-bold">{formatPercent(lead.conversionProbability * 100)}</td>
                <td className="px-5 py-4 text-muted-foreground">{lead.factors.join(', ')}</td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{lead.owner}</p>
                  <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">{lead.recommendedAction}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
