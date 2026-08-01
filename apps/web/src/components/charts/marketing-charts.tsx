'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { eventPipeline, leadAttributionMix, marketingTrend } from '@/lib/fixtures/marketing';

const attributionColors = ['#171325', '#7C3AED', '#9C8FC2', '#FBBF24', '#38BDF8', '#10B981'];

export function MarketingCharts() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <Card>
        <h2 className="font-display text-2xl font-semibold">Campaign trend</h2>
        <p className="mt-1 text-sm text-muted-foreground">Weekly paid spend, attributed leads, and bookings.</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={marketingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(23,19,37,0.12)" vertical={false} />
              <XAxis dataKey="week" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="leads" fill="#171325" radius={[10, 10, 0, 0]} />
              <Bar yAxisId="left" dataKey="bookings" fill="#7C3AED" radius={[10, 10, 0, 0]} />
              <Bar yAxisId="right" dataKey="spend" fill="#FBBF24" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Lead attribution mix</h2>
        <p className="mt-1 text-sm text-muted-foreground">Source contribution across group campaigns.</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie data={leadAttributionMix} dataKey="leads" nameKey="source" innerRadius={64} outerRadius={112} paddingAngle={3}>
                {leadAttributionMix.map((entry, index) => (
                  <Cell key={entry.source} fill={attributionColors[index % attributionColors.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="xl:col-span-2">
        <h2 className="font-display text-2xl font-semibold">Event pipeline</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {eventPipeline.map((stage) => (
            <div key={stage.stage} className="rounded-3xl bg-secondary/55 p-4">
              <p className="font-bold">{stage.stage}</p>
              <p className="mt-3 font-display text-4xl font-semibold text-[#171325] dark:text-[#F1EEFB]">
                {stage.events}
              </p>
              <p className="text-sm text-muted-foreground">events in stage</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
