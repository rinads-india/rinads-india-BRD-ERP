import { CheckCircle2, Lightbulb } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { recommendations } from '@/lib/fixtures/ai';

export default function AiRecommendationsPage() {
  const totalExpectedValue = recommendations.reduce((sum, recommendation) => sum + recommendation.expectedValueInr, 0);
  const criticalCount = recommendations.filter((recommendation) => recommendation.priority === 'critical').length;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / Recommendations"
        title="Next best action cards"
        description="Prioritized AI recommendations across sales, marketing, and customer care with expected value, effort, action, and rationale."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Expected value</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(totalExpectedValue)}</p>
          <p className="mt-2 text-sm text-[#F1EEFB]/72">Across recommended actions</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">NBA cards</p>
          <p className="mt-4 font-display text-4xl font-semibold">{recommendations.length}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Ready for owner review</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Critical</p>
          <p className="mt-4 font-display text-4xl font-semibold">{criticalCount}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Highest priority</p>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {recommendations.map((recommendation) => (
          <Card key={recommendation.id} className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-3">
              <Lightbulb className="size-7 shrink-0 text-[#7C3AED]" />
              <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                {recommendation.priority}
              </span>
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold">{recommendation.title}</h2>
            <p className="mt-2 text-sm font-semibold text-muted-foreground">{recommendation.domain} / {recommendation.branch}</p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{recommendation.impact}</p>
            <div className="mt-5 rounded-3xl bg-secondary/50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">Action</p>
              <p className="mt-2 text-sm font-semibold leading-6">{recommendation.action}</p>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{recommendation.rationale}</p>
            <div className="mt-auto pt-5">
              <div className="flex items-center justify-between rounded-3xl bg-[#171325] p-4 text-[#F1EEFB]">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#F1EEFB]/58">Expected value</p>
                  <p className="mt-1 font-display text-2xl font-semibold">{formatINR(recommendation.expectedValueInr)}</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold">
                  <CheckCircle2 className="size-5 text-[#7C3AED]" />
                  {recommendation.effort} effort
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
