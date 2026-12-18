import { container } from '@/app/di/container';
import { Badge } from '@/shared/ui/atoms/Badge';
import { Card } from '@/shared/ui/atoms/Card';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

export function ProjectsShowcase() {
    const { projects } = container.portfolioRepository.getContent();

    return (
        <Section id="projetos">
            <SectionHeader
                title="Exemplos de soluções na prática"
                description="Veja como problemas comuns do dia a dia são resolvidos com tecnologia aplicada de forma simples:"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((project) => (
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
                                <p className="mt-1 text-sm text-ink-muted leading-relaxed">{project.problem}</p>
                            </div>

                            <div className="mt-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                                    A Solução
                                </span>
                                <p className="mt-1 text-sm text-ink-muted leading-relaxed">{project.solution}</p>
                            </div>
                        </div>

                        <ul className="mt-5 pt-4 border-t border-border flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                                <li key={tag}>
                                    <Badge variant="neutral" size="sm" className="py-1">
                                        {tag}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>
        </Section>
    );
}