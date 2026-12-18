import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

export type CardVariant = 'muted' | 'surface' | 'elevated';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps extends HTMLAttributes<HTMLElement> {
    as?: 'div' | 'article';
    variant?: CardVariant;
    padding?: CardPadding;
    interactive?: boolean;
}

const variants: Record<CardVariant, string> = {
    muted: 'bg-surface-muted',
    surface: 'bg-surface',
    elevated: 'bg-surface-elevated',
};

const paddings: Record<CardPadding, string> = {
    none: '',
    sm: 'p-5',
    md: 'p-6',
    lg: 'p-6 sm:p-8',
};

export function Card({
    as: Component = 'div',
    variant = 'muted',
    padding = 'md',
    interactive = false,
    className,
    ...props
}: CardProps) {
    return (
        <Component
            className={cn(
                'border border-border rounded-card',
                variants[variant],
                paddings[padding],
                interactive && 'transition-colors hover:border-brand-500/50',
                className,
            )}
            {...props}
        />
    );
}
