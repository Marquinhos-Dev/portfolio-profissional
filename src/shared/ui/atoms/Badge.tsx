import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

export type BadgeVariant = 'brand' | 'neutral';
export type BadgeSize = 'sm' | 'md';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
}

const variants: Record<BadgeVariant, string> = {
    brand: 'font-semibold text-brand-700 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-900',
    neutral: 'border border-border bg-surface-elevated text-ink-muted',
};

const sizes: Record<BadgeSize, string> = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
};

export function Badge({
    className,
    variant = 'brand',
    size = 'md',
    ...props
}: BadgeProps) {
    return (
        <span
            className={cn('inline-block rounded-full', variants[variant], sizes[size], className)}
            {...props}
        />
    );
}
