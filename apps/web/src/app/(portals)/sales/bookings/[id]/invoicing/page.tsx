import { FileCheck2, ReceiptText } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ActivityTimeline } from '@/components/pipeline/activity-timeline';
import { StatusBadge } from '@/components/pipeline/status-badge';
import { StageShell } from '@/components/pipeline/stage-shell';
import { Card } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { getPipelineBooking } from '@/server/booking-pipeline';
import { bookingSummary, stageNavigation } from '../stage-data';

export default async function InvoicingStagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pipelineBooking = await getPipelineBooking(id);

  if (!pipelineBooking) {
    notFound();
  }

  const navigation = stageNavigation(pipelineBooking, 3);
  const invoiceTotal = pipelineBooking.invoiceLines.reduce((sum, line) => sum + line.amount, 0);

  return (
    <StageShell
      title="Invoicing and accounts"
      stageNumber={3}
      description="Validate invoice lines, GST totals, payment receipts, account ledger, and documents before registration work begins."
      bookingId={pipelineBooking.id}
      stages={pipelineBooking.stages}
      summary={bookingSummary(pipelineBooking)}
      previousHref={navigation.previousHref}
      nextHref={navigation.nextHref}
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden p-0">
          <div className="border-b border-border/80 px-5 py-4">
            <h2 className="font-display text-2xl font-semibold">Invoice lines</h2>
            <p className="mt-1 text-sm text-muted-foreground">GST-ready line items for customer handover.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <tr>
                  <th className="px-5 py-4">Item</th>
                  <th className="px-5 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pipelineBooking.invoiceLines.map((line) => (
                  <tr key={line.item}>
                    <td className="px-5 py-4 font-semibold">{line.item}</td>
                    <td className="px-5 py-4 text-right font-bold">{formatINR(line.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-border bg-secondary/40">
                <tr>
                  <td className="px-5 py-4 font-bold">Invoice total</td>
                  <td className="px-5 py-4 text-right font-bold text-[#0B3D3A] dark:text-[#F4EBDD]">
                    {formatINR(invoiceTotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
            <ReceiptText className="size-8 text-[#B87333]" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">GST totals</p>
            <p className="mt-3 font-display text-4xl font-semibold">{formatINR(pipelineBooking.ledger.gst)}</p>
            <p className="mt-2 text-sm text-[#F4EBDD]/68">TCS {formatINR(pipelineBooking.ledger.tcs)}</p>
          </Card>

          <Card>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold">Ledger</h2>
              <StatusBadge status="approved" label={pipelineBooking.ledger.status} />
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Receipts posted</span>
                <span className="font-bold">{formatINR(pipelineBooking.ledger.receipts)}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Pending</span>
                <span className="font-bold">{formatINR(pipelineBooking.ledger.pending)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-2xl font-semibold">Accounts documents</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {['Tax invoice draft', 'Payment receipts', 'GST worksheet', 'Ledger clearance memo'].map((document) => (
              <div key={document} className="rounded-3xl border border-border bg-card/75 p-4">
                <FileCheck2 className="size-5 text-[#B87333]" />
                <p className="mt-3 text-sm font-bold">{document}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-2xl font-semibold">Accounts activity</h2>
          <div className="mt-5">
            <ActivityTimeline items={pipelineBooking.activities.slice(0, 3)} />
          </div>
        </Card>
      </div>
    </StageShell>
  );
}
