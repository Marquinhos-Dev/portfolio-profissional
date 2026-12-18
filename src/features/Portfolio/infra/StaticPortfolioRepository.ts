import type { IPortfolioRepository } from '../domain/IPortfolioRepository';
import type { PortfolioContent } from '../domain/portfolio.types';

const PORTFOLIO_CONTENT: PortfolioContent = {
    about: {
        badge: 'Sobre mim',
        title: 'Quem está por trás do código',
        subtitle:
            'Unindo base sólida em Engenharia de Software, disciplina e experiência prática em projetos reais para construir sistemas confiáveis e orientados a resultado.',
        role: 'Desenvolvedor Full Stack & Estudante de Engenharia de Software',
        bio: [
            'Sou Marcos, desenvolvedor Full Stack. Focado em transformar problemas reais de negócios em sistemas web, APIs e automações simples de usar e fáceis de manter.',
        ],
        highlights: [
            { label: 'Atuação', value: 'Sistemas Web, Internos, Automações' },
            { label: 'Diferencial', value: 'Arquitetura Limpa' },
        ],
        skills: [
            'TypeScript & Node.js',
            'React & Tailwind CSS',
            'Arquitetura Limpa & Hexagonal',
            'PostgreSQL & MongoDB',
            'APIs REST',
            'CI/CD',
            'Docker',
            'Pagamentos Online',
            'Integrações WhatsApp',
            'Emails transacionais',
            'Automações com Python & n8n',
        ],
        journeyTitle: 'Trajetória e Formação',
        journey: [
            {
                period: '2022 - 2024',
                title: 'Técnico em Análise e Desenvolvimento de Sistemas',
                context: '',
                description:
                    'Base de conhecimentos em algoritmos, banco de dados relacionais e não relacionais, desenvolvimento web e backend, estrutura de dados, engenharia de requisitos, e utilização correta da Inteligência Artificial.',
                iconName: 'layers',
            },
            {
                period: '2025 -',
                title: 'Graduação em Engenharia de Software',
                context: '',
                description:
                    'Formação focada no ciclo completo de desenvolvimento: análise de requisitos, sistemas operacionais, bancos de dados distribuídos, padrões web e boas práticas de arquitetura de software.',
                iconName: 'graduation',
            },
            {
                period: '2025 - 2026',
                title: 'Desenvolvimento de Plataformas em Produção',
                context: '',
                description:
                    'Desenvolvimento completo de plataformas em produção: APIs em Node.js/TypeScript, arquitetura de microsserviços, métodos de pagamentos, filas e mensageria, CI/CD, integrações com IA.',
                iconName: 'code',
            },
            {
                period: 'Atualmente',
                title: 'Soluções Digitais sob Medida para Empresas',
                context: '',
                description:
                    'Criação de sistemas web, painéis administrativos, integrações de PDV/pagamentos e automações de processos desenhadas para eliminar trabalho manual e dar escala à operação de negócios.',
                iconName: 'rocket',
            },
        ],
    },
    solutions: [
        {
            id: 'landing-page',
            badge: 'Vitrine de Vendas',
            title: 'Landing Page',
            fullDesc:
                'Uma página única, rápida e persuasiva desenhada com um objetivo claro: apresentar seu serviço com autoridade, tirar dúvidas e levar o visitante direto para o pedido de orçamento no WhatsApp ou compra.',
            idealFor: 'Lançamentos, anúncios no Instagram/Google, clínicas, escritórios e prestadores de serviço.',
            highlights: [
                'Carregamento rápido tanto no celular quanto no computador',
                'Botões estratégicos direcionando para o WhatsApp',
                'Estrutura otimizada para aparecer nas buscas do Google',
            ],
            previewTitle: 'Exemplo: Página de Captação de Clientes',
            previewMetrics: [
                { label: 'Objetivo Principal', value: 'Gerar Orçamentos' },
                { label: 'Experiência', value: 'Leitura direta e sem enrolação' },
                { label: 'Foco', value: 'Conversão em Vendas' },
            ],
        },
        {
            id: 'dashboard',
            badge: 'Centro de Comando',
            title: 'Dashboard (Painel de Controle)',
            fullDesc:
                'Um painel visual com gráficos e indicadores claros que reúne as informações da sua empresa em um só lugar, substituindo planilhas confusas e permitindo decisões rápidas.',
            idealFor: 'Donos de empresa e gestores que precisam acompanhar vendas, estoque e financeiro em tempo real.',
            highlights: [
                'Indicadores de faturamento, pedidos e metas em tempo real',
                'Filtros simples por período, equipe ou categoria',
                'Relatórios prontos para acompanhar o crescimento do negócio',
            ],
            previewTitle: 'Exemplo: Painel Financeiro e Operacional',
            previewMetrics: [
                { label: 'Faturamento do Mês', value: 'R$ 48.920,00' },
                { label: 'Pedidos Concluídos', value: '312 atendimentos' },
                { label: 'Organização', value: 'Planilhas aposentadas' },
            ],
        },
        {
            id: 'saas',
            badge: 'Plataforma na Nuvem',
            title: 'SaaS (Sistema Web Completo)',
            fullDesc:
                'Um sistema completo acessível direto pelo navegador, sem instalar nada. Seus clientes ou sua equipe entram com login e senha para usar ferramentas, agendar serviços ou assinar planos.',
            idealFor: 'Sistemas de gestão interna, plataformas de agendamento, áreas de membros ou startups.',
            highlights: [
                'Acesso seguro de qualquer computador ou celular com internet',
                'Perfis separados (Administrador, Gerente, Funcionário e Cliente)',
                'Cobrança automática de mensalidades ou serviços online',
            ],
            previewTitle: 'Exemplo: Plataforma Multi-Usuários',
            previewMetrics: [
                { label: 'Acesso', value: 'Navegador (Nuvem)' },
                { label: 'Perfis de Acesso', value: 'Admin / Equipe / Cliente' },
                { label: 'Disponibilidade', value: '24 horas por dia' },
            ],
        },
        {
            id: 'apk',
            badge: 'Na Palma da Mão',
            title: 'Aplicativo Android (APK)',
            fullDesc:
                'Um aplicativo sob medida instalado direto no celular Android da sua equipe ou dos seus clientes, facilitando rotinas na rua, pedidos rápidos e acompanhamento em tempo real.',
            idealFor: 'Vendas externas, entregas, controle de pedidos, catálogos interativos e fidelização.',
            highlights: [
                'Uso prático com um toque direto na tela do celular',
                'Dados sincronizados automaticamente com o painel na nuvem',
                'Ideal para operação em campo ou atendimento ágil',
            ],
            previewTitle: 'Exemplo: App Mobile Corporativo',
            previewMetrics: [
                { label: 'Plataforma', value: 'Android (APK)' },
                { label: 'Integração', value: 'Conectado ao sistema web' },
                { label: 'Praticidade', value: 'Uso rápido no dia a dia' },
            ],
        },
    ],
    features: [
        {
            id: 'payments',
            title: 'Pagamentos Online Integrados',
            description:
                'Receba via Pix com confirmação automática, Cartão de Crédito, Boleto ou assinaturas mensais direto no seu site ou aplicativo.',
            iconName: 'payment',
        },
        {
            id: 'messaging',
            title: 'WhatsApp, E-mail e SMS Automáticos',
            description:
                'O sistema envia sozinho confirmações de pedido, lembretes de agendamento, cobranças e avisos diretamente para o cliente.',
            iconName: 'message',
        },
        {
            id: 'permissions',
            title: 'Permissões por Tipo de Usuário',
            description:
                'Você define exatamente o que um Administrador, Gerente, Funcionário ou Cliente pode visualizar, criar ou editar dentro do sistema.',
            iconName: 'shield',
        },
        {
            id: 'files',
            title: 'Gestão de Arquivos na Nuvem',
            description:
                'Envio, organização e armazenamento seguro de fotos, contratos, comprovantes e PDFs na nuvem sem pesar no celular ou computador.',
            iconName: 'cloud',
        },
        {
            id: 'database',
            title: 'Banco de Dados e Análise em Nuvem',
            description:
                'Todas as informações da sua empresa ficam protegidas na nuvem, organizadas para gerar relatórios claros de desempenho.',
            iconName: 'database',
        },
        {
            id: 'branding',
            title: 'Identidade Visual e Telas Intuitivas',
            description:
                'Não tem logo ou paleta de cores? Defino o visual profissional da sua marca e desenho telas simples que qualquer pessoa sabe usar.',
            iconName: 'palette',
        },
    ],
    steps: [
        {
            number: '1',
            title: 'Conversa e Diagnóstico',
            desc: 'Você me explica como sua empresa funciona hoje e o que deseja melhorar ou automatizar.',
        },
        {
            number: '2',
            title: 'Proposta e Visual',
            desc: 'Defino as telas, funcionalidades, prazo e investimento exato antes de iniciar o desenvolvimento.',
        },
        {
            number: '3',
            title: 'Construção por Etapas',
            desc: 'Desenvolvo o projeto e vou te mostrando prévias reais para você testar e validar no caminho.',
        },
        {
            number: '4',
            title: 'Entrega no Ar',
            desc: 'Publico o site, sistema ou aplicativo pronto para uso e te oriento como gerenciar tudo no dia a dia.',
        },
    ],
    projects: [
        {
            title: 'Plataforma de Aulas e Agendamentos',
            problem:
                'Agendamentos e cobranças feitos manualmente por mensagens tomavam horas da equipe e geravam esquecimentos.',
            solution:
                'Sistema web com login exclusivo para alunos e professores, pagamento automático via Pix/Cartão e lembretes automáticos no WhatsApp.',
            tags: ['Sistema Web (SaaS)', 'Pagamentos Online', 'WhatsApp Automático'],
        },
        {
            title: 'Marketplace e Gestão para Lojas Pet',
            problem:
                'Lojistas precisavam divulgar produtos e gerenciar funcionários com diferentes níveis de acesso em um único ambiente.',
            solution:
                'Plataforma completa com vitrine online, painel administrativo para o dono, acesso restrito para funcionários e upload de fotos na nuvem.',
            tags: ['Painel de Controle', 'Níveis de Permissão', 'Arquivos na Nuvem'],
        },
        {
            title: 'Landing Page de Alta Conversão',
            problem:
                'Negócio dependia apenas de redes sociais e perdia clientes que pesquisavam no Google ou vinham de anúncios pagos.',
            solution:
                'Página rápida com identidade visual profissional, apresentação clara dos serviços e botão direto para orçamento no WhatsApp.',
            tags: ['Landing Page', 'Identidade Visual', 'Foco em Vendas'],
        },
    ],
    faqs: [
        {
            question: 'Não entendo nada de tecnologia. Vou conseguir usar o sistema depois de pronto?',
            answer:
                'Sim. Todo sistema e painel é desenhado para ser tão intuitivo quanto usar um aplicativo comum no celular. Além disso, entrego tudo funcionando e mostro como utilizar cada função.',
        },
        {
            question: 'Posso começar com algo simples e adicionar mais funções depois?',
            answer:
                'Com certeza. Você pode começar com uma Landing Page ou uma versão inicial do sistema e, conforme o negócio crescer, adicionar pagamentos online, novos painéis ou aplicativo Android.',
        },
        {
            question: 'Como funciona o valor e o prazo de um projeto?',
            answer:
                'O orçamento é fechado de acordo com o que você realmente precisa — sem cobrar por funções desnecessárias. Após uma conversa rápida, te envio uma proposta clara com valores e prazos definidos.',
        },
        {
            question: 'Você ajuda a colocar o site ou sistema no ar?',
            answer:
                'Sim. Cuido de toda a configuração técnica para deixar seu site ou sistema acessível na internet com segurança e estabilidade.',
        },
    ],
};

export class StaticPortfolioRepository implements IPortfolioRepository {
    getContent(): PortfolioContent {
        return PORTFOLIO_CONTENT;
    }
}