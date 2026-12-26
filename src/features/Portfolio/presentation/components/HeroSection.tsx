import type { ReactNode } from 'react';
import { ArrowRight, ShieldCheck, TrendingUp, Wrench } from 'lucide-react';
import { container } from '@/app/di/container';
import { Badge } from '@/shared/ui/atoms/Badge';
import { buttonVariants } from '@/shared/ui/atoms/buttonVariants';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { Section } from '@/shared/ui/organisms/Section';
import type { HeroPillarItem } from '../../domain/portfolio.types';

const PILLAR_ICONS: Record<HeroPillarItem['iconName'], ReactNode> = {
    profit: <TrendingUp className="w-5 h-5" />,
    simple: <ShieldCheck className="w-5 h-5" />,
    custom: <Wrench className="w-5 h-5" />,
};

export function HeroSection() {
    const { hero } = container.portfolioRepository.getContent();

    return (
        <Section bordered={false} className="py-16 md:py-24">
            <Badge className="inline-flex items-center gap-2 uppercase tracking-wider mb-5">
                <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
                {hero.badge}
            </Badge>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-ink max-w-4xl">
                {hero.headline}
            </h1>

            <p className="mt-5 text-lg text-ink-muted max-w-2xl leading-relaxed">
                {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
                <a
                    href="#orcamento"
                    className={buttonVariants({ variant: 'primary', size: 'lg' })}
                >
                    {hero.primaryCta}
                    <ArrowRight className="w-4 h-4" />
                </a>

                <a
                    href="#projetos"
                    className={buttonVariants({ variant: 'outline', size: 'lg' })}
                >
                    {hero.secondaryCta}
                </a>
            </div>

            <div className="mt-12 pt-8 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-5">
                {hero.pillars.map((pillar) => (
                    <Card key={pillar.title} padding="sm" className="flex items-start gap-3.5">
                        <IconBox size="md">{PILLAR_ICONS[pillar.iconName]}</IconBox>
                        <div>
                            <h2 className="text-sm font-bold text-ink">{pillar.title}</h2>
                            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                                {pillar.description}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
