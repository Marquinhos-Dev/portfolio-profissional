export interface HeroPillarItem {
    title: string;
    description: string;
    iconName: 'profit' | 'simple' | 'custom';
}

export interface HeroContent {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    pillars: HeroPillarItem[];
}

export interface ArgumentContent {
    badge: string;
    title: string;
    paragraphs: string[];
    ctaHighlight: string;
    ctaLabel: string;
}

export interface ProcessStepItem {
    number: string;
    title: string;
    desc: string;
}

export interface ProcessGuaranteeItem {
    title: string;
    description: string;
}

export interface ProcessContent {
    badge: string;
    title: string;
    steps: ProcessStepItem[];
    guarantees: ProcessGuaranteeItem[];
}

export interface ExperienceItem {
    period: string;
    title: string;
    description: string;
    iconName: 'rocket' | 'code' | 'graduation' | 'layers';
}

export interface ExperienceContent {
    badge: string;
    title: string;
    practiceTitle: string;
    practice: ExperienceItem[];
    educationTitle: string;
    education: ExperienceItem[];
}

export interface ProjectCaseItem {
    title: string;
    problem: string;
    solution: string;
    tags: string[];
    demoUrl?: string | undefined;
}

export interface SolutionCatalogItem {
    id: string;
    title: string;
    idealFor: string;
    solves: string;
    iconName:
        | 'landing'
        | 'globe'
        | 'store'
        | 'menu'
        | 'cart'
        | 'calendar'
        | 'chart'
        | 'wallet'
        | 'bot'
        | 'app';
}

export interface ProjectsContent {
    badge: string;
    title: string;
    cases: ProjectCaseItem[];
    catalogTitle: string;
    catalogSubtitle: string;
    catalog: SolutionCatalogItem[];
}

export interface ReadyFeatureItem {
    id: string;
    title: string;
    description: string;
    iconName: 'payment' | 'message' | 'users' | 'cloud' | 'ai' | 'activity';
}

export interface TechCategoryItem {
    category: string;
    items: string[];
}

export interface AboutContent {
    badge: string;
    title: string;
    role: string;
    bio: string[];
    featuresTitle: string;
    features: ReadyFeatureItem[];
    techTitle: string;
    techSubtitle: string;
    techGroups: TechCategoryItem[];
}

export interface ContactContent {
    badge: string;
    title: string;
    description: string;
    projectTypes: string[];
    extraFeatures: string[];
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface PortfolioContent {
    hero: HeroContent;
    argument: ArgumentContent;
    process: ProcessContent;
    experience: ExperienceContent;
    projects: ProjectsContent;
    about: AboutContent;
    contact: ContactContent;
    faqs: FaqItem[];
}
