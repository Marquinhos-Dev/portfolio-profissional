import { siteConfig } from '@/core/config/site.config';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { HeroSection } from '@/features/Portfolio/presentation/components/HeroSection';
import { MarketArgumentSection } from '@/features/Portfolio/presentation/components/MarketArgumentSection';
import { ProcessSteps } from '@/features/Portfolio/presentation/components/ProcessSteps';
import { ExperienceSection } from '@/features/Portfolio/presentation/components/ExperienceSection';
import { ProjectsShowcase } from '@/features/Portfolio/presentation/components/ProjectsShowcase';
import { AboutSection } from '@/features/Portfolio/presentation/components/AboutSection';
import { BriefingForm } from '@/features/Portfolio/presentation/components/BriefingForm';
import { FaqSection } from '@/features/Portfolio/presentation/components/FaqSection';

export function HomePage() {
    useDocumentTitle(siteConfig.title, {
        description: siteConfig.description,
    });

    return (
        <>
            <HeroSection />
            <MarketArgumentSection />
            <ProcessSteps />
            <ExperienceSection />
            <ProjectsShowcase />
            <AboutSection />
            <BriefingForm />
            <FaqSection />
        </>
    );
}
