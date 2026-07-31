import { CountUp } from '@/components/charts/count-up';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function KpiCard({
  label,
  value,
  delta,
  suffix,
  className,
}: {
  label: string;
  value: number;
  delta: string;
  suffix?: string;
  className?: string;
}) {
  return (
    <Card className={cn('relative overflow-hidden', className)}>
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[3rem] bg-[#B87333]/10" />
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <div className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground">
        <CountUp value={value} suffix={suffix} />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#B87333]">{delta}</p>
    </Card>
  );
}
