# Portfólio Profissional — Marcos Conrado

🌐 **Acesse o projeto online:** [marcos-conrado-desenvolvedor.vercel.app](https://marcos-conrado-desenvolvedor.vercel.app)

## 🎯 Objetivo do Projeto

Este portfólio foi desenvolvido com o objetivo de ser uma **vitrine comercial e canal de captação de clientes** para serviços de desenvolvimento de software.

Diferente de portfólios focados apenas em jargões técnicos ou recrutadores, o propósito principal aqui é **traduzir soluções de engenharia de software para uma linguagem simples e orientada a negócios**, permitindo que clientes não técnicos entendam rapidamente como a tecnologia pode resolver problemas reais da sua operação.

### Pilares da proposta

* **Clareza para o cliente:** explicar o que é entregue (sites, sistemas, painéis e aplicativos) focando no resultado prático, sem barreiras técnicas.
* **Autoridade e transparência:** apresentar o processo de trabalho passo a passo, estudos de caso reais e respostas diretas às dúvidas mais comuns.
* **Conversão e qualificação de leads:** facilitar o primeiro contato com um formulário estruturado onde o cliente já seleciona o formato e os recursos de interesse, gerando o resumo pronto para o WhatsApp.

---

## 🧩 Estrutura, Seções e Funcionalidades

A página principal (`HomePage`) é composta pelas seguintes seções:

* **Hero (`HeroSection`):** proposta de valor direta, chamadas para ação para simulação de projeto (`#orcamento`) e catálogo de soluções (`#solucoes`), além de lista rápida de benefícios.
* **Catálogo Interativo de Soluções (`SolutionsExplorer` — `#solucoes`):** seletor interativo entre **Landing Page**, **Dashboard (Painel de Controle)**, **SaaS (Sistema Web Completo)** e **Aplicativo Android (APK)**, exibindo descrição, público ideal, destaques e um card de prévia com métricas ilustrativas.
* **Recursos e Diferenciais (`FeaturesGrid` — `#recursos`):** explicação acessível de 6 funcionalidades:
  * Pagamentos Online Integrados (Pix, Cartão de Crédito, Boleto e assinaturas mensais);
  * WhatsApp, E-mail e SMS Automáticos;
  * Permissões por Tipo de Usuário (Administrador, Gerente, Funcionário e Cliente);
  * Gestão de Arquivos na Nuvem;
  * Banco de Dados e Análise em Nuvem;
  * Identidade Visual e Telas Intuitivas.
* **Fluxo de Trabalho (`ProcessSteps` — `#processo`):** visão clara das 4 etapas do desenvolvimento — *Conversa e Diagnóstico*, *Proposta e Visual*, *Construção por Etapas* e *Entrega no Ar*.
* **Projetos — Problema → Solução (`ProjectsShowcase` — `#projetos`):** exibição de 3 estudos de caso (*Plataforma de Aulas e Agendamentos*, *Marketplace e Gestão para Lojas Pet* e *Landing Page de Alta Conversão*), destacando o desafio inicial, a solução entregue e as tags relacionadas.
* **Sobre Mim (`AboutSection` — `#sobre`):** apresentação profissional, foco de atuação (*Sistemas Web, Internos e Automações*), diferencial em *Arquitetura Limpa*, lista de especialidades técnicas, links para LinkedIn e GitHub e linha do tempo de formação e trajetória.
* **Prévia de Projeto e Captação de Leads (`BriefingForm` — `#orcamento`):** formulário validado com **Zod** que coleta nome, contato, formato desejado, recursos opcionais e detalhes da ideia. Através do `BriefingService`, gera uma mensagem estruturada e abre a conversa no **WhatsApp**, com suporte opcional ao envio dos dados para um endpoint externo (`VITE_FORM_ENDPOINT`).
* **Dúvidas Frequentes / FAQ (`FaqSection` — `#duvidas`):** acordeão interativo com respostas diretas às principais objeções antes do orçamento.

### Recursos transversais

* **Layout global (`PublicLayout`):** barra de navegação fixa (`Navbar`) com links por âncora para cada seção e rodapé (`Footer`) com links para GitHub e LinkedIn.
* **Botão flutuante do WhatsApp (`WhatsAppFloatButton`):** atalho persistente para contato rápido com mensagem padrão configurável.
* **SEO e metadados dinâmicos:** gerenciamento de `title` e `meta description` via hook `useDocumentTitle`.
* **Validação de ambiente no boot:** checagem das variáveis obrigatórias e opcionais com Zod em `src/core/config/env.ts`.
* **Tratamento de rotas inexistentes:** página dedicada para **Erro 404** (`NotFoundPage`).

---

## 🛠️ Tecnologias Utilizadas

### Frontend
* **React 19** (`^19.3.1`)
* **TypeScript 6** (`~6.0.3`)
* **Vite 8** (`^8.4.0`) com `@vitejs/plugin-react` e alias de importação `@/*`
* **React Router DOM 7** (`^7.18.7`)

### Estilização e UI
* **Tailwind CSS v4** (`^4.3.5`) via `@tailwindcss/vite`, com design tokens customizados em `src/styles/globals.css` e suporte a dark mode
* **Lucide React** (`^1.87.0`) para iconografia
* **clsx** (`^2.1.1`) e **tailwind-merge** (`^3.7.3`) para composição de classes utilitárias

### Validação e HTTP
* **Zod 4** (`^4.6.7`) para validação de variáveis de ambiente, formulário de briefing e schema de leads (incluindo campo *honeypot* anti-bot)
* **Axios** (`^1.22.0`) encapsulado em cliente HTTP tipado (`AxiosHttpClient`) com interceptors e mapeamento de erros

### Qualidade e Infraestrutura / Deploy
* **ESLint 10** (`^10.15.0`) + **typescript-eslint** (`^8.73.0`)
* **Docker** com build *multi-stage* (`node:22-alpine` → `nginx:1.27-alpine`)
* **Docker Compose** com *healthcheck*, política de restart, rotação de logs e injeção de variáveis no build
* **Nginx** configurado para roteamento SPA (`try_files`), compressão Gzip, cabeçalhos básicos de segurança, cache imutável de 1 ano para `/assets/` e `no-cache` para `index.html`

---

## 📂 Arquitetura do Projeto

O código segue uma organização que combina separação por camadas (**Clean Architecture**) e divisão por domínio (*feature-based*), além de componentes de interface estruturados em **Atomic Design**:

```text
src/
├── app/                  # Composição da aplicação
│   ├── di/               # Container de injeção de dependências (container.ts)
│   ├── providers/        # Pasta reservada para providers globais
│   └── router/           # Roteamento SPA com React Router (AppRouter.tsx)
├── core/                 # Núcleo agnóstico de framework
│   ├── config/           # Validação de env com Zod (env.ts) e config do site (site.config.ts)
│   ├── domain/           # Abstrações de domínio (result.ts)
│   ├── errors/           # Erros tipados da aplicação e HTTP (AppError, HttpError)
│   └── ports/            # Contratos/interfaces (IHttpClient)
├── features/             # Domínios funcionais (Clean Architecture / Feature-based)
│   ├── Portfolio/        # Domínio ativo: BriefingService, repositório estático e seções da UI
│   ├── Leads/            # Schema Zod com honeypot anti-bot e repositório HTTP de leads
│   └── Catalog/          # Estrutura em camadas preparada para catálogo dinâmico via API
├── infra/                # Implementações externas (AxiosHttpClient)
├── pages/                # Páginas da aplicação (HomePage, NotFoundPage)
├── shared/               # Recursos reutilizáveis
│   ├── hooks/            # Hooks compartilhados (useDocumentTitle, useUrlFilters)
│   ├── ui/               # Componentes em Atomic Design (atoms, molecules, organisms, templates)
│   └── utils/            # Utilitários (cn.ts)
├── styles/               # Estilos globais, tokens de tema e dark mode (globals.css)
└── main.tsx              # Ponto de entrada da aplicação React
```

> **Nota sobre evolução:** o domínio `Portfolio` concentra todo o conteúdo e fluxo ativos da aplicação atual (incluindo o `BriefingService`). As pastas `features/Catalog/`, `app/providers/` e parte de `features/Leads/` já estão estruturadas em camadas como base preparada para integrações futuras com backend/API.

### Arquivos de infraestrutura na raiz

* `Dockerfile`: build de produção *multi-stage* com Node 22 e entrega estática via Nginx 1.27.
* `docker-compose.yml`: orquestração do container `portfolio-marcos`, validação das variáveis obrigatórias e *healthcheck*.
* `nginx.conf`: fallback de SPA, compressão Gzip, cabeçalhos de segurança e regras de cache.
* `.env.example`: modelo das variáveis de ambiente necessárias para build e execução.

---

## ⚙️ Configuração e Execução Local

### 1. Variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e preencha os valores:

```bash
cp .env.example .env
```

| Variável | Obrigatória | Descrição |
| :--- | :---: | :--- |
| `VITE_APP_NAME` | Sim | Nome exibido na aplicação (injetado no build do Vite) |
| `VITE_WHATSAPP_NUMBER` | Sim | Número do WhatsApp com DDI e DDD, apenas dígitos (ex.: `5500999999999`) |
| `VITE_GITHUB_URL` | Sim | URL válida do perfil no GitHub |
| `VITE_LINKEDIN_URL` | Sim | URL válida do perfil no LinkedIn |
| `VITE_API_URL` | Não | URL base da API externa (caso utilizada) |
| `VITE_FORM_ENDPOINT` | Não | Endpoint opcional para receber o payload do formulário de briefing via `POST` |
| `APP_PORT` | Não | Porta local exposta pelo Docker Compose (padrão: `3000`) |

### 2. Executando com Node.js

```bash
npm install
npm run dev
```

#### Scripts disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite |
| `npm run build` | Executa a checagem de tipos (`tsc -b`) e gera o build de produção (`vite build`) |
| `npm run preview` | Serve localmente o build de produção gerado em `dist/` |
| `npm run lint` | Executa a análise estática com ESLint em todo o projeto |
| `npm run clear` | Remove `node_modules`, `dist`, `package-lock.json`, caches e arquivos de log/`tsbuildinfo` |

### 3. Executando com Docker Compose

Com o arquivo `.env` configurado:

```bash
docker compose up --build -d
```

Por padrão, a aplicação ficará disponível em `http://127.0.0.1:3000`.
