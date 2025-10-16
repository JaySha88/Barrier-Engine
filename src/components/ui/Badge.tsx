import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'accent';
  size?: 'sm' | 'md' | 'lg';
}

export default function Badge({ className, variant = 'default', size = 'md', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-full',
        {
          // Variants
          'bg-border-light text-foreground-secondary': variant === 'default',
          'bg-primary-light text-primary': variant === 'primary',
          'bg-success-light text-success': variant === 'success',
          'bg-warning-light text-warning': variant === 'warning',
          'bg-error-light text-error': variant === 'error',
          'bg-accent-light text-accent': variant === 'accent',
          // Sizes
          'text-xs px-2 py-0.5': size === 'sm',
          'text-sm px-3 py-1': size === 'md',
          'text-base px-4 py-1.5': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
