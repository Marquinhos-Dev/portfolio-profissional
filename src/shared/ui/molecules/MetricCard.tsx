import { Card } from '@/shared/ui/atoms/Card';
import { cn } from '@/shared/utils/cn';

interface MetricCardProps {
    label: string;
    value: string;
    layout?: 'stacked' | 'inline' | undefined;
    className?: string | undefined;
}

export function MetricCard({
    label,
    value,
    layout = 'stacked',
    className,
}: MetricCardProps) {
    return (
        <Card
            variant="surface"
            padding="none"
            className={cn(
                'rounded-lg p-3.5',
                layout === 'inline' && 'flex items-center justify-between gap-3',
                className,
            )}
        >
            <span
                className={cn(
                    'text-xs text-ink-muted',
                    layout === 'stacked'
                        ? 'block'
                        : 'font-semibold uppercase tracking-wider',
                )}
            >
                {label}
            </span>
            <span
                className={cn(
                    'font-bold text-ink',
                    layout === 'stacked'
                        ? 'block text-base mt-0.5'
                        : 'text-sm text-right',
                )}
            >
                {value}
            </span>
        </Card>
    );
}
