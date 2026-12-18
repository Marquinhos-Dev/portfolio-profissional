import { Badge } from '@/shared/ui/atoms/Badge';
import { cn } from '@/shared/utils/cn';

interface SectionHeaderProps {
    badge?: string | undefined;
    title: string;
    description?: string | undefined;
    className?: string | undefined;
}

export function SectionHeader({
    badge,
    title,
    description,
    className,
}: SectionHeaderProps) {
    return (
        <div className={cn('max-w-2xl mb-10', className)}>
            {badge && (
                <Badge className="uppercase tracking-wider mb-4">
                    {badge}
                </Badge>
            )}
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">{title}</h2>
            {description && (
                <p className="mt-2 text-ink-muted leading-relaxed">{description}</p>
            )}
        </div>
    );
}
