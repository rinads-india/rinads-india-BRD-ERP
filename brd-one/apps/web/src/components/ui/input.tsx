import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      type={type}
      className={cn(
        'h-12 w-full rounded-2xl border border-input bg-card/80 px-4 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-[#B87333] focus:ring-4 focus:ring-[#B87333]/15',
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);

Input.displayName = 'Input';
