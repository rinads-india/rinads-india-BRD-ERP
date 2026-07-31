'use client';

import type { BookingPipelineStageCode } from '@brd-one/domain-sales';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { bookingStageHref, pipelineStageOrder } from '@/components/pipeline/stage-routes';
import { cn } from '@/lib/utils';

export type WorkflowStepperStage = {
  code: BookingPipelineStageCode;
  label: string;
};

export function WorkflowStepper({
  stages,
  currentCode,
  bookingId,
}: {
  stages: readonly WorkflowStepperStage[];
  currentCode: BookingPipelineStageCode;
  bookingId: string;
}) {
  const currentIndex = pipelineStageOrder.indexOf(currentCode);

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
      <div className="flex min-w-max items-stretch gap-3">
        {stages.map((stage, index) => {
          const isComplete = index < currentIndex;
          const isCurrent = stage.code === currentCode;

          return (
            <Link key={stage.code} href={bookingStageHref(bookingId, stage.code)} className="group block">
              <motion.div
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.035 }}
                className={cn(
                  'relative flex h-full w-48 items-center gap-3 rounded-3xl border bg-card/75 p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B87333]/50',
                  isComplete && 'border-[#B87333]/30',
                  isCurrent && 'border-[#0B3D3A]/40 shadow-panel dark:border-[#F4EBDD]/45',
                  !isComplete && !isCurrent && 'border-border/80 text-muted-foreground',
                )}
              >
                <span
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-full border text-sm font-bold',
                    isComplete && 'border-[#B87333] bg-[#B87333] text-white',
                    isCurrent &&
                      'border-[#0B3D3A] bg-transparent text-[#0B3D3A] ring-4 ring-[#0B3D3A]/10 dark:border-[#F4EBDD] dark:text-[#F4EBDD]',
                    !isComplete && !isCurrent && 'border-border bg-secondary text-muted-foreground',
                  )}
                >
                  {isComplete ? <Check className="size-4" /> : index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Stage {index + 1}
                  </span>
                  <span
                    className={cn(
                      'mt-1 block text-sm font-bold leading-5',
                      isComplete && 'text-[#B87333]',
                      isCurrent && 'text-[#0B3D3A] dark:text-[#F4EBDD]',
                    )}
                  >
                    {stage.label}
                  </span>
                </span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
