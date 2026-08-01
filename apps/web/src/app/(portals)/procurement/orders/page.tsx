import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { purchaseOrders } from '@/lib/fixtures/procurement';

export default function ProcurementOrdersPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Procurement / Orders"
        title="Purchase orders"
        description="Purchase order register with vendor, branch, expected date, ordered value, received value, buyer, and status."
      />

      <DataTableShell title="PO register" description="Purchase order fixture rows for procurement and accounts payable integration.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">PO</th>
              <th className="px-5 py-4">Vendor</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Expected</th>
              <th className="px-5 py-4 text-right">Amount</th>
              <th className="px-5 py-4 text-right">Received</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {purchaseOrders.map((order) => (
              <tr key={order.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{order.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{order.branch} · {order.buyer}</p>
                </td>
                <td className="px-5 py-4">{order.vendor}</td>
                <td className="px-5 py-4 text-muted-foreground">{order.category}</td>
                <td className="px-5 py-4">{order.expectedDate}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(order.amount)}</td>
                <td className="px-5 py-4 text-right">{formatINR(order.receivedValue)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {order.status.replace(/_/g, ' ')}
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
