import { Check, CheckCircle2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface CheckListProps {
    items: readonly string[];
    icon?: 'check' | 'circle' | undefined;
    layout?: 'vertical' | 'grid' | undefined;
    className?: string | undefined;
}

export function CheckList({
    items,
    icon = 'check',
    layout = 'vertical',
    className,
}: CheckListProps) {
    const Icon = icon === 'circle' ? CheckCircle2 : Check;

    return (
        <ul
            className={cn(
                layout === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-ink-muted'
                    : 'space-y-2.5 text-sm text-ink',
                className,
            )}
        >
            {items.map((item) => (
                <li
                    key={item}
                    className={cn(
                        'flex gap-2.5',
                        layout === 'grid' ? 'items-center gap-2' : 'items-start',
                    )}
                >
                    <Icon
                        className={cn(
                            'w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0',
                            layout === 'vertical' && 'mt-0.5',
                        )}
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}
