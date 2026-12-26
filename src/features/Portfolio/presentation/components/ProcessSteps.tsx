import { CheckCircle2 } from 'lucide-react';
import { container } from '@/app/di/container';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

export function ProcessSteps() {
    const { process } = container.portfolioRepository.getContent();

    return (
        <Section id="processo">
            <SectionHeader
                badge={process.badge}
                title={process.title}
                className="max-w-3xl"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {process.steps.map((step) => (
                    <Card key={step.number} padding="sm">
                        <IconBox
                            variant="solid"
                            shape="circle"
                            size="sm"
                            className="font-bold text-sm mb-4"
                        >
                            {step.number}
                        </IconBox>
                        <h3 className="font-bold text-ink">{step.title}</h3>
                        <p className="mt-2 text-sm text-ink-muted leading-relaxed">{step.desc}</p>
                    </Card>
                ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {process.guarantees.map((guarantee) => (
                    <Card
                        key={guarantee.title}
                        variant="surface"
                        padding="sm"
                        className="flex items-start gap-3"
                    >
                        <CheckCircle2 className="w-5 h-5 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="text-sm font-bold text-ink">{guarantee.title}</h3>
                            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                                {guarantee.description}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
