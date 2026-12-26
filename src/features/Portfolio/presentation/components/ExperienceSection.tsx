import type { ReactNode } from 'react';
import { Code2, GraduationCap, Layers, Rocket } from 'lucide-react';
import { container } from '@/app/di/container';
import { Badge } from '@/shared/ui/atoms/Badge';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';
import type { ExperienceItem } from '../../domain/portfolio.types';

const EXPERIENCE_ICONS: Record<ExperienceItem['iconName'], ReactNode> = {
    rocket: <Rocket className="w-4 h-4" />,
    code: <Code2 className="w-4 h-4" />,
    graduation: <GraduationCap className="w-4 h-4" />,
    layers: <Layers className="w-4 h-4" />,
};

interface TimelineCardProps {
    title: string;
    items: ExperienceItem[];
}

function TimelineCard({ title, items }: TimelineCardProps) {
    return (
        <Card padding="lg">
            <h3 className="text-lg font-bold text-ink mb-6">{title}</h3>

            <ol className="relative border-l border-border ml-4 space-y-7">
                {items.map((item) => (
                    <li key={item.title} className="pl-7 relative">
                        <IconBox
                            variant="soft"
                            shape="circle"
                            size="sm"
                            className="absolute -left-4 top-0.5"
                        >
                            {EXPERIENCE_ICONS[item.iconName]}
                        </IconBox>

                        <Badge size="sm" className="uppercase tracking-wider">
                            {item.period}
                        </Badge>

                        <h4 className="text-base font-bold text-ink mt-2">{item.title}</h4>
                        <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                            {item.description}
                        </p>
                    </li>
                ))}
            </ol>
        </Card>
    );
}

export function ExperienceSection() {
    const { experience } = container.portfolioRepository.getContent();

    return (
        <Section id="experiencias">
            <SectionHeader
                badge={experience.badge}
                title={experience.title}
                className="max-w-3xl"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TimelineCard title={experience.practiceTitle} items={experience.practice} />
                <TimelineCard title={experience.educationTitle} items={experience.education} />
            </div>
        </Section>
    );
}
