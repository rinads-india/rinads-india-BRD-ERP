import type { BookingPipelineStatus } from '@brd-one/domain-sales';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { StatusBadge } from './status-badge';

export type ClearanceBoardItem = {
  title: string;
  owner: string;
  status: BookingPipelineStatus;
  progress: number;
  note: string;
};

export function ClearanceBoard({ items }: { items: readonly ClearanceBoardItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <Card key={item.title} className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {item.owner}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{item.title}</h3>
            </div>
            <StatusBadge status={item.status} />
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-muted-foreground">Progress</span>
              <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{item.progress}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-secondary">
              <div
                className={cn(
                  'h-full rounded-full',
                  item.status === 'approved' ? 'bg-emerald-600' : 'bg-[#7C3AED]',
                )}
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>

          <p className="mt-5 flex-1 text-sm leading-6 text-muted-foreground">{item.note}</p>
        </Card>
      ))}
    </div>
  );
}
