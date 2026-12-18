import { ArrowRight } from 'lucide-react';
import { Badge } from '@/shared/ui/atoms/Badge';
import { buttonVariants } from '@/shared/ui/atoms/buttonVariants';
import { CheckList } from '@/shared/ui/molecules/CheckList';
import { Section } from '@/shared/ui/organisms/Section';

const HERO_BENEFITS = [
    'Sistema que supre sua necessidade',
    'Funciona no celular e computador',
    'Entrega pronta para uso online',
] as const;

export function HeroSection() {
    return (
        <Section bordered={false} className="py-16 md:py-24">
            <Badge className="uppercase tracking-wider mb-5">
                Sites, Sistemas e Aplicativos sob Medida
            </Badge>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-ink max-w-4xl">
                Tecnologia que organiza sua empresa, automatiza processos, e multiplica seus resultados
            </h1>

            <p className="mt-5 text-lg text-ink-muted max-w-2xl leading-relaxed">
                Faço aquilo que sua empresa precisa para se tornar profissional. Vitrine de marca, sistemas de agendamento, vendas online, cardápios digitais e gestão interna
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
                <a
                    href="#orcamento"
                    className={buttonVariants({ variant: 'primary', size: 'lg' })}
                >
                    Simular meu projeto agora
                    <ArrowRight className="w-4 h-4" />
                </a>

                <a
                    href="#solucoes"
                    className={buttonVariants({ variant: 'outline', size: 'lg' })}
                >
                    Entender o que é possível criar
                </a>
            </div>

            <CheckList
                items={HERO_BENEFITS}
                icon="circle"
                layout="grid"
                className="mt-10 pt-8 border-t border-border"
            />
        </Section>
    );
}