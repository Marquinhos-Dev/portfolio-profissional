import { container } from '@/app/di/container';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

export function ProcessSteps() {
    const { steps } = container.portfolioRepository.getContent();

    return (
        <Section id="processo">
            <SectionHeader
                title="Como funciona do início à entrega"
                description="Um processo transparente para você acompanhar cada passo sem precisar entender de programação."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {steps.map((step) => (
                    <Card key={step.number} padding="sm">
                        <IconBox variant="solid" shape="circle" size="sm" className="font-bold text-sm mb-4">
                            {step.number}
                        </IconBox>
                        <h3 className="font-bold text-ink">{step.title}</h3>
                        <p className="mt-2 text-sm text-ink-muted leading-relaxed">{step.desc}</p>
                    </Card>
                ))}
            </div>
        </Section>
    );
}