import type { IPortfolioRepository } from '../domain/IPortfolioRepository';
import type { PortfolioContent } from '../domain/portfolio.types';

const PORTFOLIO_CONTENT: PortfolioContent = {
    hero: {
        badge: 'Agenda aberta para novos projetos',
        headline:
            'Transformo o seu negócio em uma operação organizada que vende e atende 24 horas por dia.',
        subheadline:
            'Crio sites, lojas virtuais, sistemas sob medida e automações de WhatsApp para tirar você do trabalho manual, aposentar planilhas confusas e fazer sua empresa crescer com previsibilidade.',
        primaryCta: 'Quero automatizar meu negócio',
        secondaryCta: 'Ver projetos prontos',
        pillars: [
            {
                title: 'Foco no Lucro',
                description:
                    'Ferramentas desenhadas para atrair clientes e economizar seu tempo.',
                iconName: 'profit',
            },
            {
                title: 'Sem Complicação',
                description:
                    'Você não precisa entender de tecnologia — eu cuido de tudo, do visual até colocar no ar.',
                iconName: 'simple',
            },
            {
                title: 'Feito sob Medida',
                description:
                    'Nada de sistemas engessados; a tecnologia se adapta ao jeito que você trabalha.',
                iconName: 'custom',
            },
        ],
    },
    argument: {
        badge: 'A realidade do mercado',
        title:
            'Você não está economizando ao adiar a tecnologia — está deixando dinheiro na mesa.',
        paragraphs: [
            'Enquanto o seu negócio depende apenas de indicação ou de atendimento manual, clientes prontos para comprar estão escolhendo concorrentes que vendem, agendam e recebem pedidos no automático 24 horas por dia através de sites, lojas, cardápios e sistemas digitais.',
            'Tentar crescer no improviso — preso a planilhas confusas, estoque descontrolado e um WhatsApp lotado de mensagens repetitivas — não só rouba o seu tempo, mas drena o seu lucro com erros invisíveis e clientes que desistem pela demora.',
            'A tecnologia deixou de ser um luxo de grandes empresas para ser o motor que tira o dono do operacional e transforma o negócio em uma máquina organizada e lucrativa: sem ela, você não está economizando, está colocando um teto no próprio crescimento.',
        ],
        ctaHighlight: 'Chegou a hora de tirar o operacional das suas costas.',
        ctaLabel: 'Quero destravar o crescimento do meu negócio',
    },
    process: {
        badge: 'Processo simples e transparente',
        title: 'Do diagnóstico à entrega no ar, sem dor de cabeça e sem termos complicados',
        steps: [
            {
                number: '1',
                title: 'Conversa e Diagnóstico',
                desc: 'Você me explica como o seu negócio funciona hoje, onde está perdendo tempo ou vendas e o que deseja resolver. Sem compromisso e sem "tecniquês".',
            },
            {
                number: '2',
                title: 'Proposta Clara e Visual',
                desc: 'Antes de qualquer código, eu te mostro exatamente como o site ou sistema vai funcionar, qual será o visual, o prazo de entrega e o investimento fechado.',
            },
            {
                number: '3',
                title: 'Construção Acompanhada',
                desc: 'Você não fica no escuro esperando o resultado final. Durante o desenvolvimento, eu te envio prévias reais para você testar no celular ou computador e aprovar cada etapa.',
            },
            {
                number: '4',
                title: 'Entrega no Ar e Orientação',
                desc: 'Deixo tudo configurado, seguro e rodando na internet. Além disso, te ensino de forma simples como usar e gerenciar tudo no dia a dia.',
            },
        ],
        guarantees: [
            {
                title: 'Não entendo nada de tecnologia',
                description:
                    'Tudo é feito para ser tão fácil de usar quanto um aplicativo comum de celular.',
            },
            {
                title: 'Posso começar pequeno?',
                description:
                    'Sim. Podemos começar com o essencial (como uma página de vendas ou agendamento) e adicionar novas funções conforme o seu negócio cresce.',
            },
        ],
    },
    experience: {
        badge: 'Histórico e Credibilidade',
        title: 'Experiência prática construindo sistemas reais que funcionam no dia a dia',
        practiceTitle: 'Atuação Prática',
        practice: [
            {
                period: 'Atualmente',
                title: 'Soluções Digitais sob Medida para Negócios',
                description:
                    'Desenvolvimento de sites de alta conversão, painéis de controle, sistemas de caixa/pagamentos e automações de WhatsApp focadas em eliminar trabalho manual e aumentar vendas.',
                iconName: 'rocket',
            },
            {
                period: '2025 – 2026',
                title: 'Desenvolvimento de Plataformas em Produção',
                description:
                    'Construção de sistemas completos utilizados por clientes reais, envolvendo recebimento de pagamentos online, gestão de dados seguros, integrações automáticas e Inteligência Artificial aplicada a negócios.',
                iconName: 'code',
            },
        ],
        educationTitle: 'Base e Formação',
        education: [
            {
                period: '2025 – Presente',
                title: 'Graduação em Engenharia de Software',
                description:
                    'Formação focada em planejar e construir sistemas seguros, rápidos e preparados para crescer sem travar.',
                iconName: 'graduation',
            },
            {
                period: '2022 – 2024',
                title: 'Técnico em Análise e Desenvolvimento de Sistemas',
                description:
                    'Base prática sólida em criação de sistemas web, organização de bancos de dados e uso estratégico de Inteligência Artificial.',
                iconName: 'layers',
            },
        ],
    },
    projects: {
        badge: 'Na prática',
        title: 'Soluções reais que já resolvem problemas de negócios',
        cases: [
            {
                title: 'Plataforma de Aulas e Agendamentos Automáticos',
                problem:
                    'Agendamentos e cobranças feitos manualmente por mensagens tomavam horas da equipe e geravam esquecimentos e faltas.',
                solution:
                    'Sistema web com acesso exclusivo para alunos e professores, pagamento automático via Pix/Cartão e lembretes enviados sozinhos no WhatsApp.',
                tags: ['Agendamento Online', 'Pix e Cartão Automático', 'WhatsApp Automático'],
            },
            {
                title: 'Vitrine e Gestão para Lojas Pet',
                problem:
                    'Lojistas precisavam divulgar produtos na internet e controlar o que cada funcionário podia acessar, tudo em um só lugar.',
                solution:
                    'Plataforma completa com catálogo online para clientes, painel de controle para o dono, acessos separados para a equipe e fotos salvas na nuvem.',
                tags: ['Catálogo Online', 'Painel do Dono', 'Controle de Equipe'],
            },
            {
                title: 'Página de Captação de Alta Conversão',
                problem:
                    'O negócio dependia apenas do Instagram e perdia clientes prontos para comprar que pesquisavam no Google ou clicavam em anúncios.',
                solution:
                    'Página rápida, com visual profissional, apresentação clara dos serviços e botão direto para fechar orçamento no WhatsApp.',
                tags: ['Página de Vendas', 'Visual Profissional', 'Foco em Orçamentos'],
            },
        ],
        catalogTitle: 'O que eu posso construir para o seu negócio',
        catalogSubtitle:
            'Escolha a solução que melhor resolve o gargalo atual da sua operação:',
        catalog: [
            {
                id: 'landing-page',
                title: 'Página de Vendas e Captação',
                idealFor: 'Clínicas, prestadores de serviço e quem faz anúncios.',
                solves: 'Passa autoridade imediata e leva o cliente direto para o seu WhatsApp pronto para comprar.',
                iconName: 'landing',
            },
            {
                id: 'institutional-site',
                title: 'Site Institucional',
                idealFor: 'Empresas e escritórios que querem ser encontrados no Google.',
                solves: 'Apresenta seus serviços, localização e contatos com profissionalismo 24h por dia.',
                iconName: 'globe',
            },
            {
                id: 'catalog',
                title: 'Vitrine / Catálogo Digital',
                idealFor: 'Lojas de roupas, móveis, atacadistas e representantes.',
                solves: 'O cliente escolhe fotos, tamanhos e modelos pelo celular e já manda o pedido pronto no WhatsApp.',
                iconName: 'store',
            },
            {
                id: 'menu',
                title: 'Cardápio Online (Sem Taxas)',
                idealFor: 'Restaurantes, lanchonetes, pizzarias e docerias.',
                solves: 'Pedidos com adicionais e taxa de entrega direto para a cozinha/WhatsApp, sem pagar comissão por pedido.',
                iconName: 'menu',
            },
            {
                id: 'ecommerce',
                title: 'Loja Virtual Completa',
                idealFor: 'Comércios e marcas que querem vender no automático.',
                solves: 'Carrinho de compras, cálculo de frete, pagamento via Pix/Cartão e controle fácil de entregas.',
                iconName: 'cart',
            },
            {
                id: 'scheduling',
                title: 'Sistema de Agendamentos',
                idealFor: 'Barbearias, salões, clínicas e professores.',
                solves: 'O cliente agenda sozinho nos horários livres e recebe lembrete automático no WhatsApp para não faltar.',
                iconName: 'calendar',
            },
            {
                id: 'dashboard',
                title: 'Painel de Controle (Fim das Planilhas)',
                idealFor: 'Donos de negócio que querem enxergar os números reais.',
                solves: 'Gráficos claros de faturamento, metas e vendas em tempo real na tela do celular ou computador.',
                iconName: 'chart',
            },
            {
                id: 'pos-finance',
                title: 'Caixa, Estoque e Financeiro',
                idealFor: 'Lojas físicas, mercados, oficinas e distribuidoras.',
                solves: 'Controle exato do dinheiro que entra e sai, alertas de produto acabando e fechamento de caixa rápido.',
                iconName: 'wallet',
            },
            {
                id: 'whatsapp-ai',
                title: 'Automação de WhatsApp e IA',
                idealFor: 'Negócios com muitas mensagens repetitivas ou cobranças.',
                solves: 'Respostas rápidas, envio de cobranças e confirmações no automático sem perder o toque humano.',
                iconName: 'bot',
            },
            {
                id: 'custom-apps',
                title: 'Sistemas Sob Medida e Apps',
                idealFor: 'Empresas com rotinas únicas que sistemas prontos não atendem.',
                solves: 'Ferramenta feita sob medida para sua equipe, com acesso separado para dono, gerente e funcionários.',
                iconName: 'app',
            },
        ],
    },
    about: {
        badge: 'Quem vai cuidar do seu projeto',
        title: 'Muito prazer, eu sou o Marcos',
        role: 'Soluções Digitais para Negócios',
        bio: [
            'Sou desenvolvedor especializado em criar soluções digitais práticas para donos de negócios. Meu trabalho não é apenas "escrever código", mas entender a rotina da sua empresa e construir a ferramenta certa para fazer você vender mais, atender melhor e ter mais tempo livre.',
            'Combino base sólida em Engenharia de Software com foco total em resultado comercial: entrego sites rápidos, sistemas fáceis de usar e automações confiáveis que funcionam de verdade no dia a dia.',
        ],
        featuresTitle: 'O que a minha tecnologia entrega para você',
        features: [
            {
                id: 'payments',
                title: 'Pagamentos Online',
                description:
                    'Receba via Pix com baixa automática, Cartão de Crédito, Boleto ou assinaturas mensais.',
                iconName: 'payment',
            },
            {
                id: 'messaging',
                title: 'Comunicação Automática',
                description:
                    'Avisos, lembretes e cobranças disparados automaticamente via WhatsApp, E-mail ou SMS.',
                iconName: 'message',
            },
            {
                id: 'team',
                title: 'Controle de Equipe',
                description:
                    'Defina exatamente o que o dono, gerente ou funcionário pode ver ou alterar no sistema.',
                iconName: 'users',
            },
            {
                id: 'cloud',
                title: 'Tudo na Nuvem e Seguro',
                description:
                    'Fotos, contratos e dados protegidos com criptografia e adequados à LGPD, acessíveis de qualquer lugar.',
                iconName: 'cloud',
            },
            {
                id: 'ai',
                title: 'Inteligência Artificial',
                description:
                    'Assistentes treinados com as regras do seu negócio para agilizar o atendimento.',
                iconName: 'ai',
            },
            {
                id: 'stability',
                title: 'Velocidade e Estabilidade',
                description:
                    'Sistemas preparados para aguentar picos de acesso e vendas sem travar.',
                iconName: 'activity',
            },
        ],
        techTitle: 'Ferramentas e Tecnologias (Bastidores)',
        techSubtitle:
            'Para quem gosta de saber o que garante a qualidade e segurança por trás das telas:',
        techGroups: [
            {
                category: 'Criação de Telas e Sistemas',
                items: ['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS'],
            },
            {
                category: 'Bancos de Dados e Nuvem',
                items: ['PostgreSQL', 'MongoDB', 'Docker', 'Cloud & Automação de Entregas'],
            },
            {
                category: 'Integrações e IA',
                items: [
                    'Gateways de Pagamento',
                    'APIs do WhatsApp',
                    'Automações (n8n)',
                    'Agentes de IA',
                ],
            },
        ],
    },
    contact: {
        badge: 'Contato e Orçamento',
        title: 'Pronto para tirar o seu negócio do improviso?',
        description:
            'Me mande uma mensagem contando rapidamente o que você precisa. Vamos conversar sem compromisso e desenhar a melhor solução para o seu momento.',
        projectTypes: [
            'Página de Vendas / Site Institucional',
            'Vitrine / Catálogo Digital',
            'Cardápio Online (Sem Taxas)',
            'Loja Virtual Completa',
            'Sistema de Agendamentos',
            'Painel de Controle / Caixa e Estoque',
            'Automação de WhatsApp e IA',
            'Sistema Sob Medida / App',
            'Ainda não sei, preciso de orientação',
        ],
        extraFeatures: [
            'Pagamentos Online (Pix, Cartão, Boleto)',
            'Comunicação Automática (WhatsApp, E-mail, SMS)',
            'Controle de Equipe e Permissões',
            'Armazenamento na Nuvem e LGPD',
            'Assistente com Inteligência Artificial',
            'Identidade visual / logo / cores',
        ],
    },
    faqs: [
        {
            question:
                'Não entendo nada de tecnologia. Vou conseguir usar o sistema depois de pronto?',
            answer: 'Sim. Todo sistema e painel é desenhado para ser tão intuitivo quanto usar um aplicativo comum no celular. Além disso, entrego tudo funcionando e mostro como utilizar cada função.',
        },
        {
            question: 'Posso começar com algo simples e adicionar mais funções depois?',
            answer: 'Com certeza. Você pode começar com uma página de vendas ou uma versão inicial do sistema e, conforme o negócio crescer, adicionar pagamentos online, novos painéis ou aplicativo.',
        },
        {
            question: 'Como funciona o valor e o prazo de um projeto?',
            answer: 'O orçamento é fechado de acordo com o que você realmente precisa — sem cobrar por funções desnecessárias. Após uma conversa rápida, te envio uma proposta clara com valores e prazos definidos.',
        },
        {
            question: 'Você ajuda a colocar o site ou sistema no ar?',
            answer: 'Sim. Cuido de toda a configuração técnica para deixar seu site ou sistema acessível na internet com segurança e estabilidade.',
        },
    ],
};

export class StaticPortfolioRepository implements IPortfolioRepository {
    getContent(): PortfolioContent {
        return PORTFOLIO_CONTENT;
    }
}
