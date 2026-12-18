import type { ReactNode } from 'react';
import { CreditCard, MessageSquare, ShieldCheck, CloudUpload, Database, Palette } from 'lucide-react';
import { container } from '@/app/di/container';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';
import type { FeatureItem } from '../../domain/portfolio.types';

const FEATURE_ICONS: Record<FeatureItem['iconName'], ReactNode> = {
    payment: <CreditCard className="w-5 h-5" />,
    message: <MessageSquare className="w-5 h-5" />,
    shield: <ShieldCheck className="w-5 h-5" />,
    cloud: <CloudUpload className="w-5 h-5" />,
    database: <Database className="w-5 h-5" />,
    palette: <Palette className="w-5 h-5" />,
};

export function FeaturesGrid() {
    const { features } = container.portfolioRepository.getContent();

    return (
        <Section id="recursos">
            <SectionHeader
                title="Recursos que fazem seu sistema trabalhar sozinho"
                description="Muito além de telas bonitas: integro ferramentas inteligentes para automatizar o trabalho manual da sua equipe no dia a dia."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {features.map((feature) => (
                    <Card key={feature.id} interactive>
                        <IconBox className="mb-4">
                            {FEATURE_ICONS[feature.iconName]}
                        </IconBox>
                        <h3 className="text-lg font-bold text-ink">{feature.title}</h3>
                        <p className="mt-2 text-sm text-ink-muted leading-relaxed">{feature.description}</p>
                    </Card>
                ))}
            </div>
        </Section>
    );
}