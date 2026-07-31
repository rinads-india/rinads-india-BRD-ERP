import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { purchaseRequisitions } from '@/lib/fixtures/procurement';

export default function ProcurementRequisitionsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Procurement / Requisitions"
        title="Purchase requisitions"
        description="Purchase requests by branch with requester, category, required-by date, approver, value, and workflow status."
      />

      <DataTableShell title="PR approval queue" description="Seed data for purchase request approval and PO conversion workflows.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">PR</th>
              <th className="px-5 py-4">Requester</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Required by</th>
              <th className="px-5 py-4">Approver</th>
              <th className="px-5 py-4 text-right">Amount</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {purchaseRequisitions.map((requisition) => (
              <tr key={requisition.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{requisition.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{requisition.category}</p>
                </td>
                <td className="px-5 py-4">{requisition.requester}</td>
                <td className="px-5 py-4 text-muted-foreground">{requisition.branch}</td>
                <td className="px-5 py-4">{requisition.requiredBy}</td>
                <td className="px-5 py-4">{requisition.approver}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(requisition.amount)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
                    {requisition.status.replace(/_/g, ' ')}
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
