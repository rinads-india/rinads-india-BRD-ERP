import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { vendorPayments } from '@/lib/fixtures/procurement';

export default function ProcurementPaymentsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Procurement / Payments"
        title="Vendor payments"
        description="Accounts payable queue with vendor invoice due dates, payment amount, hold status, and owner."
      />

      <DataTableShell title="Payment schedule" description="Fixture-backed payable rows for purchase-to-pay financial controls.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Payment</th>
              <th className="px-5 py-4">Vendor</th>
              <th className="px-5 py-4">PO / Invoice</th>
              <th className="px-5 py-4">Due date</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4 text-right">Amount</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {vendorPayments.map((payment) => (
              <tr key={payment.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4 font-bold">{payment.id}</td>
                <td className="px-5 py-4">{payment.vendor}</td>
                <td className="px-5 py-4 text-muted-foreground">
                  {payment.poId} · {payment.invoiceNo}
                </td>
                <td className="px-5 py-4">{payment.dueDate}</td>
                <td className="px-5 py-4">{payment.owner}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(payment.amount)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {payment.status.replace(/_/g, ' ')}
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
