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
  scheduled: 'border-[#0B3D3A]/25 bg-[#0B3D3A]/10 text-[#0B3D3A] dark:text-[#F4EBDD]',
  in_progress: 'border-[#B87333]/25 bg-[#B87333]/12 text-[#B87333]',
  waiting_parts: 'border-amber-600/25 bg-amber-600/10 text-amber-700 dark:text-amber-300',
  quality_check: 'border-[#0B3D3A]/25 bg-[#0B3D3A]/10 text-[#0B3D3A] dark:text-[#F4EBDD]',
  ready: 'border-emerald-600/25 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300',
  delivered: 'border-[#B87333]/25 bg-[#B87333]/12 text-[#B87333]',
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
