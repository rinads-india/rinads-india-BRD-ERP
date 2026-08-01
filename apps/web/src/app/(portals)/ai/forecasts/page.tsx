import { AiForecastChart } from '@/components/charts/ai-command-charts';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { forecastPoints } from '@/lib/fixtures/ai';

export default function AiForecastsPage() {
  const nextForecast = forecastPoints.find((point) => point.bookingsActual === null);
  const deliveredActual = forecastPoints.reduce((sum, point) => sum + (point.deliveriesActual ?? 0), 0);
  const bookingActual = forecastPoints.reduce((sum, point) => sum + (point.bookingsActual ?? 0), 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="AI / Forecasts"
        title="Bookings and deliveries forecast"
        description="Forecast versus actual series for bookings and deliveries, ready for domain AI time-series service integration."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Next booking forecast</p>
          <p className="mt-4 font-display text-4xl font-semibold">{nextForecast?.bookingsForecast ?? 0}</p>
          <p className="mt-2 text-sm text-[#F1EEFB]/72">{nextForecast?.period ?? 'No future period'}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Bookings actual</p>
          <p className="mt-4 font-display text-4xl font-semibold">{bookingActual}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Observed periods</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Deliveries actual</p>
          <p className="mt-4 font-display text-4xl font-semibold">{deliveredActual}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Observed periods</p>
        </Card>
      </div>

      <AiForecastChart />

      <DataTableShell title="Forecast series" description="Fixture response shape for `/api/v1/ai/forecasts`.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Period</th>
              <th className="px-5 py-4 text-right">Bookings forecast</th>
              <th className="px-5 py-4 text-right">Bookings actual</th>
              <th className="px-5 py-4 text-right">Deliveries forecast</th>
              <th className="px-5 py-4 text-right">Deliveries actual</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {forecastPoints.map((point) => (
              <tr key={point.period} className="hover:bg-secondary/35">
                <td className="px-5 py-4 font-bold">{point.period}</td>
                <td className="px-5 py-4 text-right">{point.bookingsForecast}</td>
                <td className="px-5 py-4 text-right font-semibold text-[#7C3AED]">{point.bookingsActual ?? 'Forecast'}</td>
                <td className="px-5 py-4 text-right">{point.deliveriesForecast}</td>
                <td className="px-5 py-4 text-right font-semibold text-[#7C3AED]">{point.deliveriesActual ?? 'Forecast'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
