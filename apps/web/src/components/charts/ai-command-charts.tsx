'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { forecastPoints, usageCostDaily } from '@/lib/fixtures/ai';

export function AiCommandCharts() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <h2 className="font-display text-2xl font-semibold">Inference and cost run-rate</h2>
        <p className="mt-1 text-sm text-muted-foreground">Daily AI usage, RAG queries, lead scores, and INR cost.</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={usageCostDaily}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(23,19,37,0.12)" vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="inferences" stroke="#171325" fill="#171325" fillOpacity={0.16} />
              <Area yAxisId="left" type="monotone" dataKey="leadScores" stroke="#9C8FC2" fill="#9C8FC2" fillOpacity={0.16} />
              <Line yAxisId="right" type="monotone" dataKey="costInr" stroke="#7C3AED" strokeWidth={3} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Bookings forecast pulse</h2>
        <p className="mt-1 text-sm text-muted-foreground">Actuals stay visible while future periods show model forecast.</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={forecastPoints}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(23,19,37,0.12)" vertical={false} />
              <XAxis dataKey="period" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="bookingsForecast" name="Booking forecast" stroke="#171325" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="bookingsActual" name="Booking actual" stroke="#7C3AED" strokeWidth={3} connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="xl:col-span-2">
        <h2 className="font-display text-2xl font-semibold">RAG and scoring volume</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={usageCostDaily}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(23,19,37,0.12)" vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="ragQueries" name="RAG queries" fill="#7C3AED" radius={[10, 10, 0, 0]} />
              <Bar dataKey="leadScores" name="Lead scores" fill="#171325" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

export function AiForecastChart() {
  return (
    <Card>
      <h2 className="font-display text-2xl font-semibold">Forecast vs actual</h2>
      <p className="mt-1 text-sm text-muted-foreground">Bookings and deliveries across observed and forecast periods.</p>
      <div className="mt-6 h-[28rem]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={forecastPoints}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(23,19,37,0.12)" vertical={false} />
            <XAxis dataKey="period" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="bookingsForecast" name="Bookings forecast" stroke="#171325" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="bookingsActual" name="Bookings actual" stroke="#7C3AED" strokeWidth={3} connectNulls />
            <Line type="monotone" dataKey="deliveriesForecast" name="Deliveries forecast" stroke="#9C8FC2" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="deliveriesActual" name="Deliveries actual" stroke="#FBBF24" strokeWidth={3} connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
