import { env } from './env';

export const siteConfig = {
    name: 'Marcos Conrado',
    title: 'Soluções Digitais para Negócios',
    description:
        'Crio sites, lojas virtuais, sistemas sob medida e automações de WhatsApp para tirar você do trabalho manual, aposentar planilhas confusas e fazer sua empresa crescer com previsibilidade.',
    location: 'Curitiba, PR — Atendimento online para todo o Brasil',
    cnpj: env.VITE_CNPJ,
    email: env.VITE_EMAIL,
    whatsappNumber: env.VITE_WHATSAPP_NUMBER,
    defaultWhatsappMessage:
        'Olá Marcos! Vi seu portfólio e gostaria de conversar sobre um projeto.',
    links: {
        github: env.VITE_GITHUB_URL,
        linkedin: env.VITE_LINKEDIN_URL,
        instagram: env.VITE_INSTAGRAM_URL,
    },
    navItems: [
        { label: 'Por que agora', href: '#por-que-agora' },
        { label: 'Como trabalho', href: '#processo' },
        { label: 'Experiências', href: '#experiencias' },
        { label: 'Projetos', href: '#projetos' },
        { label: 'Sobre mim', href: '#sobre' },
        { label: 'Dúvidas', href: '#duvidas' },
    ],
} as const;