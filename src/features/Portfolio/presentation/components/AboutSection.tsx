import type { ReactNode } from 'react';
import { Code2, GraduationCap, Layers, Rocket, ExternalLink } from 'lucide-react';
import { container } from '@/app/di/container';
import { siteConfig } from '@/core/config/site.config';
import { Badge } from '@/shared/ui/atoms/Badge';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { MetricCard } from '@/shared/ui/molecules/MetricCard';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';
import type { JourneyMilestoneItem } from '../../domain/portfolio.types';

const JOURNEY_ICONS: Record<JourneyMilestoneItem['iconName'], ReactNode> = {
    code: <Code2 className="w-4 h-4" />,
    graduation: <GraduationCap className="w-4 h-4" />,
    layers: <Layers className="w-4 h-4" />,
    rocket: <Rocket className="w-4 h-4" />,
};

export function AboutSection() {
    const { about } = container.portfolioRepository.getContent();

    return (
        <Section id="sobre">
            <SectionHeader
                badge={about.badge}
                title={about.title}
                description={about.subtitle}
            />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Coluna Esquerda: Apresentação Pessoal e Pilares */}
                    <Card padding="lg" className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-4 pb-6 border-b border-border">
                                <IconBox variant="gradient" shape="rounded" size="lg" className="font-bold text-lg">
                                    MC
                                </IconBox>
                                <div>
                                    <h3 className="text-lg font-bold text-ink">{siteConfig.name}</h3>
                                    <p className="text-sm text-brand-700 dark:text-brand-400 font-medium">
                                        {about.role}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
                                {about.bio.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>

                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                                {about.highlights.map((item) => (
                                    <MetricCard
                                        key={item.label}
                                        label={item.label}
                                        value={item.value}
                                        layout="inline"
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-border">
                            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted block mb-3">
                                Especialidades
                            </span>
                            <ul className="flex flex-wrap gap-1.5">
                                {about.skills.map((skill) => (
                                    <li key={skill}>
                                        <Badge variant="neutral" size="sm" className="py-1">
                                            {skill}
                                        </Badge>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium">
                                <a
                                    href={siteConfig.links.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-brand-700 dark:text-brand-400 hover:underline"
                                >
                                    LinkedIn
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                                <a
                                    href={siteConfig.links.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-brand-700 dark:text-brand-400 hover:underline"
                                >
                                    GitHub
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </Card>

                    {/* Coluna Direita: Linha do Tempo da Trajetória e Formação */}
                    <Card padding="lg" className="lg:col-span-7">
                        <h3 className="text-lg font-bold text-ink mb-6">{about.journeyTitle}</h3>

                        <ol className="relative border-l border-border ml-4 space-y-7">
                            {about.journey.map((milestone) => (
                                <li key={milestone.title} className="pl-7 relative">
                                    <IconBox
                                        variant="soft"
                                        shape="circle"
                                        size="sm"
                                        className="absolute -left-4 top-0.5"
                                    >
                                        {JOURNEY_ICONS[milestone.iconName]}
                                    </IconBox>

                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <Badge size="sm" className="uppercase tracking-wider">
                                            {milestone.period}
                                        </Badge>
                                        <span className="text-xs text-ink-muted">
                                            {milestone.context}
                                        </span>
                                    </div>

                                    <h4 className="text-base font-bold text-ink mt-1.5">
                                        {milestone.title}
                                    </h4>
                                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                                        {milestone.description}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </Card>
                </div>
        </Section>
    );
}
