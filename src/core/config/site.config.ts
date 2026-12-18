import { env } from './env';

export const siteConfig = {
    name: 'Marcos Conrado',
    title: 'Marcos Conrado | Desenvolvedor',
    description:
        'Transformo ideias em sites, painéis de controle, sistemas web e aplicativos Android que organizam sua empresa e aumentam suas vendas.',
    whatsappNumber: env.VITE_WHATSAPP_NUMBER,
    defaultWhatsappMessage:
        'Olá Marcos! Vi seu portfólio e gostaria de conversar sobre um projeto.',
    links: {
        github: env.VITE_GITHUB_URL,
        linkedin: env.VITE_LINKEDIN_URL,
    },
    navItems: [
        { label: 'O que é possível criar', href: '#solucoes' },
        { label: 'Funcionalidades', href: '#recursos' },
        { label: 'Como funciona', href: '#processo' },
        { label: 'Projetos', href: '#projetos' },
        { label: 'Sobre mim', href: '#sobre' },
        { label: 'Dúvidas', href: '#duvidas' },
    ],
} as const;