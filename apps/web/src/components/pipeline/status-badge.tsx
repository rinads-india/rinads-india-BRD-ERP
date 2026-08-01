import type { BookingPipelineStatus } from '@brd-one/domain-sales';
import { cn } from '@/lib/utils';

const labels: Record<BookingPipelineStatus, string> = {
  complete: 'Complete',
  in_progress: 'In progress',
  pending: 'Pending',
  approved: 'Approved',
};

const styles: Record<BookingPipelineStatus, string> = {
  complete: 'border-[#7C3AED]/25 bg-[#7C3AED]/12 text-[#7C3AED]',
  in_progress: 'border-[#171325]/25 bg-[#171325]/10 text-[#171325] dark:text-[#F1EEFB]',
  pending: 'border-border bg-secondary/70 text-muted-foreground',
  approved: 'border-emerald-600/25 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300',
};

export function StatusBadge({
  status,
  label,
  className,
}: {
  status: BookingPipelineStatus;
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
