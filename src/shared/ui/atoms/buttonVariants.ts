import { cn } from '@/shared/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
    primary: 'bg-brand-600 text-on-brand hover:bg-brand-700 shadow-sm hover:shadow-glow',
    secondary: 'bg-surface-muted text-ink hover:bg-surface-elevated border border-border',
    outline: 'border border-border bg-surface text-ink hover:bg-surface-muted hover:border-brand-500',
    ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-surface-muted',
};

const sizes: Record<ButtonSize, string> = {
    sm: 'h-9 px-3 text-sm rounded-lg',
    md: 'h-10 px-4 text-sm rounded-lg',
    lg: 'px-6 py-3.5 text-base rounded-lg',
};

export interface ButtonVariantsOptions {
    variant?: ButtonVariant | undefined;
    size?: ButtonSize | undefined;
    className?: string | undefined;
}

export function buttonVariants({
    variant = 'primary',
    size = 'md',
    className,
}: ButtonVariantsOptions = {}) {
    return cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
        variants[variant],
        sizes[size],
        className,
    );
}
