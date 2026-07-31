import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

export const brdOneTokens = {
  colors: {
    forestTeal: '#0B3D3A',
    copper: '#B87333',
    parchment: '#F5EBDD',
    ink: '#14211F',
    mist: '#E4ECE9',
    success: '#1E7A4F',
    warning: '#B87333',
    danger: '#A64032',
  },
  radius: {
    md: '0.75rem',
    lg: '1rem',
  },
} as const;

const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  const variants = {
    primary: 'bg-[#0B3D3A] text-white shadow-sm hover:bg-[#082F2D]',
    secondary: 'border border-[#B87333] bg-[#F5EBDD] text-[#0B3D3A] hover:bg-[#EAD8C1]',
    ghost: 'text-[#0B3D3A] hover:bg-[#E4ECE9]',
  };

  return (
    <button
      className={cx(
        'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#B87333] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  readonly label?: string;
  readonly hint?: string;
};

export function Input({ className, hint, id, label, ...props }: InputProps) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-[#14211F]" htmlFor={id}>
      {label ? <span>{label}</span> : null}
      <input
        id={id}
        className={cx(
          'h-10 rounded-xl border border-[#D7C8B3] bg-white px-3 text-sm text-[#14211F] shadow-sm outline-none transition placeholder:text-[#7A8B86] focus:border-[#0B3D3A] focus:ring-2 focus:ring-[#0B3D3A]/20',
          className,
        )}
        {...props}
      />
      {hint ? <span className="text-xs font-normal text-[#5F716C]">{hint}</span> : null}
    </label>
  );
}

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  readonly tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'brand';
};

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  const tones = {
    neutral: 'bg-[#E4ECE9] text-[#0B3D3A]',
    success: 'bg-[#DDF3E6] text-[#1E7A4F]',
    warning: 'bg-[#F5EBDD] text-[#8D541F]',
    danger: 'bg-[#F7DEDA] text-[#A64032]',
    brand: 'bg-[#0B3D3A] text-white',
  };

  return (
    <span
      className={cx('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold', tones[tone], className)}
      {...props}
    />
  );
}

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  readonly title?: ReactNode;
  readonly action?: ReactNode;
};

export function Card({ action, children, className, title, ...props }: CardProps) {
  return (
    <section
      className={cx('rounded-2xl border border-[#E1D5C4] bg-white p-5 shadow-sm', className)}
      {...props}
    >
      {title || action ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title ? <h2 className="text-base font-semibold text-[#0B3D3A]">{title}</h2> : <span />}
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export type DataToolbarProps = HTMLAttributes<HTMLDivElement> & {
  readonly search?: ReactNode;
  readonly filters?: ReactNode;
  readonly actions?: ReactNode;
};

export function DataToolbar({ actions, className, filters, search, ...props }: DataToolbarProps) {
  return (
    <div
      className={cx(
        'flex flex-col gap-3 rounded-2xl border border-[#E1D5C4] bg-[#F5EBDD] p-3 md:flex-row md:items-center md:justify-between',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center">
        {search}
        {filters}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export type PipelineStep = {
  readonly label: string;
  readonly status?: 'complete' | 'current' | 'pending' | 'blocked';
};

export type StatusPipelineProps = HTMLAttributes<HTMLOListElement> & {
  readonly steps: readonly PipelineStep[];
};

export function StatusPipeline({ className, steps, ...props }: StatusPipelineProps) {
  return (
    <ol className={cx('flex flex-wrap items-center gap-2', className)} {...props}>
      {steps.map((step, index) => {
        const status = step.status ?? 'pending';
        const tone =
          status === 'complete'
            ? 'bg-[#1E7A4F] text-white'
            : status === 'current'
              ? 'bg-[#0B3D3A] text-white'
              : status === 'blocked'
                ? 'bg-[#F7DEDA] text-[#A64032]'
                : 'bg-[#E4ECE9] text-[#5F716C]';

        return (
          <li className="flex items-center gap-2" key={`${step.label}-${index}`}>
            <span className={cx('rounded-full px-3 py-1 text-xs font-semibold', tone)}>{step.label}</span>
            {index < steps.length - 1 ? <span className="h-px w-6 bg-[#D7C8B3]" /> : null}
          </li>
        );
      })}
    </ol>
  );
}

export type TimelineItem = {
  readonly title: ReactNode;
  readonly timestamp?: ReactNode;
  readonly description?: ReactNode;
  readonly tone?: 'neutral' | 'success' | 'warning' | 'danger';
};

export type TimelineProps = HTMLAttributes<HTMLDivElement> & {
  readonly items: readonly TimelineItem[];
};

export function Timeline({ className, items, ...props }: TimelineProps) {
  const tones = {
    neutral: 'bg-[#0B3D3A]',
    success: 'bg-[#1E7A4F]',
    warning: 'bg-[#B87333]',
    danger: 'bg-[#A64032]',
  };

  return (
    <div className={cx('space-y-4', className)} {...props}>
      {items.map((item, index) => (
        <div className="grid grid-cols-[1rem_1fr] gap-3" key={index}>
          <div className="relative flex justify-center">
            <span className={cx('mt-1 h-3 w-3 rounded-full', tones[item.tone ?? 'neutral'])} />
            {index < items.length - 1 ? <span className="absolute top-5 h-full w-px bg-[#D7C8B3]" /> : null}
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#0B3D3A]">{item.title}</h3>
              {item.timestamp ? <span className="text-xs text-[#5F716C]">{item.timestamp}</span> : null}
            </div>
            {item.description ? <p className="mt-1 text-sm text-[#40524E]">{item.description}</p> : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export type PageHeaderProps = HTMLAttributes<HTMLDivElement> & {
  readonly eyebrow?: ReactNode;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  readonly actions?: ReactNode;
};

export function PageHeader({ actions, className, description, eyebrow, title, ...props }: PageHeaderProps) {
  return (
    <header className={cx('flex flex-col gap-4 md:flex-row md:items-end md:justify-between', className)} {...props}>
      <div>
        {eyebrow ? <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B87333]">{eyebrow}</p> : null}
        <h1 className="text-3xl font-bold tracking-tight text-[#0B3D3A]">{title}</h1>
        {description ? <p className="mt-2 max-w-3xl text-sm text-[#40524E]">{description}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </header>
  );
}
