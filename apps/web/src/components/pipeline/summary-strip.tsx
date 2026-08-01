import { CalendarDays, CarFront, IndianRupee, UserRound, UsersRound } from 'lucide-react';
import { formatINR } from '@/lib/formatters';

export type BookingSummaryStrip = {
  customer: string;
  vehicle: string;
  amount: number;
  date: string;
  executive: string;
};

const summaryIcons = {
  customer: UsersRound,
  vehicle: CarFront,
  amount: IndianRupee,
  date: CalendarDays,
  executive: UserRound,
};

export function SummaryStrip({ summary }: { summary: BookingSummaryStrip }) {
  const items = [
    { label: 'Customer', value: summary.customer, icon: summaryIcons.customer },
    { label: 'Vehicle', value: summary.vehicle, icon: summaryIcons.vehicle },
    { label: 'Amount', value: formatINR(summary.amount), icon: summaryIcons.amount },
    { label: 'Delivery date', value: summary.date, icon: summaryIcons.date },
    { label: 'Executive', value: summary.executive, icon: summaryIcons.executive },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.label} className="rounded-3xl border border-border/80 bg-card/75 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-[#7C3AED]/12 text-[#7C3AED]">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 truncate text-sm font-bold text-foreground">{item.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
