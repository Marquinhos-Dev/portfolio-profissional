import type { ReactNode } from 'react';
import {
    Activity,
    CloudUpload,
    CreditCard,
    ExternalLink,
    MapPin,
    MessageSquare,
    Sparkles,
    Users,
} from 'lucide-react';
import { container } from '@/app/di/container';
import { siteConfig } from '@/core/config/site.config';
import { Badge } from '@/shared/ui/atoms/Badge';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';
import type { ReadyFeatureItem } from '../../domain/portfolio.types';

const FEATURE_ICONS: Record<ReadyFeatureItem['iconName'], ReactNode> = {
    payment: <CreditCard className="w-5 h-5" />,
    message: <MessageSquare className="w-5 h-5" />,
    users: <Users className="w-5 h-5" />,
    cloud: <CloudUpload className="w-5 h-5" />,
    ai: <Sparkles className="w-5 h-5" />,
    activity: <Activity className="w-5 h-5" />,
};

export function AboutSection() {
    const { about } = container.portfolioRepository.getContent();

    return (
        <Section id="sobre">
            <SectionHeader badge={about.badge} title={about.title} className="max-w-3xl" />

            <Card padding="lg">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 flex flex-col gap-5">
                        <div className="flex items-center gap-4">
                            <IconBox
                                variant="gradient"
                                shape="rounded"
                                size="lg"
                                className="font-bold text-lg"
                            >
                                MC
                            </IconBox>
                            <div>
                                <h3 className="text-lg font-bold text-ink">{siteConfig.name}</h3>
                                <p className="text-sm text-brand-700 dark:text-brand-400 font-medium">
                                    {about.role}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-2 text-sm text-ink-muted">
                            <MapPin className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
                            <span>{siteConfig.location}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                            {siteConfig.links.instagram && (
                                <a
                                    href={siteConfig.links.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-brand-700 dark:text-brand-400 hover:underline"
                                >
                                    Instagram
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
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

                    <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
                        {about.bio.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </Card>

            <div className="mt-12">
                <h3 className="text-xl sm:text-2xl font-bold text-ink mb-6">
                    {about.featuresTitle}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {about.features.map((feature) => (
                        <Card key={feature.id} interactive padding="sm">
                            <IconBox className="mb-3.5">
                                {FEATURE_ICONS[feature.iconName]}
                            </IconBox>
                            <h4 className="text-base font-bold text-ink">{feature.title}</h4>
                            <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>

            <Card padding="lg" className="mt-10">
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-ink">{about.techTitle}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{about.techSubtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {about.techGroups.map((group) => (
                        <div key={group.category}>
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-400 block mb-3">
                                {group.category}
                            </span>
                            <ul className="flex flex-wrap gap-1.5">
                                {group.items.map((tech) => (
                                    <li key={tech}>
                                        <Badge variant="neutral" size="sm" className="py-1">
                                            {tech}
                                        </Badge>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Card>
        </Section>
    );
}
