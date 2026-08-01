import Link from 'next/link';
import { Award, BellRing, FileArchive, PlusCircle, Trophy } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ActivityTimeline } from '@/components/pipeline/activity-timeline';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function ClosedWonStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 7);

  return (
    <StageShell
      title="Closed won"
      stageNumber={7}
      description="Seal the won booking with lifecycle proof, NPS, document vault, revenue/profit, service reminders, and the next booking CTA."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
      nextLabel="Create New Booking"
    >
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <Trophy className="size-10 text-[#7C3AED]" />
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]">
            WON
          </div>
          <h2 className="mt-5 font-display text-4xl font-semibold">Booking closed successfully</h2>
          <p className="mt-3 text-sm leading-6 text-[#F1EEFB]/72">
            Revenue has been booked, ownership documents are vaulted, reminders are active, and customer success can
            continue through service and renewal touchpoints.
          </p>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Lifecycle timeline</h2>
          <div className="mt-5">
            <ActivityTimeline items={pipelineBooking.lifecycleTimeline} />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card>
          <Award className="size-8 text-[#7C3AED]" />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">NPS</p>
          <p className="mt-2 font-display text-5xl font-semibold">{pipelineBooking.closedWon.nps}</p>
          <p className="mt-2 text-sm text-muted-foreground">Promoter-grade handover sentiment</p>
        </Card>

        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Revenue</p>
          <p className="mt-5 font-display text-3xl font-semibold">{formatINR(pipelineBooking.closedWon.revenue)}</p>
          <p className="mt-2 text-sm text-muted-foreground">Booked to accounts</p>
        </Card>

        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Gross profit</p>
          <p className="mt-5 font-display text-3xl font-semibold">
            {formatINR(pipelineBooking.closedWon.grossProfit)}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Vehicle, insurance, and accessories</p>
        </Card>

        <Card>
          <BellRing className="size-8 text-[#7C3AED]" />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Service reminders
          </p>
          <p className="mt-2 text-sm font-bold">First service: {pipelineBooking.closedWon.firstServiceDue}</p>
          <p className="mt-2 text-sm font-bold">Insurance: {pipelineBooking.closedWon.insuranceRenewal}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7C3AED]">Docs vault</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">Ownership documents sealed</h2>
            </div>
            <StatusBadge status="approved" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pipelineBooking.documentsVault.map((document) => (
              <div key={document} className="rounded-3xl border border-border bg-card/75 p-4">
                <FileArchive className="size-5 text-[#7C3AED]" />
                <p className="mt-3 text-sm font-bold">{document}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col justify-between bg-[#F1EEFB]/55 dark:bg-[#171325]/25">
          <div>
            <PlusCircle className="size-9 text-[#7C3AED]" />
            <h2 className="mt-5 font-display text-3xl font-semibold">Create the next booking</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Start a fresh booking pipeline using the same stage discipline and BRD CAR WORLD controls.
            </p>
          </div>
          <Link href="/sales/bookings" className="mt-6">
            <Button type="button" variant="copper" className="w-full">
              Create New Booking
            </Button>
          </Link>
        </Card>
      </div>
    </StageShell>
  );
}
