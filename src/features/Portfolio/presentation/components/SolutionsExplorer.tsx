import { useState, type ReactNode } from 'react';
import { Layout, BarChart3, Cloud, Smartphone } from 'lucide-react';
import { container } from '@/app/di/container';
import { Badge } from '@/shared/ui/atoms/Badge';
import { Button } from '@/shared/ui/atoms/Button';
import { Card } from '@/shared/ui/atoms/Card';
import { CheckList } from '@/shared/ui/molecules/CheckList';
import { MetricCard } from '@/shared/ui/molecules/MetricCard';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';
import type { SolutionItem } from '../../domain/portfolio.types';

const ICONS: Record<SolutionItem['id'], ReactNode> = {
    'landing-page': <Layout className="w-4 h-4" />,
    dashboard: <BarChart3 className="w-4 h-4" />,
    saas: <Cloud className="w-4 h-4" />,
    apk: <Smartphone className="w-4 h-4" />,
};

export function SolutionsExplorer() {
    const { solutions } = container.portfolioRepository.getContent();
    const [selectedId, setSelectedId] = useState<SolutionItem['id']>('landing-page');
    const active = solutions.find((s) => s.id === selectedId) ?? solutions[0];

    if (!active) return null;

    return (
        <Section id="solucoes">
            <SectionHeader
                title="O que eu posso construir para o seu negócio"
                description="Clique em cada opção abaixo para entender em linguagem simples qual formato resolve a necessidade da sua empresa:"
                className="mb-8"
            />

            <div className="flex flex-wrap gap-2 mb-8">
                {solutions.map((item) => {
                    const isActive = item.id === active.id;
                    return (
                        <Button
                            key={item.id}
                            variant={isActive ? 'primary' : 'outline'}
                            onClick={() => setSelectedId(item.id)}
                            className={isActive ? 'shadow-glow' : undefined}
                        >
                            {ICONS[item.id]}
                            {item.title}
                        </Button>
                    );
                })}
            </div>

            <Card padding="lg" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                        <Badge className="mb-3">{active.badge}</Badge>
                        <h3 className="text-2xl font-bold text-ink">{active.title}</h3>
                        <p className="mt-3 text-ink-muted leading-relaxed">{active.fullDesc}</p>

                        <CheckList items={active.highlights} className="mt-5" />
                    </div>

                    <div className="mt-6 pt-5 border-t border-dashed border-border text-sm">
                        <span className="font-semibold text-brand-600 dark:text-brand-400">Ideal para: </span>
                        <span className="text-ink-muted">{active.idealFor}</span>
                    </div>
                </div>

                <Card variant="elevated" padding="sm" className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-border">
                            <span className="text-xs font-semibold text-ink-muted">{active.previewTitle}</span>
                            <div className="flex gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                                <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                            </div>
                        </div>

                        <div className="space-y-3">
                            {active.previewMetrics.map((metric) => (
                                <MetricCard
                                    key={metric.label}
                                    label={metric.label}
                                    value={metric.value}
                                />
                            ))}
                        </div>
                    </div>

                    <a
                        href="#orcamento"
                        className="mt-5 block text-center text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                    >
                        Quero um {active.title} para meu negócio →
                    </a>
                </Card>
            </Card>
        </Section>
    );
}