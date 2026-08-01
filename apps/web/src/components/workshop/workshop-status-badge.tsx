import type { WorkshopStatus } from '@/lib/fixtures/workshop';
import { cn } from '@/lib/utils';

const labels: Record<WorkshopStatus, string> = {
  scheduled: 'Scheduled',
  in_progress: 'In progress',
  waiting_parts: 'Waiting parts',
  quality_check: 'Quality check',
  ready: 'Ready',
  delivered: 'Delivered',
  pending: 'Pending',
};

const styles: Record<WorkshopStatus, string> = {
  scheduled: 'border-[#171325]/25 bg-[#171325]/10 text-[#171325] dark:text-[#F1EEFB]',
  in_progress: 'border-[#7C3AED]/25 bg-[#7C3AED]/12 text-[#7C3AED]',
  waiting_parts: 'border-amber-600/25 bg-amber-600/10 text-amber-700 dark:text-amber-300',
  quality_check: 'border-[#171325]/25 bg-[#171325]/10 text-[#171325] dark:text-[#F1EEFB]',
  ready: 'border-emerald-600/25 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300',
  delivered: 'border-[#7C3AED]/25 bg-[#7C3AED]/12 text-[#7C3AED]',
  pending: 'border-border bg-secondary/70 text-muted-foreground',
};

export function WorkshopStatusBadge({
  status,
  label,
  className,
}: {
  status: WorkshopStatus;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]',
        styles[status],
        className,
      )}
    >
      {label ?? labels[status]}
    </span>
  );
}
