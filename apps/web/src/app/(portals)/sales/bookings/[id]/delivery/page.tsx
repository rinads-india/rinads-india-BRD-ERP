import { CheckCircle2, FileCheck2, PenLine, Sparkles } from 'lucide-react';
import { notFound } from 'next/navigation';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { formatIndianPhone } from '@/lib/formatters';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function DeliveryStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 6);

  return (
    <StageShell
      title="Delivery handover"
      stageNumber={6}
      description="Run the customer ceremony, handover checklist, signatures, document packet, and delivery checklist closure."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
    >
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <Sparkles className="size-8 text-[#B87333]" />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">Delivery info</p>
          <h2 className="mt-3 font-display text-4xl font-semibold">{pipelineBooking.expectedDelivery}</h2>
          <div className="mt-6 space-y-3 text-sm text-[#F4EBDD]/72">
            <p>Customer: {pipelineBooking.customer.name}</p>
            <p>Phone: {formatIndianPhone(pipelineBooking.customer.phone)}</p>
            <p>Bay owner: Delivery Bay</p>
            <p>Executive: {pipelineBooking.executive}</p>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B87333]">Checklist</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Delivery checklist 8/8</h2>
            </div>
            <StatusBadge status="approved" label="Ready" />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {pipelineBooking.deliveryChecklist.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-3xl border border-border bg-card/75 p-4">
                <CheckCircle2 className="size-5 text-[#B87333]" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <PenLine className="size-7 text-[#B87333]" />
          <h2 className="mt-5 font-display text-2xl font-semibold">Signature note</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Customer signature will be captured on tablet after vehicle walkthrough, warranty explanation, and
            document packet confirmation.
          </p>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-display text-2xl font-semibold">Documents given</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pipelineBooking.documentsVault.map((document) => (
              <div key={document} className="rounded-3xl border border-border bg-card/75 p-4">
                <FileCheck2 className="size-5 text-[#B87333]" />
                <p className="mt-3 text-sm font-bold">{document}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </StageShell>
  );
}
