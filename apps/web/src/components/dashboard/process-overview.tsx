import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type ProcessStep = {
  label: string;
};

export function ProcessOverview({
  title,
  steps,
  currentIndex,
  currentLabel,
  elapsedTime,
  owner,
  viewAllHref,
  className,
}: {
  title: string;
  steps: readonly ProcessStep[];
  currentIndex: number;
  currentLabel: string;
  elapsedTime: string;
  owner: string;
  viewAllHref: string;
  className?: string;
}) {
  return (
    <Card className={cn('space-y-6', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-bold text-foreground transition hover:border-[#7C3AED]/50"
        >
          View Workflow <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="-mx-1 overflow-x-auto px-1 pb-1">
        <div className="flex min-w-max items-start gap-1">
          {steps.map((step, index) => {
            const isComplete = index < currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div key={step.label} className="flex items-start">
                <div className="flex w-[5.4rem] flex-col items-center gap-2 text-center">
                  <span
                    className={cn(
                      'grid size-10 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition',
                      isComplete && 'border-[#7C3AED] bg-[#7C3AED] text-white',
                      isCurrent &&
                        'border-[#7C3AED] bg-white text-[#7C3AED] shadow-[0_0_0_4px_rgba(124,58,237,0.15)] dark:bg-[#171325]',
                      !isComplete && !isCurrent && 'border-border bg-secondary text-muted-foreground',
                    )}
                  >
                    {isComplete ? <Check className="size-4" /> : index + 1}
                  </span>
                  <span
                    className={cn(
                      'text-[0.68rem] font-semibold leading-tight text-muted-foreground',
                      isCurrent && 'text-[#7C3AED]',
                      isComplete && 'text-foreground',
                    )}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 ? (
                  <div
                    className={cn(
                      'mt-5 h-0.5 w-6 shrink-0 rounded-full',
                      isComplete ? 'bg-[#7C3AED]' : 'bg-border',
                    )}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/80 pt-4 text-sm">
        <span className="inline-flex items-center gap-2 font-semibold">
          <span className="size-2 rounded-full bg-[#7C3AED]" />
          Current Step: <span className="text-muted-foreground">{currentLabel}</span>
        </span>
        <span className="text-muted-foreground">
          Elapsed Time: <span className="font-semibold text-foreground">{elapsedTime}</span>
        </span>
        <span className="text-muted-foreground">
          Owner: <span className="font-semibold text-foreground">{owner}</span>
        </span>
      </div>
    </Card>
  );
}
