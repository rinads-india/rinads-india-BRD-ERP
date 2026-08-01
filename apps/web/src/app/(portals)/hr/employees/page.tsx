import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { employees } from '@/lib/fixtures/hr';

export default function HrEmployeesPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="HR / Employees"
        title="Employee master"
        description="Production-shaped employee records with branch, department, manager, joining date, compensation, and status."
      />

      <DataTableShell title="Employee register" description="Seed data ready for HR employee domain persistence.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Role</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Manager</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">CTC</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {employees.map((employee) => (
              <tr key={employee.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{employee.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{employee.employeeCode}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{employee.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{employee.department}</p>
                </td>
                <td className="px-5 py-4">{employee.branch}</td>
                <td className="px-5 py-4 text-muted-foreground">{employee.manager}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {employee.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(employee.ctc)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
