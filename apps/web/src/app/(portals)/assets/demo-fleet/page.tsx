import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { demoFleet } from '@/lib/fixtures/assets';

export default function AssetsDemoFleetPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Assets / Demo fleet"
        title="Demo fleet utilization"
        description="Demo vehicle register with utilization, bookings, odometer, insurance due, custodian, and service status."
      />

      <DataTableShell title="Demo fleet register" description="Fixture fleet rows for test-drive scheduling, maintenance, and insurance renewal controls.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Vehicle</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Custodian</th>
              <th className="px-5 py-4 text-right">Odometer</th>
              <th className="px-5 py-4 text-right">Utilization</th>
              <th className="px-5 py-4 text-right">Bookings</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {demoFleet.map((vehicle) => (
              <tr key={vehicle.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{vehicle.model}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{vehicle.regNo} · insurance {vehicle.insuranceDue}</p>
                </td>
                <td className="px-5 py-4">{vehicle.branch}</td>
                <td className="px-5 py-4 text-muted-foreground">{vehicle.custodian}</td>
                <td className="px-5 py-4 text-right">{vehicle.odometer.toLocaleString('en-IN')} km</td>
                <td className="px-5 py-4 text-right font-bold">{vehicle.utilization}%</td>
                <td className="px-5 py-4 text-right">{vehicle.bookingsThisWeek}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {vehicle.status.replace(/_/g, ' ')}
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
