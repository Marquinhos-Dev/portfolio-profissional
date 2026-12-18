import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

type AlertVariant = 'success' | 'error';

interface AlertProps {
    variant?: AlertVariant | undefined;
    children: ReactNode;
    className?: string | undefined;
}

const variants: Record<AlertVariant, string> = {
    success: 'text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/50 border border-brand-200 dark:border-brand-900',
    error: 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900',
};

export function Alert({
    variant = 'success',
    children,
    className,
}: AlertProps) {
    const Icon = variant === 'error' ? AlertCircle : CheckCircle2;

    return (
        <div
            role={variant === 'error' ? 'alert' : 'status'}
            className={cn(
                'flex items-center gap-2 text-sm p-3.5 rounded-lg',
                variants[variant],
                className,
            )}
        >
            <Icon
                className={cn(
                    'w-4 h-4 shrink-0',
                    variant === 'success'
                        ? 'text-brand-600 dark:text-brand-400'
                        : 'text-red-600 dark:text-red-400',
                )}
            />
            <span>{children}</span>
        </div>
    );
}
