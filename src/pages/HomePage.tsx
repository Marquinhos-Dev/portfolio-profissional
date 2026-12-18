import { siteConfig } from '@/core/config/site.config';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { HeroSection } from '@/features/Portfolio/presentation/components/HeroSection';
import { SolutionsExplorer } from '@/features/Portfolio/presentation/components/SolutionsExplorer';
import { FeaturesGrid } from '@/features/Portfolio/presentation/components/FeaturesGrid';
import { ProcessSteps } from '@/features/Portfolio/presentation/components/ProcessSteps';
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
            <SolutionsExplorer />
            <FeaturesGrid />
            <ProcessSteps />
            <ProjectsShowcase />
            <AboutSection />
            <BriefingForm />
            <FaqSection />
        </>
    );
}
