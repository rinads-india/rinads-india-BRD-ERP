import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export function SectionEyebrow({ children, tone = 'red' }: { children: ReactNode; tone?: 'red' | 'blue' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em]',
        tone === 'red' ? 'bg-arena-red/10 text-arena-red' : 'bg-nexa-blue/10 text-nexa-blue',
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'red',
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: 'red' | 'blue';
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn('max-w-2xl space-y-4', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? <SectionEyebrow tone={tone}>{eyebrow}</SectionEyebrow> : null}
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="text-base leading-7 text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>;
}
