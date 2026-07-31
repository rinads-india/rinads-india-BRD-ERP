import { ActivityTimeline } from '@/components/pipeline/activity-timeline';
import { ClearanceBoard } from '@/components/pipeline/clearance-board';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { pipelineBooking } from '@/lib/fixtures/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default function ClearanceStagePage() {
  const navigation = stageNavigation(2);

  return (
    <StageShell
      title="Parallel clearance allocation"
      stageNumber={2}
      description="Coordinate stock, exchange, finance, corporate, and document clearances in parallel before invoice generation."
      bookingId={pipelineBooking.id}
      summary={bookingSummary}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
    >
      <ClearanceBoard items={pipelineBooking.clearanceItems} />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="bg-[#F4EBDD]/55 dark:bg-[#0B3D3A]/25">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B87333]">Allocation result</p>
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
