import Link from 'next/link';
import { ArrowRight, Banknote, CalendarCheck2, ClipboardList, UserCheck, UsersRound } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { employees, hrKpis, leaveRequests, payrollRuns, recruitmentRequisitions } from '@/lib/fixtures/hr';

const modules = [
  { title: 'Employees', href: '/hr/employees', icon: UsersRound, copy: 'Employee master, branch, role, manager, and status.' },
  { title: 'Attendance', href: '/hr/attendance', icon: CalendarCheck2, copy: 'Daily check-in, shift, late marks, and absence control.' },
  { title: 'Leave', href: '/hr/leave', icon: UserCheck, copy: 'Open leave approvals and balance workflow anchors.' },
  { title: 'Payroll', href: '/hr/payroll', icon: Banknote, copy: 'Monthly payroll runs, deductions, lock, and payout status.' },
  { title: 'Recruitment', href: '/hr/recruitment', icon: ClipboardList, copy: 'Open requisitions, applicants, offers, and hiring SLA.' },
];

export default function HrDashboardPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="HR portal"
        title="People operations desk for BRD Group"
        description="Headcount, attendance, leave approvals, payroll run status, and open requisitions across dealer branches."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {hrKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link key={module.title} href={module.href}>
              <Card className="h-full transition hover:-translate-y-1 hover:border-[#7C3AED]/45">
                <Icon className="size-7 text-[#7C3AED]" />
                <h2 className="mt-5 font-display text-2xl font-semibold">{module.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{module.copy}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#7C3AED]">
                  Open workspace <ArrowRight className="size-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <DataTableShell title="Employee health snapshot" description="Core employee master rows for Wave 3 HR domain seeding.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4 text-right">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {employees.slice(0, 4).map((employee) => (
                <tr key={employee.id} className="hover:bg-secondary/35">
                  <td className="px-5 py-4">
                    <p className="font-bold">{employee.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{employee.employeeCode}</p>
                  </td>
                  <td className="px-5 py-4">{employee.department}</td>
                  <td className="px-5 py-4 text-muted-foreground">{employee.branch}</td>
                  <td className="px-5 py-4 text-right font-bold">{employee.attendancePercent.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataTableShell>

        <div className="space-y-6">
          <Card className="bg-[#171325] text-[#F1EEFB]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Payroll</p>
            <p className="mt-2 font-display text-5xl font-semibold">{payrollRuns.filter((run) => run.status === 'locked').length}</p>
            <p className="mt-3 text-sm leading-6 text-[#F1EEFB]/72">Locked payroll runs awaiting bank payout validation.</p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl font-semibold">Today at a glance</h2>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-muted-foreground">Open leave approvals</span>
                <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{leaveRequests.filter((leave) => leave.status === 'pending').length}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-muted-foreground">Recruitment requisitions</span>
                <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{recruitmentRequisitions.length}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
