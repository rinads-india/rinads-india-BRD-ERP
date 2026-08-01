import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { attendanceRecords } from '@/lib/fixtures/hr';

export default function HrAttendancePage() {
  const presentCount = attendanceRecords.filter((record) => record.status === 'present').length;
  const lateCount = attendanceRecords.filter((record) => record.status === 'late').length;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="HR / Attendance"
        title="Daily attendance"
        description="Shift-level attendance records with check-in, check-out, late marks, absence, and branch context."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Present</p>
          <p className="mt-4 font-display text-5xl font-semibold">{presentCount}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Late marks</p>
          <p className="mt-4 font-display text-4xl font-semibold">{lateCount}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Manager review queue</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Records</p>
          <p className="mt-4 font-display text-4xl font-semibold">{attendanceRecords.length}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Today across seeded branches</p>
        </Card>
      </div>

      <DataTableShell title="Attendance register" description="Daily attendance shape for biometric and mobile punch integration.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Shift</th>
              <th className="px-5 py-4">Check in</th>
              <th className="px-5 py-4">Check out</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {attendanceRecords.map((record) => (
              <tr key={record.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{record.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{record.employeeId}</p>
                </td>
                <td className="px-5 py-4">{record.branch}</td>
                <td className="px-5 py-4 text-muted-foreground">{record.shift}</td>
                <td className="px-5 py-4">{record.checkIn ?? '-'}</td>
                <td className="px-5 py-4">{record.checkOut ?? '-'}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {record.status.replace(/_/g, ' ')}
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
