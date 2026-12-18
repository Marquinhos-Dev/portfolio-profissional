export interface SolutionItem {
    id: 'landing-page' | 'dashboard' | 'saas' | 'apk';
    badge: string;
    title: string;
    fullDesc: string;
    idealFor: string;
    highlights: string[];
    previewTitle: string;
    previewMetrics: { label: string; value: string }[];
}

export interface FeatureItem {
    id: string;
    title: string;
    description: string;
    iconName: 'payment' | 'message' | 'shield' | 'cloud' | 'database' | 'palette';
}

export interface ProcessStepItem {
    number: string;
    title: string;
    desc: string;
}

export interface ProjectCaseItem {
    title: string;
    problem: string;
    solution: string;
    tags: string[];
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface JourneyMilestoneItem {
    period: string;
    title: string;
    context: string;
    description: string;
    iconName: 'code' | 'graduation' | 'layers' | 'rocket';
}

export interface AboutHighlightItem {
    label: string;
    value: string;
}

export interface AboutContent {
    badge: string;
    title: string;
    subtitle: string;
    role: string;
    bio: string[];
    highlights: AboutHighlightItem[];
    skills: string[];
    journeyTitle: string;
    journey: JourneyMilestoneItem[];
}

export interface PortfolioContent {
    about: AboutContent;
    solutions: SolutionItem[];
    features: FeatureItem[];
    steps: ProcessStepItem[];
    projects: ProjectCaseItem[];
    faqs: FaqItem[];
}