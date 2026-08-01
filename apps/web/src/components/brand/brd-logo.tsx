import { cn } from '@/lib/utils';

/**
 * Recreation of the BRD Car World Limited corporate mark: a red rounded
 * badge with a white diamond frame and bold italic "BRD" lettering.
 */
export function BrdMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn('size-10 shrink-0', className)}
      role="img"
      aria-label="BRD"
    >
      <defs>
        <linearGradient id="brd-mark-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0353B" />
          <stop offset="100%" stopColor="#D3161B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="22" fill="url(#brd-mark-bg)" />
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="22"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.18"
        strokeWidth="2"
      />
      <rect
        x="50"
        y="16"
        width="48"
        height="48"
        rx="6"
        transform="rotate(45 50 50)"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6"
      />
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight={800}
        fontStyle="italic"
        fontSize="34"
        fill="#ffffff"
        letterSpacing="-1"
      >
        BRD
      </text>
    </svg>
  );
}

/**
 * "BRD CAR WORLD LIMITED" wordmark lockup used alongside the icon mark.
 */
export function BrdWordmark({
  className,
  tone = 'dark',
}: {
  className?: string;
  tone?: 'dark' | 'light';
}) {
  const primary = tone === 'dark' ? '#1B2A6B' : '#F1EEFB';
  const secondary = tone === 'dark' ? '#1B2A6B' : '#F1EEFB';

  return (
    <div className={cn('leading-none', className)}>
      <p
        className="font-display text-xl font-extrabold italic tracking-tight"
        style={{ color: primary }}
      >
        BRD
      </p>
      <p
        className="mt-0.5 text-[0.58rem] font-bold uppercase tracking-[0.2em]"
        style={{ color: secondary, opacity: tone === 'dark' ? 0.82 : 0.68 }}
      >
        Car World Limited
      </p>
    </div>
  );
}

/**
 * Full BRD brand lockup: icon mark + wordmark, used across the sidebar,
 * login screen, and other primary brand touch points.
 */
export function BrdLogo({
  className,
  markClassName,
  wordmarkClassName,
  tone = 'dark',
  showWordmark = true,
}: {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  tone?: 'dark' | 'light';
  showWordmark?: boolean;
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <BrdMark className={markClassName} />
      {showWordmark ? <BrdWordmark tone={tone} className={wordmarkClassName} /> : null}
    </div>
  );
}
