import Link from 'next/link';
import { ArrowRight, CalendarDays, CarFront, IndianRupee, ShieldCheck } from 'lucide-react';
import { ActivityTimeline } from '@/components/pipeline/activity-timeline';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { SummaryStrip } from '@/components/pipeline/summary-strip';
import { bookingStageHref } from '@/components/pipeline/stage-routes';
import { WorkflowStepper } from '@/components/pipeline/workflow-stepper';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { notFound } from 'next/navigation';
import { bookingSummary } from './stage-data';

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Booking lifecycle"
        title={`${pipelineBooking.id} · ${pipelineBooking.vehicle.model}`}
        description="A single operational view of the booking pipeline with quick jumps into each controlled stage."
      />

      <Card className="space-y-5">
        <WorkflowStepper
          stages={pipelineBooking.stages}
          currentCode={pipelineBooking.currentStage}
          bookingId={pipelineBooking.id}
        />
        <SummaryStrip summary={bookingSummary(pipelineBooking)} />
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <CarFront className="size-10 text-[#7C3AED]" />
          <h2 className="mt-6 font-display text-4xl font-semibold">
            {pipelineBooking.vehicle.model} {pipelineBooking.vehicle.variant}
          </h2>
          <p className="mt-2 text-[#F1EEFB]/68">{pipelineBooking.vehicle.color}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <CalendarDays className="size-5 text-[#7C3AED]" />
              <p className="mt-3 text-sm text-[#F1EEFB]/58">Expected delivery</p>
              <p className="mt-1 font-bold">{pipelineBooking.expectedDelivery}</p>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <IndianRupee className="size-5 text-[#7C3AED]" />
              <p className="mt-3 text-sm text-[#F1EEFB]/58">On-road amount</p>
              <p className="mt-1 font-bold">{formatINR(pipelineBooking.amount)}</p>
            </div>
            <div className="rounded-3xl bg-white/[0.07] p-4">
              <ShieldCheck className="size-5 text-[#7C3AED]" />
              <p className="mt-3 text-sm text-[#F1EEFB]/58">SLA compliance</p>
              <p className="mt-1 font-bold">{pipelineBooking.sla}</p>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Jump to stage</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {pipelineBooking.stages.map((stage, index) => (
              <Link key={stage.code} href={bookingStageHref(pipelineBooking.id, stage.code)}>
                <div className="h-full rounded-3xl border border-border/80 bg-card/75 p-4 transition hover:-translate-y-0.5 hover:border-[#7C3AED]/50">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        Stage {index + 1}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold">{stage.label}</h3>
                    </div>
                    <StatusBadge status={stage.status} />
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{stage.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#7C3AED]">
                    Open stage <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7C3AED]">Activity feed</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Latest pipeline movement</h2>
          </div>
          <StatusBadge status="in_progress" label={pipelineBooking.status} />
        </div>
        <div className="mt-6">
          <ActivityTimeline items={pipelineBooking.activities} />
        </div>
      </Card>
    </div>
  );
}
