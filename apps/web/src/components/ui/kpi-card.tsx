import type { LucideIcon } from 'lucide-react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CountUp } from '@/components/charts/count-up';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type KpiTone = 'violet' | 'emerald' | 'sky' | 'amber' | 'rose';

const toneStyles: Record<KpiTone, { badge: string; icon: string; glow: string }> = {
  violet: {
    badge: 'bg-[#7C3AED]/12 text-[#7C3AED]',
    icon: 'text-[#7C3AED]',
    glow: 'bg-[#7C3AED]/10',
  },
  emerald: {
    badge: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
    icon: 'text-emerald-600 dark:text-emerald-400',
    glow: 'bg-emerald-500/10',
  },
  sky: {
    badge: 'bg-sky-500/12 text-sky-600 dark:text-sky-400',
    icon: 'text-sky-600 dark:text-sky-400',
    glow: 'bg-sky-500/10',
  },
  amber: {
    badge: 'bg-amber-500/14 text-amber-600 dark:text-amber-400',
    icon: 'text-amber-600 dark:text-amber-400',
    glow: 'bg-amber-500/10',
  },
  rose: {
    badge: 'bg-rose-500/12 text-rose-600 dark:text-rose-400',
    icon: 'text-rose-600 dark:text-rose-400',
    glow: 'bg-rose-500/10',
  },
};

export function KpiCard({
  label,
  value,
  delta,
  suffix,
  icon: Icon,
  tone = 'violet',
  trend,
  className,
}: {
  label: string;
  value: number;
  delta: string;
  suffix?: string;
  icon?: LucideIcon;
  tone?: KpiTone;
  trend?: 'up' | 'down';
  className?: string;
}) {
  const styles = toneStyles[tone];
  const TrendIcon = trend === 'down' ? ArrowDownRight : ArrowUpRight;

  return (
    <Card className={cn('relative overflow-hidden', className)}>
      <div className={cn('absolute right-0 top-0 h-24 w-24 rounded-bl-[3rem]', styles.glow)} />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground">
            <CountUp value={value} suffix={suffix} />
          </div>
        </div>
        {Icon ? (
          <span className={cn('grid size-11 shrink-0 place-items-center rounded-2xl', styles.badge)}>
            <Icon className={cn('size-5', styles.icon)} />
          </span>
        ) : null}
      </div>
      <p
        className={cn(
          'relative mt-3 inline-flex items-center gap-1 text-sm font-semibold',
          trend === 'down' ? 'text-rose-600 dark:text-rose-400' : styles.icon,
        )}
      >
        {trend ? <TrendIcon className="size-3.5" /> : null}
        {delta}
      </p>
    </Card>
  );
}
