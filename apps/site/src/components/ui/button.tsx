import { cn } from '@/lib/utils';
import Link from 'next/link';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-arena-red text-white hover:bg-arena-red-dark shadow-card',
  secondary: 'bg-nexa-blue text-white hover:bg-nexa-blue-dark shadow-card',
  outline: 'border-2 border-arena-red text-arena-red hover:bg-arena-red hover:text-white',
  ghost: 'text-navy hover:bg-navy/5',
  white: 'bg-white text-navy hover:bg-white/90 shadow-card',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base',
};

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold tracking-tight transition disabled:pointer-events-none disabled:opacity-50';

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ComponentProps<'button'> & { variant?: Variant; size?: Size }) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}

export function LinkButton({
  className,
  variant = 'primary',
  size = 'md',
  href,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size; href: string }) {
  return <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}
