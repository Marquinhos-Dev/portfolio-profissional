import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

interface AccordionItemProps {
    title: string;
    children: ReactNode;
    defaultOpen?: boolean | undefined;
    className?: string | undefined;
}

export function AccordionItem({
    title,
    children,
    defaultOpen,
    className,
}: AccordionItemProps) {
    return (
        <details
            open={defaultOpen}
            className={cn(
                'group border border-border rounded-card p-5 bg-surface-muted',
                className,
            )}
        >
            <summary className="font-semibold text-ink cursor-pointer list-none flex justify-between items-center gap-4">
                <span>{title}</span>
                <span className="text-brand-600 dark:text-brand-400 text-xl font-normal group-open:rotate-45 transition-transform">
                    +
                </span>
            </summary>
            <div className="mt-3 text-sm text-ink-muted leading-relaxed">
                {children}
            </div>
        </details>
    );
}
