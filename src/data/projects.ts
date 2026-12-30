import type { Project } from '@/types/project'

export const projects: Project[] = [
{
  "slug": "mv-pisos",
  "name": "M&V Pisos",
  "status": "Em desenvolvimento",
  "eyebrow": "Projeto empresarial · E-commerce",
  "summary": "E-commerce para uma loja de pisos; assumi o desenvolvimento a partir de um protótipo existente. Em homologação.",
  "problem": "Transformar um protótipo inicial em uma loja digital que apoie a operação comercial.",
  "role": "Assumi a evolução do produto na empresa onde trabalho com compras e licitações.",
  "scope": [
    "Catálogo e regras comerciais",
    "Jornada de compra e gestão de pedidos",
    "Administração do catálogo e estoque"
  ],
  "constraints": [
    "Repositório privado",
    "Em homologação, sem lançamento público confirmado"
  ],
  "architecture": "Next.js, TypeScript, NestJS, Prisma, PostgreSQL e Docker.",
  "decisions": "Separar o protótipo da fundação operacional; evoluir por domínio e validar fluxos antes de lançar.",
  "validation": "Fundação e fluxos de desenvolvimento submetidos a verificações automatizadas; operação comercial ainda em validação.",
  "currentState": "Em desenvolvimento e homologação.",
  "limitations": [
    "Sem lançamento público confirmado.",
    "Integrações comerciais e aceite operacional ainda pendentes."
  ],
  "stack": [
    "Next.js",
    "TypeScript",
    "NestJS",
    "Prisma",
    "PostgreSQL",
    "Docker"
  ],
  "featured": true,
  "proof": [
    "Catálogo, regras comerciais e pedidos em um único fluxo",
    "Administração de catálogo e estoque",
    "Validação operacional em andamento, sem lançamento público confirmado"
  ]
},
{
  "slug": "na-rota",
  "name": "na-rota",
  "status": "Em desenvolvimento",
  "eyebrow": "Projeto empresarial · Logística",
  "summary": "Sistema de entregas de materiais de construção, da organização das entregas à comprovação. Em homologação.",
  "problem": "Organizar separação, distribuição, acompanhamento e comprovação de entregas entre os participantes da operação.",
  "role": "Concepção, modelagem, implementação e homologação com fluxos de operação real.",
  "scope": [
    "Gestão de entregas e perfis operacionais",
    "Fluxo de separação e distribuição",
    "Registro de evidências e histórico da entrega"
  ],
  "constraints": [
    "Repositório privado",
    "Em homologação, sem lançamento público confirmado"
  ],
  "architecture": "Next.js, NestJS, TypeScript, PostgreSQL, Prisma e Docker.",
  "decisions": "Modelar permissões e responsabilidades no servidor; validar o fluxo com dados fictícios antes de produção.",
  "validation": "Testes automatizados e homologação em andamento; feedback operacional orienta os ajustes.",
  "currentState": "Em homologação e desenvolvimento.",
  "limitations": [
    "Aceite operacional e uso em produção ainda não confirmados."
  ],
  "stack": [
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Docker"
  ],
  "featured": true,
  "proof": [
    "Separação, distribuição e comprovação no mesmo sistema",
    "Permissões e responsabilidades modeladas no servidor",
    "Testes automatizados e homologação com feedback operacional"
  ]
},
{
  "slug": "itera",
  "name": "Itera",
  "status": "MVP concluído",
  "eyebrow": "Engenharia experimental · MMORPG",
  "summary": "Companion web com recomendações explicáveis e regras determinísticas locais.",
  "problem": "Ajudar jogadores a escolher rotas com critérios verificáveis.",
  "role": "Modelagem e implementação da interface e do motor de elegibilidade e classificação.",
  "scope": [
    "Perfis de jogador",
    "Ranking determinístico",
    "Recomendações justificadas"
  ],
  "constraints": [
    "Catálogo pequeno",
    "Sem backend ou IA"
  ],
  "architecture": "React, TypeScript, Vite e Sass.",
  "decisions": "Manter regras determinísticas antes de adicionar infraestrutura.",
  "validation": "Escopo e critérios documentados no repositório.",
  "currentState": "MVP web local.",
  "limitations": [
    "Não executa ações no jogo.",
    "Não possui backend ou IA."
  ],
  "stack": [
    "React",
    "TypeScript",
    "Vite",
    "Sass"
  ],
  "repository": "https://github.com/luis-botelho/itera",
  "featured": false
},
{
  "slug": "ragnarock",
  "name": "Ragnarock",
  "status": "Laboratório",
  "eyebrow": "Engenharia experimental · Documentos",
  "summary": "Scanner Python para ingestão de documentos, primeira etapa de um futuro copiloto de licitações.",
  "problem": "Organizar documentos heterogêneos para futura recuperação de informações.",
  "role": "Implementação da descoberta, validação e classificação de arquivos.",
  "scope": [
    "Varredura recursiva",
    "Identificação de PDFs, planilhas e imagens"
  ],
  "constraints": [
    "Fase inicial"
  ],
  "architecture": "Python, configuração por ambiente e CLI.",
  "decisions": "Validar ingestão antes de extração, vetorização e RAG.",
  "validation": "Scanner documentado no repositório.",
  "currentState": "Fase inicial de ingestão.",
  "limitations": [
    "Extração, embeddings e RAG ainda não implementados."
  ],
  "stack": [
    "Python"
  ],
  "repository": "https://github.com/luis-botelho/ragnarock",
  "featured": false
},
{
  "slug": "web3-shield",
  "name": "Web3 Shield",
  "status": "Laboratório",
  "eyebrow": "Engenharia experimental · Segurança",
  "summary": "Experimento de ingestão e análise de risco para redes EVM.",
  "problem": "Explorar uma esteira desacoplada de análise de transações.",
  "role": "Implementação e documentação de arquitetura experimental.",
  "scope": [
    "Ingestão Go",
    "Análise Python",
    "API Node.js"
  ],
  "constraints": [
    "Experimento técnico"
  ],
  "architecture": "Go, Python, PostgreSQL e Node.js.",
  "decisions": "Separar ingestão, análise e consulta.",
  "validation": "Arquitetura, execução local e testes documentados; artigos descrevem o aprendizado.",
  "currentState": "Laboratório experimental, sem operação comercial verificada.",
  "limitations": [
    "Sem garantia de prevenção de fraude ou implantação comercial."
  ],
  "stack": [
    "Go",
    "Python",
    "PostgreSQL",
    "Node.js"
  ],
  "repository": "https://github.com/luis-botelho/web3-shield",
  "featured": false
},
  {
    slug: 'caminhos-de-mambucaba',
    name: 'Caminhos de Mambucaba',
    status: 'Em produção',
    featured: true,
    eyebrow: 'Plataforma territorial',
    summary:
      'Plataforma territorial em produção, com MVP publicado em caminhosdemambucaba.live.',
    problem:
      'Reunir em um único lugar experiências, mapa, iniciativas e demandas do território de Mambucaba.',
    role: 'Concepção, interface, modelagem de conteúdo e implementação full-stack.',
    scope: [
      'Experiências e mapa',
      'Cadastro de iniciativas e demandas com protocolo',
      'Exportação dos registros em texto, JSON e PDF',
      'Observatório e SEO técnico',
      'Redirecionamentos do WordPress antigo',
    ],
    constraints: ['MVP publicado', 'Sem métricas de acesso no case'],
    architecture:
      'Next.js 16, React 19, TypeScript, Tailwind, Leaflet e Supabase/PostgreSQL com RLS, publicados na Vercel.',
    decisions:
      'Manter experiências, mapa, cadastros e observatório em uma plataforma territorial com modelagem de conteúdo própria.',
    validation: 'MVP publicado em caminhosdemambucaba.live.',
    currentState: 'Plataforma em produção, com MVP publicado.',
    limitations: ['Não há métricas de acesso no case.'],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind',
      'Leaflet',
      'Supabase/PostgreSQL com RLS',
      'Vercel',
    ],
    cover: {
      src: '/images/projects/mambucaba-live.jpg',
      alt: 'Página inicial publicada do Caminhos de Mambucaba, plataforma territorial com mapa e experiências',
      caption: 'Interface do produto publicado em caminhosdemambucaba.live.',
    },
    proof: [
      'Publicado em caminhosdemambucaba.live',
      'Demandas com protocolo e exportação em texto, JSON e PDF',
      'Next.js 16, React 19 e Supabase/PostgreSQL com RLS',
    ],
    repository: 'https://github.com/luis-botelho/instituto-platform',
    demo: 'https://caminhosdemambucaba.live',
    readme: {
      repository: 'luis-botelho/instituto-platform',
      branch: 'main',
      path: 'README.md',
    },
    images: [
      '/images/hero-mambucaba.png',
      '/images/observatorio.png',
      '/images/exp-natureza.png',
    ],
  },
  {
    slug: 'goomer-menu-api',
    name: 'Goomer Menu API',
    status: 'MVP concluído',
    featured: true,
    eyebrow: 'API de cardápio',
    summary:
      'API REST de cardápio com produtos e promoções por horário. MVP concluído, com execução local e sem deploy.',
    problem: 'Representar produtos e promoções por horário em uma API de cardápio.',
    role: 'Implementação da API e dos testes unitários.',
    scope: [
      'Produtos e promoções por horário',
      'SQL puro, com Prisma apenas para migrations',
      'TypeBox e transações manuais',
      'Arquitetura em camadas',
      'Testes unitários com Vitest',
      'Docker Compose',
    ],
    constraints: [
      'Execução local, sem deploy',
      'Sem autenticação',
      'Sem paginação',
    ],
    architecture:
      'TypeScript, Fastify, Node.js e PostgreSQL 16, com SQL puro e Prisma apenas para migrations.',
    decisions:
      'Manter SQL puro nas operações, usar Prisma somente para migrations e organizar o código em camadas.',
    validation: 'Testes unitários com Vitest.',
    currentState: 'MVP concluído, com execução local e sem deploy.',
    limitations: [
      'Sem autenticação.',
      'Sem paginação.',
      'Sem deploy.',
    ],
    stack: [
      'TypeScript',
      'Fastify',
      'Node.js',
      'PostgreSQL 16',
      'SQL puro',
      'Prisma (migrations)',
      'TypeBox',
      'Vitest',
      'Docker Compose',
    ],
    proof: [
      'Produtos e promoções por horário em API REST',
      'SQL puro, transações manuais e arquitetura em camadas',
      'Testes unitários com Vitest e Docker Compose',
    ],
    repository: 'https://github.com/luis-botelho/goomer-backend',
    readme: {
      repository: 'luis-botelho/goomer-backend',
      branch: 'main',
      path: 'readme.md',
    },
  },
  {
    slug: 'mini-kanban-veritas',
    name: 'Mini Kanban Veritas',
    status: 'MVP concluído',
    featured: true,
    cover: {
      src: '/images/projects/veritas.png',
      alt: 'Interface do Mini Kanban com três colunas de tarefas',
      caption: 'Captura da interface do projeto.',
    },
    eyebrow: 'API e interface',
    summary:
      'API em Go com Chi, interface React/TypeScript, Docker, testes de backend e alternativa de teclado ao drag-and-drop. MVP concluído.',
    problem:
      'Disponibilizar um quadro de tarefas navegável com API, interface e testes de backend.',
    role: 'Implementação da API em Go e da interface em React/TypeScript.',
    scope: [
      'API em Go com Chi',
      'Interface React/TypeScript',
      'Testes de backend',
      'Docker',
      'Alternativa de teclado ao drag-and-drop',
    ],
    constraints: ['MVP concluído'],
    architecture: 'API em Go com Chi e interface React/TypeScript, executadas com Docker.',
    decisions:
      'Incluir uma alternativa de teclado ao drag-and-drop no quadro de tarefas.',
    validation: 'Testes de backend.',
    currentState: 'MVP concluído.',
    limitations: [],
    stack: ['Go', 'Chi', 'React', 'TypeScript', 'Docker'],
    proof: [
      'API em Go com Chi e interface React/TypeScript',
      'Testes de backend e execução com Docker',
      'Alternativa de teclado ao drag-and-drop',
    ],
    repository: 'https://github.com/luis-botelho/desafio-fullstack-veritas',
    readme: {
      repository: 'luis-botelho/desafio-fullstack-veritas',
      branch: 'main',
      path: 'README.md',
    },
  },
  {
    slug: 'safeanchor',
    name: 'SafeAnchor',
    status: 'MVP concluído',
    featured: true,
    eyebrow: 'Embarcações e inspeções',
    summary:
      'Sistema para embarcações, manutenções e inspeções. MVP concluído, com demo web publicada.',
    problem:
      'Organizar embarcações, manutenções e inspeções em um sistema web.',
    role: 'Implementação da interface e da API, além da modelagem de domínio documentada.',
    scope: [
      'Embarcações, manutenções e inspeções',
      'React 19 e Vite na interface',
      'Node.js e Express 5 na API',
      'Modelagem de domínio documentada',
      'Agente de intake experimental com LangGraph, Ollama e Supabase',
    ],
    constraints: ['MVP concluído', 'Demo web publicada'],
    architecture:
      'Interface em React 19 e Vite e API em Node.js e Express 5, com modelagem de domínio documentada.',
    decisions:
      'Documentar o domínio de embarcações, manutenções e inspeções e manter o agente de intake como experimental.',
    validation: 'MVP concluído, com demo web publicada.',
    currentState: 'MVP concluído, com demo web publicada.',
    limitations: [],
    stack: ['React 19', 'Vite', 'Node.js', 'Express 5', 'LangGraph', 'Ollama', 'Supabase'],
    proof: [
      'Demo web publicada',
      'Embarcações, manutenções e inspeções modeladas no domínio',
      'React 19/Vite na interface e Node.js/Express 5 na API',
    ],
    repository: 'https://github.com/luis-botelho/safeanchor-monorepo',
    readme: {
      repository: 'luis-botelho/safeanchor-monorepo',
      branch: 'main',
      path: 'README.md',
    },
    cover: {
      src: '/images/projects/safeanchor-cover.svg',
      alt: 'Ilustração editorial de uma carta náutica com âncora, embarcação, rota e marcações de checklist.',
      caption:
        'Carta editorial do SafeAnchor: manutenção, inspeções e rotas organizadas em torno da embarcação.',
    },
  },
  {
    slug: 'open-megazord',
    name: 'Open Megazord',
    status: 'Em desenvolvimento',
    featured: true,
    eyebrow: 'Developer tooling · open source',
    summary:
      'Setup modular para OpenCode que organiza plugins, MCPs, skills e agentes em perfis compatíveis, com conflitos documentados.',
    problem:
      'Combinar extensões de um ecossistema crescente sem instalar ferramentas redundantes ou incompatíveis.',
    role:
      'Curadoria do ecossistema, modelagem dos manifests e implementação dos perfis e do instalador.',
    scope: [
      'Catálogo de plugins, MCPs, skills e agentes',
      'Perfis core, vibe, builder e mega',
      'Regras explícitas de compatibilidade',
      'Instalador com dry-run e modo seguro',
      'Validação automatizada dos manifests',
    ],
    constraints: [
      'Projeto open source em desenvolvimento',
      'Merge automático completo ainda está no roadmap',
    ],
    architecture:
      'Manifests JSON como fonte de verdade, perfis configuráveis, scripts Shell e validação contínua no GitHub.',
    decisions:
      'Separar o catálogo completo dos perfis de instalação e preservar a configuração opencode.json existente no modo seguro.',
    validation:
      'O repositório documenta dry-run, validação de manifests e regras de compatibilidade.',
    currentState:
      'Projeto ativo, com perfis e instalador seguro disponíveis. A evolução para uma central multiagente está em desenvolvimento, sem orquestração completa validada.',
    limitations: ['O merge automático completo está planejado, não implementado.'],
    stack: ['Shell', 'JSON', 'GitHub Actions', 'OpenCode'],
    proof: [
      'Manifests JSON como fonte de verdade',
      'Instalador com dry-run e modo seguro',
      'Regras explícitas de compatibilidade entre perfis',
    ],
    repository: 'https://github.com/luis-botelho/open-megazord',
    readme: {
      repository: 'luis-botelho/open-megazord',
      branch: 'main',
      path: 'README.md',
    },
    cover: {
      src: '/images/projects/open-megazord-cover.png',
      alt: 'Ilustração de módulos de ferramentas de desenvolvimento organizados em perfis compatíveis.',
      caption: 'Perfis modulares e compatibilidade explícita para o OpenCode.',
    },
  },
  {
    slug: 'guaiamu-travel-platform',
    name: 'Guaiamu',
    status: 'MVP demonstrável',
    featured: true,
    eyebrow: 'Produto digital · turismo náutico',
    summary:
      'Guia mobile-first para descobrir praias, passeios, guias locais e travessias em Angra dos Reis e Ilha Grande.',
    problem:
      'Ajudar visitantes a descobrir experiências náuticas e transformar referências locais em roteiros exploráveis.',
    role:
      'Concepção e implementação do MVP frontend-first, da navegação à experiência de descoberta e mapa.',
    scope: [
      'Busca e filtros para experiências náuticas',
      'Mapa ilustrado interativo e roteiro editável',
      'Conteúdo editorial, perfis de guias e negócios',
      'Feed comunitário, travessias e pacotes demonstrativos',
    ],
    constraints: [
      'MVP demonstrável com dados curados e interações no navegador',
      'Sem autenticação, pagamentos ou envio real de mensagens',
      'Supabase e serviços de mapa são integrações opcionais',
    ],
    architecture:
      'Next.js 14, React 18, TypeScript e Tailwind, com dados curados e integrações opcionais com Supabase/PostGIS e provedores de mapas.',
    decisions:
      'Manter a demonstração navegável sem credenciais externas e deixar claros os limites entre fluxos locais e integrações reais.',
    validation:
      'O repositório documenta rotas, escopo do MVP e inclui um smoke test para páginas públicas.',
    currentState:
      'MVP demonstrável; persistência e ações de usuário são locais, sem backend obrigatório.',
    limitations: [
      'Interações de usuário persistem apenas no navegador.',
      'Não há pagamento, autenticação ou envio real de mensagens.',
    ],
    stack: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Supabase/PostGIS'],
    repository: 'https://github.com/luis-botelho/guaiamu-travel-platform',
    readme: {
      repository: 'luis-botelho/guaiamu-travel-platform',
      branch: 'main',
      path: 'README.md',
    },
    cover: {
      src: '/images/projects/guaiamu-cover.png',
      alt: 'Ilustração de rota náutica entre ilhas em um mapa estilizado da costa de Angra dos Reis.',
      caption: 'Descoberta náutica e experiências locais em Angra dos Reis e Ilha Grande.',
    },
  },
  {
    slug: 'new-horizon',
    name: 'New Horizon',
    status: 'MVP demonstrável',
    featured: true,
    eyebrow: 'Produto digital · licitações',
    summary:
      'Experiência digital para tornar editais públicos mais compreensíveis e organizar o trabalho de quem participa de licitações.',
    problem:
      'Reduzir a barreira de entrada criada por editais extensos e processos de licitação difíceis de acompanhar.',
    role:
      'Concepção do produto e implementação de um MVP com fluxo de trabalho e ferramentas locais para análise de editais.',
    scope: [
      'Fluxo de acompanhamento de oportunidades',
      'Leitura e revisão de dados extraídos de PDFs',
      'Geração local de checklist, estrutura de pastas e planilha',
      'Exportação de arquivos no navegador',
    ],
    constraints: [
      'Aplicação em fase MVP, com dados simulados nas rotas de API',
      'Sem integração ativa com PNCP ou persistência em banco nesta fase',
      'Exportação local; o PDF selecionado não é enviado ao servidor',
    ],
    architecture:
      'Next.js 15, React 19, TypeScript, SCSS Modules e Zod; parsing e exportação executados no navegador.',
    decisions:
      'Separar recursos já demonstráveis do roadmap e processar documentos localmente, sem transferir o edital para um servidor.',
    validation:
      'Cerca de 6.500 linhas de TS/TSX e 17 arquivos de teste Vitest, além da checagem de tipos.',
    currentState:
      'MVP em fase demonstrável; integração com fontes públicas e backend real permanecem como próximos passos.',
    limitations: [
      'O produto não substitui assessoria jurídica ou financeira.',
      'As oportunidades não são consultadas em uma fonte de dados ativa nesta versão.',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Zod', 'Vitest', 'PDF.js', 'ExcelJS'],
    proof: [
      'Cerca de 6.500 linhas de TS/TSX',
      '17 arquivos de teste Vitest',
      'Next.js 15 e React 19, com processamento local de PDFs',
    ],
    repository: 'https://github.com/luis-botelho/new-horizon',
    readme: {
      repository: 'luis-botelho/new-horizon',
      branch: 'main',
      path: 'README.md',
    },
    cover: {
      src: '/images/projects/new-horizon-cover.png',
      alt: 'Ilustração de documentos de licitação organizados em um fluxo digital de trabalho.',
      caption: 'Do edital à organização do processo de participação.',
    },
  },
  {
    slug: 'vending-machine',
    name: 'Vending Machine',
    status: 'Laboratório',
    featured: true,
    eyebrow: 'Produto SaaS · operações comerciais',
    summary:
      'Cockpit multi-tenant de vendas para configurar o contexto de uma empresa e acompanhar leads, conversas e reuniões.',
    problem:
      'Reunir configuração comercial, acompanhamento de oportunidades e operações do agente em uma experiência de produto.',
    role:
      'Concepção do produto e desenvolvimento das áreas do cockpit, com arquitetura preparada para isolamento por tenant.',
    scope: [
      'Área de apresentação e autenticação por e-mail',
      'Cockpit do cliente e painel administrativo',
      'Banco Supabase com políticas RLS por tenant',
      'Organização de leads, conversas e reuniões',
    ],
    constraints: [
      'Projeto em laboratório; agente e integrações outbound ainda não têm contrato fechado',
      'Painel administrativo global por desenho e restrito a usuários autorizados',
    ],
    architecture:
      'Next.js 14, TypeScript e Supabase para autenticação e PostgreSQL, com RLS para isolamento de dados por tenant.',
    decisions:
      'Manter a chave de serviço exclusivamente no servidor e separar o acesso do cliente do painel administrativo.',
    validation:
      'O repositório registra o estado real, as decisões abertas e os passos necessários para preparar o banco.',
    currentState:
      'MVP em laboratório; autenticação, consentimento outbound e motor do agente ainda precisam de contratos definidos.',
    limitations: [
      'Agente autônomo não está ativo.',
      'Requer configuração do projeto Supabase para habilitar as áreas autenticadas.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Supabase Auth', 'PostgreSQL', 'RLS'],
    repository: 'https://github.com/luis-botelho/vending-machine',
    readme: {
      repository: 'luis-botelho/vending-machine',
      branch: 'main',
      path: 'README.md',
    },
    cover: {
      src: '/images/projects/vending-machine-cover.png',
      alt: 'Ilustração de um cockpit de vendas com cartões de leads, conversas e reuniões.',
      caption: 'Uma experiência centralizada para acompanhar operações comerciais.',
    },
  },
  {
    slug: 'lia',
    name: 'Liahona (LIA)',
    status: 'Fundação',
    eyebrow: 'Serviços locais',
    summary:
      'Plataforma de serviços locais em fundação: documentação, modelagem de domínio e partes de código.',
    problem: 'Estruturar uma plataforma de serviços locais a partir da documentação e da modelagem de domínio.',
    role: 'Documentação, modelagem de domínio e partes de código.',
    scope: [
      'Documentação',
      'Modelagem de domínio',
      'Partes de código com Fastify, Prisma, PostgreSQL, React e TanStack Query',
    ],
    constraints: ['Em fundação'],
    architecture:
      'Fastify, Prisma, PostgreSQL, React e TanStack Query aparecem nas partes de código já produzidas.',
    decisions: 'Começar pela documentação e pela modelagem de domínio da plataforma.',
    validation: 'Documentação, modelagem de domínio e partes de código.',
    currentState: 'Em fundação.',
    limitations: [],
    stack: ['Fastify', 'Prisma', 'PostgreSQL', 'React', 'TanStack Query'],
    repository: 'https://github.com/luis-botelho/liahona',
    readme: {
      repository: 'luis-botelho/liahona',
      branch: 'main',
      path: 'README.md',
    },
  },
  {
    slug: 'lia-operating-system',
    name: 'LIA Operating System (LOS)',
    status: 'Laboratório',
    eyebrow: 'Arquitetura de agentes',
    summary:
      'Estudo de arquitetura, documentado e pausado, de orquestração de agentes de IA com n8n, Docker e PostgreSQL.',
    problem: 'Documentar a orquestração de agentes de IA com GitHub Issues como fonte da verdade.',
    role: 'Estudo de arquitetura.',
    scope: [
      'Orquestração com n8n, Docker e PostgreSQL',
      'Workers de análise, geração de código e GitOps',
      'GitHub Issues como fonte da verdade',
    ],
    constraints: ['Estudo documentado e pausado'],
    architecture: 'n8n, Docker e PostgreSQL, com GitHub Issues como fonte da verdade.',
    decisions: 'Registrar a arquitetura como estudo, sem apresentá-la como produto.',
    validation: 'Arquitetura documentada.',
    currentState: 'Estudo de arquitetura pausado.',
    limitations: [],
    stack: ['n8n', 'Docker', 'PostgreSQL', 'GitHub Issues'],
  },
  {
    slug: 'formulario-dinamico',
    name: 'Formulário Dinâmico',
    status: 'Laboratório',
    cover: {
      src: '/images/projects/formulario-cover.svg',
      alt: 'Ilustração editorial de campos modulares e navegação por etapas do Formulário Dinâmico',
      caption: 'Capa editorial do laboratório Formulário Dinâmico.',
    },
    eyebrow: 'Laboratório',
    summary:
      'HTML, CSS e JavaScript aplicados à construção de campos e à navegação por etapas.',
    problem: '',
    role: '',
    scope: ['Construção de campos', 'Navegação por etapas'],
    constraints: [],
    architecture: '',
    decisions: '',
    validation: '',
    currentState: 'Projeto de laboratório.',
    limitations: [],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    slug: 'secureauth-web3',
    name: 'SecureAuth Web3',
    status: 'Laboratório',
    eyebrow: 'Laboratório',
    summary: 'Estudo antigo de autenticação Web3, sem escopo de produto documentado.',
    problem: '',
    role: '',
    scope: [],
    constraints: [],
    architecture: '',
    decisions: '',
    validation: '',
    currentState: 'Projeto de laboratório.',
    limitations: [],
    stack: [],
  },
  {
    slug: 'frostycamp-home',
    name: 'FrostyCamp Home',
    status: 'Legado',
    eyebrow: 'Arquivo · landing page',
    summary: 'Landing page antiga em React, mantida como registro da formação inicial.',
    problem: '',
    role: '',
    scope: [],
    constraints: [],
    architecture: '',
    decisions: '',
    validation: '',
    currentState: 'Mantido apenas no arquivo de projetos.',
    limitations: [],
    stack: [],
  },
  {
    slug: 'bluesoul',
    name: 'BlueSoul',
    status: 'Legado',
    eyebrow: 'Arquivo · estudo narrativo',
    summary: 'Estudo narrativo antigo, mantido no arquivo sem escopo de produto atual.',
    problem: '',
    role: '',
    scope: [],
    constraints: [],
    architecture: '',
    decisions: '',
    validation: '',
    currentState: 'Mantido apenas no arquivo de projetos.',
    limitations: [],
    stack: [],
  },
  {
    slug: 'jogo-do-humor',
    name: 'Jogo do Humor',
    status: 'Legado',
    eyebrow: 'Arquivo · HTML, CSS e JavaScript',
    summary: 'Exercício antigo de troca de humor com HTML, CSS e JavaScript.',
    problem: '',
    role: '',
    scope: [],
    constraints: [],
    architecture: '',
    decisions: '',
    validation: '',
    currentState: 'Mantido apenas no arquivo de projetos.',
    limitations: [],
    stack: [],
  },
]

const solidSlugs = [
  'caminhos-de-mambucaba', 'mv-pisos', 'na-rota', 'new-horizon',
  'open-megazord', 'mini-kanban-veritas', 'goomer-menu-api', 'safeanchor',
]
const studySlugs = [
  'itera', 'ragnarock', 'web3-shield', 'guaiamu-travel-platform', 'vending-machine',
  'formulario-dinamico', 'lia', 'lia-operating-system', 'secureauth-web3',
  'frostycamp-home', 'bluesoul', 'jogo-do-humor',
]
export const featuredProjects = solidSlugs.map(
  (slug) => projects.find((project) => project.slug === slug)!,
)
export const studyProjects = studySlugs.map(
  (slug) => projects.find((project) => project.slug === slug)!,
)
export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug)
export const filterProjects = (status?: Project['status']) =>
  status ? projects.filter((project) => project.status === status) : projects
