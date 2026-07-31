import Link from 'next/link';
import { Gauge } from 'lucide-react';
import { WorkshopStatusBadge } from '@/components/workshop/workshop-status-badge';
import { Card, SectionHeader } from '@/components/ui/card';
import { workshopBays } from '@/lib/fixtures/workshop';

export default function WorkshopBaysPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Workshop / Bays"
        title="Workshop bay board"
        description="Live bay utilization, technician allocation, active job cards, vehicle status, and next-slot capacity."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {workshopBays.map((bay) => (
          <Card key={bay.id} className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B87333]">{bay.id}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold">{bay.name}</h2>
              </div>
              <Gauge className="size-7 text-[#B87333]" />
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-muted-foreground">Utilization</span>
                <span className="font-bold text-[#0B3D3A] dark:text-[#F4EBDD]">{bay.utilization}%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-[#B87333]" style={{ width: `${bay.utilization}%` }} />
              </div>
            </div>

            <div className="mt-6 flex-1 space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Technician</p>
                <p className="font-bold">{bay.technician}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Vehicle</p>
                <p className="font-bold">{bay.vehicle}</p>
                <p className="text-xs text-muted-foreground">{bay.regNo}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Next slot</p>
                <p className="font-bold">{bay.nextSlot}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <WorkshopStatusBadge status={bay.status} />
              <Link href={`/workshop/job-cards/${bay.jobCardId}`} className="text-sm font-bold text-[#B87333]">
                {bay.jobCardId}
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
