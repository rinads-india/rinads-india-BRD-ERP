import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatPercent } from '@/lib/formatters';
import { allocationSuggestions } from '@/lib/fixtures/ai';

export default function AiAllocationPage() {
  const averageConfidence =
    allocationSuggestions.reduce((sum, suggestion) => sum + suggestion.confidence, 0) / allocationSuggestions.length;
  const immediateMatches = allocationSuggestions.filter((suggestion) => suggestion.etaDays <= 1).length;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / Allocation"
        title="Booking to VIN suggestions"
        description="AI allocation recommendations match customer promises, ageing, stock location, variant/color fit, and delivery confidence."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Suggested matches</p>
          <p className="mt-4 font-display text-4xl font-semibold">{allocationSuggestions.length}</p>
          <p className="mt-2 text-sm text-[#F1EEFB]/72">Ready for allocation review</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Avg confidence</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatPercent(averageConfidence * 100)}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Model confidence</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Immediate fit</p>
          <p className="mt-4 font-display text-4xl font-semibold">{immediateMatches}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">ETA one day or less</p>
        </Card>
      </div>

      <DataTableShell title="Allocation suggestions" description="Fixture response shape for `/api/v1/ai/allocations`.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Booking</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Suggested VIN</th>
              <th className="px-5 py-4">Priority</th>
              <th className="px-5 py-4">ETA</th>
              <th className="px-5 py-4">Rationale</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {allocationSuggestions.map((suggestion) => (
              <tr key={suggestion.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{suggestion.customerName}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{suggestion.bookingId} / {suggestion.branch}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{suggestion.model}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{suggestion.variant} / {suggestion.requestedColor}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-mono text-xs font-bold">{suggestion.suggestedVin}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{suggestion.yard}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {suggestion.priorityScore}
                  </span>
                </td>
                <td className="px-5 py-4 font-bold">{suggestion.etaDays} days</td>
                <td className="px-5 py-4 max-w-md text-muted-foreground">{suggestion.rationale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
