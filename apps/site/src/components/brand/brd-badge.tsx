import { cn } from '@/lib/utils';

/**
 * Official BRD Car World Limited logo: a red-over-blue rounded badge with
 * the "BRD" diamond mark on top and the "BRD CAR WORLD LIMITED" wordmark
 * banner below.
 */
export function BrdBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 195"
      className={cn('h-12 w-auto shrink-0', className)}
      role="img"
      aria-label="BRD Car World Limited"
    >
      <defs>
        <clipPath id="brd-badge-clip">
          <rect x="3" y="3" width="334" height="189" rx="26" />
        </clipPath>
        <linearGradient id="brd-badge-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0353B" />
          <stop offset="100%" stopColor="#D3161B" />
        </linearGradient>
      </defs>

      <g clipPath="url(#brd-badge-clip)">
        <rect x="0" y="0" width="340" height="140" fill="url(#brd-badge-red)" />
        <rect x="0" y="140" width="340" height="55" fill="#0A2FA0" />
      </g>

      <rect
        x="3"
        y="3"
        width="334"
        height="189"
        rx="26"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="2"
      />

      <rect
        x="130"
        y="30"
        width="80"
        height="80"
        rx="4"
        transform="rotate(45 170 70)"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7"
      />
      <text
        x="170"
        y="93"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight={900}
        fontStyle="italic"
        fontSize="62"
        fill="#ffffff"
        letterSpacing="-2"
      >
        BRD
      </text>

      <text
        x="170"
        y="172"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight={700}
        fontSize="20"
        fill="#ffffff"
        textLength="300"
        lengthAdjust="spacingAndGlyphs"
      >
        BRD CAR WORLD LIMITED
      </text>
    </svg>
  );
}
