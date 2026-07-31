import { CheckCircle2, FileCheck2, Gauge } from 'lucide-react';
import { notFound } from 'next/navigation';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatIndianPhone, formatINR } from '@/lib/formatters';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function VerificationStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 1);

  return (
    <StageShell
      title="Customer and booking verification"
      stageNumber={1}
      description="Confirm customer identity, preferred vehicle, booking payment, credit readiness, KYC, and uploaded documents before parallel clearances begin."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      nextHref={navigation.nextHref}
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <h2 className="font-display text-2xl font-semibold">Customer profile</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input readOnly value={pipelineBooking.customer.name} aria-label="Customer name" />
            <Input readOnly value={formatIndianPhone(pipelineBooking.customer.phone)} aria-label="Phone" />
            <Input readOnly value={pipelineBooking.customer.email} aria-label="Email" />
            <Input readOnly value={pipelineBooking.customer.address} aria-label="Address" />
            <Input readOnly value={`PAN ${pipelineBooking.customer.pan}`} aria-label="PAN" />
            <Input readOnly value={pipelineBooking.customer.aadhaarStatus} aria-label="Aadhaar status" />
          </div>
        </Card>

        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <Gauge className="size-8 text-[#B87333]" />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">CIBIL gauge</p>
          <p className="mt-2 font-display text-6xl font-semibold">782</p>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[82%] rounded-full bg-[#B87333]" />
          </div>
          <p className="mt-4 text-sm leading-6 text-[#F4EBDD]/72">
            Strong credit profile. Finance clearance can proceed without manual escalation.
          </p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <h2 className="font-display text-2xl font-semibold">Vehicle preferred</h2>
          <p className="mt-4 text-lg font-bold">{pipelineBooking.vehicle.preferred}</p>
          <p className="mt-2 text-sm text-muted-foreground">{pipelineBooking.vehicle.color}</p>
          <p className="mt-6 rounded-2xl bg-secondary p-4 text-sm font-semibold">
            VIN hold: {pipelineBooking.vehicle.vin}
          </p>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Booking details</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Booking amount</span>
              <span className="font-bold">{formatINR(pipelineBooking.bookingAmount)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">On-road amount</span>
              <span className="font-bold">{formatINR(pipelineBooking.amount)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Branch</span>
              <span className="font-bold">{pipelineBooking.branch}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">KYC checklist</h2>
          <div className="mt-5 space-y-3">
            {pipelineBooking.kycChecklist.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="size-4 text-[#B87333]" />
                  {item.label}
                </span>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Documents uploaded</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {pipelineBooking.documentsUploaded.map((document) => (
            <div key={document} className="rounded-3xl border border-border bg-card/75 p-4">
              <FileCheck2 className="size-5 text-[#B87333]" />
              <p className="mt-3 text-sm font-bold">{document}</p>
            </div>
          ))}
        </div>
      </Card>
    </StageShell>
  );
}
