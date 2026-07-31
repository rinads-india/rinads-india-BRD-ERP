import { BadgeCheck, CarFront, ClipboardList, MapPin, Phone } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatIndianPhone } from '@/lib/formatters';
import { customer360 } from '@/lib/fixtures/sales';

export default function Customer360Page() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Customer 360"
        title={customer360.name}
        description="Unified customer profile across leads, test drives, quotations, exchange, finance, tasks, and relationship signals."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#B87333]">{customer360.id}</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">{customer360.name}</h2>
              <p className="mt-3 text-[#F4EBDD]/68">{customer360.segment}</p>
            </div>
            <BadgeCheck className="size-9 text-[#B87333]" />
          </div>

          <div className="mt-8 grid gap-4">
            <div className="flex items-center gap-3">
              <Phone className="size-5 text-[#B87333]" />
              {formatIndianPhone(customer360.phone)}
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-5 text-[#B87333]" />
              {customer360.location}
            </div>
            <div className="flex items-center gap-3">
              <CarFront className="size-5 text-[#B87333]" />
              {customer360.preferredModel}
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-white/[0.06] p-5">
            <p className="text-sm text-[#F4EBDD]/58">Relationship score</p>
            <p className="mt-2 font-display text-5xl font-semibold">{customer360.relationshipScore}</p>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-[#B87333]" style={{ width: `${customer360.relationshipScore}%` }} />
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card>
            <h2 className="font-display text-2xl font-semibold">Vehicles and exchange context</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {customer360.vehicles.map((vehicle) => (
                <div key={vehicle.regNo} className="rounded-3xl bg-secondary/65 p-4">
                  <p className="font-bold">{vehicle.model}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {vehicle.regNo} · {vehicle.purchased}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-2xl font-semibold">Conversation intelligence</h2>
            <div className="mt-5 space-y-3">
              {customer360.interactions.map((interaction) => (
                <div key={interaction} className="rounded-2xl border border-border bg-card px-4 py-3 text-sm">
                  {interaction}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <ClipboardList className="size-6 text-[#B87333]" />
              <h2 className="font-display text-2xl font-semibold">Open tasks</h2>
            </div>
            <div className="mt-5 divide-y divide-border">
              {customer360.openTasks.map((task) => (
                <div key={task.title} className="flex items-center justify-between py-3">
                  <span className="font-semibold">{task.title}</span>
                  <span className="text-sm font-bold text-[#B87333]">{task.due}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
