import type { BookingPipelineStatus } from '@brd-one/domain-sales';
import { cn } from '@/lib/utils';

const labels: Record<BookingPipelineStatus, string> = {
  complete: 'Complete',
  in_progress: 'In progress',
  pending: 'Pending',
  approved: 'Approved',
};

const styles: Record<BookingPipelineStatus, string> = {
  complete: 'border-[#B87333]/25 bg-[#B87333]/12 text-[#B87333]',
  in_progress: 'border-[#0B3D3A]/25 bg-[#0B3D3A]/10 text-[#0B3D3A] dark:text-[#F4EBDD]',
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
