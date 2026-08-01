import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { goodsReceiptNotes } from '@/lib/fixtures/procurement';

const receivedAt = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

export default function ProcurementGrnPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Procurement / GRN"
        title="Goods receipt notes"
        description="GRN register for PO receipt, QC status, invoice capture, accepted value, and variance control."
      />

      <DataTableShell title="GRN queue" description="Goods receipt fixture rows for inventory, QC, and accounts payable handoff.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">GRN</th>
              <th className="px-5 py-4">Vendor</th>
              <th className="px-5 py-4">Invoice</th>
              <th className="px-5 py-4">Received</th>
              <th className="px-5 py-4 text-right">Accepted</th>
              <th className="px-5 py-4 text-right">Variance</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {goodsReceiptNotes.map((grn) => (
              <tr key={grn.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{grn.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{grn.poId} · {grn.branch}</p>
                </td>
                <td className="px-5 py-4">{grn.vendor}</td>
                <td className="px-5 py-4 text-muted-foreground">{grn.invoiceNo}</td>
                <td className="px-5 py-4">{receivedAt.format(new Date(grn.receivedAt))}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(grn.acceptedValue)}</td>
                <td className="px-5 py-4 text-right">{formatINR(grn.variance)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {grn.status.replace(/_/g, ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
