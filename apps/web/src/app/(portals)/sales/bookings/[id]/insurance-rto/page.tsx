import { CarFront, FileBadge2, ShieldCheck } from 'lucide-react';
import { notFound } from 'next/navigation';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function InsuranceRtoStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 4);

  return (
    <StageShell
      title="Insurance and RTO"
      stageNumber={4}
      description="Complete policy issuance, road tax payment, RTO packet movement, and HSRP readiness before fitment and PDI."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <ShieldCheck className="size-8 text-[#B87333]" />
          <div className="mt-5 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Insurance</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">Policy completed</h2>
            </div>
            <StatusBadge status="approved" />
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">{pipelineBooking.insuranceRto.insurer}</p>
          <p className="mt-3 rounded-2xl bg-secondary p-4 text-sm font-bold">
            {pipelineBooking.insuranceRto.policy}
          </p>
        </Card>

        <Card>
          <FileBadge2 className="size-8 text-[#B87333]" />
          <div className="mt-5 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">RTO</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">Road tax paid</h2>
            </div>
            <StatusBadge status="approved" />
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">{pipelineBooking.insuranceRto.rto}</p>
          <p className="mt-3 rounded-2xl bg-secondary p-4 text-sm font-bold">
            Road tax {formatINR(pipelineBooking.insuranceRto.roadTax)}
          </p>
        </Card>

        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <CarFront className="size-8 text-[#B87333]" />
          <div className="mt-5 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">HSRP</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">Fitment tracker</h2>
            </div>
            <StatusBadge status="in_progress" />
          </div>
          <div className="mt-7">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#F4EBDD]/72">Vendor progress</span>
              <span className="font-bold">{pipelineBooking.insuranceRto.hsrpProgress}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#B87333]"
                style={{ width: `${pipelineBooking.insuranceRto.hsrpProgress}%` }}
              />
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-[#F4EBDD]/72">
            HSRP request is in progress and visible to the delivery bay for final readiness checks.
          </p>
        </Card>
      </div>
    </StageShell>
  );
}
