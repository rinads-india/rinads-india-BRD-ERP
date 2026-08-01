import { notFound } from 'next/navigation';
import { ActivityTimeline } from '@/components/pipeline/activity-timeline';
import { ClearanceBoard } from '@/components/pipeline/clearance-board';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function ClearanceStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 2);

  return (
    <StageShell
      title="Parallel clearance allocation"
      stageNumber={2}
      description="Coordinate stock, exchange, finance, corporate, and document clearances in parallel before invoice generation."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
    >
      <ClearanceBoard items={pipelineBooking.clearanceItems} />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="bg-[#F1EEFB]/55 dark:bg-[#171325]/25">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7C3AED]">Allocation result</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">VIN ready for accounts</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            The assigned vehicle, exchange evaluation, finance advice, corporate benefit, and customer document
            packet are cleared for invoice preparation.
          </p>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Clearance activity</h2>
          <div className="mt-5">
            <ActivityTimeline items={pipelineBooking.activities.slice(1)} />
          </div>
        </Card>
      </div>
    </StageShell>
  );
}
