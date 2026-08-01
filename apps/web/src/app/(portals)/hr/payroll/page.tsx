import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { payrollRuns } from '@/lib/fixtures/hr';

export default function HrPayrollPage() {
  const netPay = payrollRuns.reduce((sum, run) => sum + run.netPay, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="HR / Payroll"
        title="Payroll runs"
        description="Monthly payroll run status by branch with gross pay, deductions, net pay, and release dates."
      />

      <Card className="bg-[#171325] text-[#F1EEFB]">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Net payout in scope</p>
        <p className="mt-4 font-display text-5xl font-semibold">{formatINR(netPay)}</p>
        <p className="mt-2 text-sm text-[#F1EEFB]/72">Across seeded payroll runs</p>
      </Card>

      <DataTableShell title="Payroll register" description="Production-shaped payroll run records for finance and HR reconciliation.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Run</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4 text-right">Employees</th>
              <th className="px-5 py-4 text-right">Gross</th>
              <th className="px-5 py-4 text-right">Deductions</th>
              <th className="px-5 py-4 text-right">Net</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {payrollRuns.map((run) => (
              <tr key={run.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{run.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{run.month} · release {run.releaseDate}</p>
                </td>
                <td className="px-5 py-4">{run.branch}</td>
                <td className="px-5 py-4 text-right">{run.employees}</td>
                <td className="px-5 py-4 text-right">{formatINR(run.grossPay)}</td>
                <td className="px-5 py-4 text-right">{formatINR(run.deductions)}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(run.netPay)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {run.status}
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
