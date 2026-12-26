import type { ReactNode } from 'react';
import {
    BarChart3,
    Bot,
    Calendar,
    ExternalLink,
    Globe,
    Layout,
    ShoppingCart,
    Smartphone,
    Store,
    UtensilsCrossed,
    Wallet,
} from 'lucide-react';
import { container } from '@/app/di/container';
import { Badge } from '@/shared/ui/atoms/Badge';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';
import type { SolutionCatalogItem } from '../../domain/portfolio.types';

const CATALOG_ICONS: Record<SolutionCatalogItem['iconName'], ReactNode> = {
    landing: <Layout className="w-4 h-4" />,
    globe: <Globe className="w-4 h-4" />,
    store: <Store className="w-4 h-4" />,
    menu: <UtensilsCrossed className="w-4 h-4" />,
    cart: <ShoppingCart className="w-4 h-4" />,
    calendar: <Calendar className="w-4 h-4" />,
    chart: <BarChart3 className="w-4 h-4" />,
    wallet: <Wallet className="w-4 h-4" />,
    bot: <Bot className="w-4 h-4" />,
    app: <Smartphone className="w-4 h-4" />,
};

export function ProjectsShowcase() {
    const { projects } = container.portfolioRepository.getContent();

    return (
        <Section id="projetos">
            <SectionHeader
                badge={projects.badge}
                title={projects.title}
                className="max-w-3xl"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.cases.map((project) => (
                    <Card
                        as="article"
                        key={project.title}
                        className="flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-lg font-bold text-ink">{project.title}</h3>

                            <div className="mt-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                                    O Problema
                                </span>
                                <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                                    {project.problem}
                                </p>
                            </div>

                            <div className="mt-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                                    A Solução
                                </span>
                                <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                                    {project.solution}
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-border">
                            <ul className="flex flex-wrap gap-1.5">
                                {project.tags.map((tag) => (
                                    <li key={tag}>
                                        <Badge variant="neutral" size="sm" className="py-1">
                                            {tag}
                                        </Badge>
                                    </li>
                                ))}
                            </ul>

                            {project.demoUrl && (
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-400 hover:underline"
                                >
                                    Ver demonstração
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            <div id="solucoes" className="mt-16 pt-14 border-t border-border">
                <div className="max-w-2xl mb-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink">
                        {projects.catalogTitle}
                    </h3>
                    <p className="mt-2 text-ink-muted leading-relaxed">
                        {projects.catalogSubtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.catalog.map((item) => (
                        <Card
                            key={item.id}
                            interactive
                            padding="sm"
                            className="flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-3">
                                    <IconBox size="sm">{CATALOG_ICONS[item.iconName]}</IconBox>
                                    <h4 className="font-bold text-ink">{item.title}</h4>
                                </div>
                                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                                    {item.solves}
                                </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-dashed border-border text-xs sm:text-sm">
                                <span className="font-semibold text-brand-600 dark:text-brand-400">
                                    Ideal para:{' '}
                                </span>
                                <span className="text-ink-muted">{item.idealFor}</span>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <a
                        href="#orcamento"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-400 hover:underline"
                    >
                        Não encontrou exatamente o que precisa? Vamos desenhar juntos →
                    </a>
                </div>
            </div>
        </Section>
    );
}
