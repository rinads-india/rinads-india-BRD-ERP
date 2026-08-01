import { CheckCircle2, ClipboardCheck, FileCheck2 } from 'lucide-react';
import { notFound } from 'next/navigation';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function FitmentPdiStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 5);

  return (
    <StageShell
      title="Fitment and PDI"
      stageNumber={5}
      description="Confirm accessories, workshop fitment, final PDI quality checks, and delivery documents before customer handover."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden p-0">
          <div className="border-b border-border/80 px-5 py-4">
            <h2 className="font-display text-2xl font-semibold">Accessories fitted</h2>
            <p className="mt-1 text-sm text-muted-foreground">Workshop fitment table for delivery readiness.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <tr>
                  <th className="px-5 py-4">Accessory</th>
                  <th className="px-5 py-4">Technician</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pipelineBooking.accessories.map((accessory) => (
                  <tr key={accessory.item}>
                    <td className="px-5 py-4 font-semibold">{accessory.item}</td>
                    <td className="px-5 py-4 text-muted-foreground">{accessory.technician}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status="approved" label={accessory.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="bg-[#171325] text-[#F1EEFB]">
          <ClipboardCheck className="size-8 text-[#7C3AED]" />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">PDI checklist</p>
          <p className="mt-2 font-display text-6xl font-semibold">100%</p>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-full rounded-full bg-[#7C3AED]" />
          </div>
          <p className="mt-4 text-sm leading-6 text-[#F1EEFB]/72">
            Final PDI is complete with workshop QA sign-off and road test notes attached.
          </p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-2xl font-semibold">PDI checks</h2>
          <div className="mt-5 space-y-3">
            {pipelineBooking.pdiChecklist.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-3xl border border-border bg-card/75 p-4">
                <CheckCircle2 className="size-5 text-[#7C3AED]" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Fitment documents</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {['Accessory fitment report', 'PDI certificate', 'Road test sheet', 'Photo proof'].map((document) => (
              <div key={document} className="rounded-3xl border border-border bg-card/75 p-4">
                <FileCheck2 className="size-5 text-[#7C3AED]" />
                <p className="mt-3 text-sm font-bold">{document}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </StageShell>
  );
}
