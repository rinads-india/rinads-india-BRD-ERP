import type { BookingPipelineStage } from '@brd-one/domain-sales';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';
import { WorkflowStepper } from '@/components/pipeline/workflow-stepper';
import { SummaryStrip, type BookingSummaryStrip } from '@/components/pipeline/summary-strip';
import { bookingStageHref, pipelineStageOrder } from '@/components/pipeline/stage-routes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function StageShell({
  title,
  stageNumber,
  stageOf = 7,
  description,
  bookingId,
  stages,
  summary,
  children,
  previousHref,
  nextHref,
  nextLabel = 'Save & Continue',
}: {
  title: string;
  stageNumber: number;
  stageOf?: number;
  description: string;
  bookingId: string;
  stages: readonly BookingPipelineStage[];
  summary: BookingSummaryStrip;
  children: ReactNode;
  previousHref?: string;
  nextHref?: string;
  nextLabel?: string;
}) {
  const currentCode = pipelineStageOrder[stageNumber - 1];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {title}
        </h1>
        <span className="inline-flex items-center rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#7C3AED]">
          Stage {stageNumber} of {stageOf}
        </span>
      </div>
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>

      <Card className="space-y-5">
        <WorkflowStepper stages={stages} currentCode={currentCode} bookingId={bookingId} />
        <SummaryStrip summary={summary} />
      </Card>

      {children}

      <Card className="flex flex-col gap-3 border-[#7C3AED]/20 bg-[#F1EEFB]/45 sm:flex-row sm:items-center sm:justify-between dark:bg-[#171325]/25">
        {previousHref ? (
          <Link href={previousHref}>
            <Button type="button" variant="outline" className="w-full sm:w-auto">
              <ArrowLeft className="size-4" />
              Previous Stage
            </Button>
          </Link>
        ) : (
          <Button type="button" variant="outline" disabled className="w-full sm:w-auto">
            <ArrowLeft className="size-4" />
            Previous Stage
          </Button>
        )}

        {nextHref ? (
          <Link href={nextHref}>
            <Button type="button" variant="copper" className="w-full sm:w-auto">
              {nextLabel}
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        ) : (
          <Link href={bookingStageHref(bookingId, currentCode)}>
            <Button type="button" variant="copper" className="w-full sm:w-auto">
              {nextLabel}
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        )}
      </Card>
    </div>
  );
}
