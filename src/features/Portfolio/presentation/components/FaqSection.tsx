import { container } from '@/app/di/container';
import { AccordionItem } from '@/shared/ui/molecules/AccordionItem';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

export function FaqSection() {
    const { faqs } = container.portfolioRepository.getContent();

    return (
        <Section id="duvidas">
            <div className="max-w-3xl mx-auto">
                <SectionHeader
                    badge="Tire suas dúvidas"
                    title="Dúvidas frequentes"
                    description="Respostas diretas para as perguntas mais comuns de quem vai tirar um projeto do papel."
                    className="mb-8"
                />

                <div className="space-y-3">
                    {faqs.map((item) => (
                        <AccordionItem key={item.question} title={item.question}>
                            <p>{item.answer}</p>
                        </AccordionItem>
                    ))}
                </div>
            </div>
        </Section>
    );
}
