import { ArrowRight } from 'lucide-react';
import { container } from '@/app/di/container';
import { buttonVariants } from '@/shared/ui/atoms/buttonVariants';
import { Card } from '@/shared/ui/atoms/Card';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

export function MarketArgumentSection() {
    const { argument } = container.portfolioRepository.getContent();

    return (
        <Section id="por-que-agora">
            <SectionHeader
                badge={argument.badge}
                title={argument.title}
                className="max-w-3xl mb-8"
            />

            <Card padding="lg" className="border-l-4 border-l-brand-500">
                <div className="space-y-4 text-base sm:text-lg leading-relaxed max-w-4xl">
                    {argument.paragraphs.map((paragraph, index) => {
                        const isLast = index === argument.paragraphs.length - 1;
                        return (
                            <p
                                key={index}
                                className={isLast ? 'text-ink font-medium' : 'text-ink-muted'}
                            >
                                {paragraph}
                            </p>
                        );
                    })}
                </div>

                <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-base font-bold text-ink">{argument.ctaHighlight}</p>
                    <a
                        href="#orcamento"
                        className={buttonVariants({ variant: 'primary', size: 'md' })}
                    >
                        {argument.ctaLabel}
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </Card>
        </Section>
    );
}
