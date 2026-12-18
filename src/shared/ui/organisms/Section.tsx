import type { ReactNode } from 'react';
import { Container } from '@/shared/ui/atoms/Container';
import { cn } from '@/shared/utils/cn';

interface SectionProps {
    id?: string | undefined;
    bordered?: boolean | undefined;
    className?: string | undefined;
    containerClassName?: string | undefined;
    children: ReactNode;
}

export function Section({
    id,
    bordered = true,
    className,
    containerClassName,
    children,
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                'py-16 md:py-20',
                bordered && 'border-t border-border',
                className,
            )}
        >
            <Container className={containerClassName}>{children}</Container>
        </section>
    );
}
