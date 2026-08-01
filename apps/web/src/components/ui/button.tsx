import { cva, type VariantProps } from 'class-variance-authority';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary px-5 py-3 text-primary-foreground shadow-panel hover:bg-[#241C3D]',
        copper:
          'bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-5 py-3 text-white shadow-[0_16px_36px_rgba(124,58,237,0.35)] hover:from-[#7C3AED] hover:to-[#5B21B6]',
        outline:
          'border border-border bg-card/70 px-5 py-3 text-foreground hover:border-[#7C3AED]/50 hover:bg-card',
        ghost: 'px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground',
      },
      size: {
        default: 'h-11',
        sm: 'h-9 px-4',
        lg: 'h-13 px-6 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  ),
);

Button.displayName = 'Button';
