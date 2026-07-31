import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { leaveRequests } from '@/lib/fixtures/hr';

export default function HrLeavePage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="HR / Leave"
        title="Leave approvals"
        description="Open and approved leave requests with approver, date range, type, and days requested."
      />

      <DataTableShell title="Leave request queue" description="Fixture queue for future leave balance, holidays, and approval workflow integration.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Request</th>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Dates</th>
              <th className="px-5 py-4">Approver</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leaveRequests.map((leave) => (
              <tr key={leave.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4 font-bold">{leave.id}</td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{leave.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{leave.employeeId}</p>
                </td>
                <td className="px-5 py-4">{leave.type.replace(/_/g, ' ')}</td>
                <td className="px-5 py-4 text-muted-foreground">
                  {leave.fromDate} to {leave.toDate} · {leave.days} day(s)
                </td>
                <td className="px-5 py-4">{leave.approver}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
                    {leave.status}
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
