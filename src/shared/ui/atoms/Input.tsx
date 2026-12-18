import type { InputHTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
    return (
        <input
            className={cn(
                'w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-ink placeholder:text-ink-muted transition-colors focus:outline-none focus:border-brand-600 disabled:opacity-50',
                className,
            )}
            {...props}
        />
    );
}
