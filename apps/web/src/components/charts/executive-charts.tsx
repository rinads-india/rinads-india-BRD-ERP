'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { branchPerformance, executiveTrend, stockAging } from '@/lib/fixtures/executive';

export function ExecutiveCharts() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <Card>
        <h2 className="font-display text-2xl font-semibold">Enquiries, bookings, deliveries</h2>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={executiveTrend}>
              <defs>
                <linearGradient id="enquiries" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#0B3D3A" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#0B3D3A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bookings" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#B87333" stopOpacity={0.34} />
                  <stop offset="95%" stopColor="#B87333" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,61,58,0.12)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="enquiries" stroke="#0B3D3A" fill="url(#enquiries)" strokeWidth={3} />
              <Area type="monotone" dataKey="bookings" stroke="#B87333" fill="url(#bookings)" strokeWidth={3} />
              <Area type="monotone" dataKey="deliveries" stroke="#6F8F86" fill="transparent" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Stock aging</h2>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stockAging}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,61,58,0.12)" vertical={false} />
              <XAxis dataKey="bucket" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="units" fill="#B87333" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="xl:col-span-2">
        <h2 className="font-display text-2xl font-semibold">Branch conversion and delivery health</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {branchPerformance.map((branch) => (
            <div key={branch.branch} className="rounded-3xl bg-secondary/55 p-4">
              <p className="font-bold">{branch.branch}</p>
              <p className="mt-3 text-3xl font-semibold text-[#0B3D3A] dark:text-[#F4EBDD]">
                {branch.conversion}%
              </p>
              <p className="text-sm text-muted-foreground">{branch.deliveries} deliveries MTD</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
