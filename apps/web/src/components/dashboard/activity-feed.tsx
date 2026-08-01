import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { KpiTone } from '@/components/ui/kpi-card';

export type ActivityFeedItem = {
  id: string;
  icon: LucideIcon;
  tone: KpiTone;
  message: string;
  href?: string;
  time: string;
};

const toneDot: Record<KpiTone, string> = {
  violet: 'bg-[#7C3AED]/12 text-[#7C3AED]',
  emerald: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
  sky: 'bg-sky-500/12 text-sky-600 dark:text-sky-400',
  amber: 'bg-amber-500/14 text-amber-600 dark:text-amber-400',
  rose: 'bg-rose-500/12 text-rose-600 dark:text-rose-400',
};

export function ActivityFeed({
  items,
  viewAllHref,
  className,
}: {
  items: readonly ActivityFeedItem[];
  viewAllHref: string;
  className?: string;
}) {
  return (
    <Card className={cn('flex h-full flex-col', className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold">Activity Feed</h2>
        <Link
          href={viewAllHref}
          className="text-xs font-bold text-[#7C3AED] underline-offset-4 hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="mt-5 flex-1 space-y-4">
        {items.map((item) => {
          const Icon = item.icon;
          const content = (
            <div className="flex items-start gap-3">
              <span className={cn('mt-0.5 grid size-8 shrink-0 place-items-center rounded-full', toneDot[item.tone])}>
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-5 text-foreground">{item.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
              </div>
            </div>
          );

          return item.href ? (
            <Link key={item.id} href={item.href} className="block rounded-2xl transition hover:bg-secondary/50">
              {content}
            </Link>
          ) : (
            <div key={item.id}>{content}</div>
          );
        })}
      </div>
    </Card>
  );
}
