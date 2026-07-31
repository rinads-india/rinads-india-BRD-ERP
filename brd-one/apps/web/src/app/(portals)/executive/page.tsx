import { ExecutiveCharts } from '@/components/charts/executive-charts';
import { Card, SectionHeader } from '@/components/ui/card';
import { KpiCard } from '@/components/ui/kpi-card';
import { executiveKpis } from '@/lib/fixtures/executive';

const boardNotes = [
  'Grand Vitara hybrid enquiry growth is strongest in Thrissur urban catchment.',
  'Jimny demo conversion improved after weekend off-road experience campaign.',
  'Stock aging risk concentrated in slow-moving color/variant combinations above 45 days.',
];

export default function ExecutivePage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Executive command"
        title="Chairman, CEO, and GM dashboard"
        description="Board-ready operating truth for enquiries, bookings, deliveries, conversion, stock aging, and branch momentum across BRD Group."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {executiveKpis.map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} delta={kpi.delta} suffix={kpi.suffix} />
        ))}
      </div>

      <ExecutiveCharts />

      <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#B87333]">
          Executive narrative
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold">Signals for tomorrow morning review</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {boardNotes.map((note) => (
            <div key={note} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 text-sm leading-6">
              {note}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
