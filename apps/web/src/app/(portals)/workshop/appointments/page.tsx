import { CalendarClock } from 'lucide-react';
import { WorkshopStatusBadge } from '@/components/workshop/workshop-status-badge';
import { WorkshopTable } from '@/components/workshop/workshop-table';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatIndianPhone } from '@/lib/formatters';
import { workshopAppointments } from '@/lib/fixtures/workshop';

const appointmentTime = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Kolkata',
});

export default function WorkshopAppointmentsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Workshop / Appointments"
        title="Service appointments"
        description="Advisor-owned service bookings with status, customer contact, vehicle, and promised arrival slots."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <CalendarClock className="size-8 text-[#B87333]" />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/58">Today</p>
          <p className="mt-2 font-display text-5xl font-semibold">{workshopAppointments.length}</p>
          <p className="mt-2 text-sm text-[#F4EBDD]/72">Appointments across NEXA service advisors</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Checked in</p>
          <p className="mt-4 font-display text-4xl font-semibold">
            {workshopAppointments.filter((appointment) => appointment.status === 'in_progress').length}
          </p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Active repair orders</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Pending arrival</p>
          <p className="mt-4 font-display text-4xl font-semibold">
            {workshopAppointments.filter((appointment) => appointment.status === 'scheduled').length}
          </p>
          <p className="mt-2 text-sm font-bold text-[#B87333]">Call reminders queued</p>
        </Card>
      </div>

      <WorkshopTable title="Appointment list" description="Arrival view ready for slot capacity, no-show tracking, and advisor handoff.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Appointment</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Service type</th>
              <th className="px-5 py-4">Advisor</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {workshopAppointments.map((appointment) => (
              <tr key={appointment.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{appointment.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {appointmentTime.format(new Date(appointment.appointmentAt))}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{appointment.customer}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{formatIndianPhone(appointment.phone)}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{appointment.vehicle}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{appointment.regNo}</p>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{appointment.serviceType}</td>
                <td className="px-5 py-4 font-semibold">{appointment.advisor}</td>
                <td className="px-5 py-4">
                  <WorkshopStatusBadge status={appointment.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </WorkshopTable>
    </div>
  );
}
