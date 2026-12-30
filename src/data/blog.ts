import { knowledgeArticles } from './knowledge'
import type { ArticleOrigin, ArticleSource, KnowledgeArticle } from './knowledge'

export type { ArticleOrigin, ArticleSource }
export type BlogArticle = KnowledgeArticle

type LocaleInput = {
  title: string
  description: string
  intro: string
  sections: [string, string][]
  authorNote?: string
}

type ArticleInput = {
  slug: string
  publishedAt: string
  tags: string[]
  origin: ArticleOrigin
  sources?: ArticleSource[]
  pt: LocaleInput
  en: LocaleInput
}

const article = (input: ArticleInput): BlogArticle => ({
  slug: input.slug,
  publishedAt: input.publishedAt,
  tags: input.tags,
  origin: input.origin,
  sources: input.sources,
  pt: {
    ...input.pt,
    sections: input.pt.sections.map(([heading, paragraph]) => ({
      heading,
      paragraphs: [paragraph],
    })),
    related: [],
  },
  en: {
    ...input.en,
    sections: input.en.sections.map(([heading, paragraph]) => ({
      heading,
      paragraphs: [paragraph],
    })),
    related: [],
  },
})

// Síntese editorial das publicações externas: resumo e comentário próprios,
// com link para o texto integral na plataforma de origem. Duplicatas entre
// Dev.to e Medium (mesmo tema ou versão PT/EN) foram mescladas em um artigo.
const externalArticles: BlogArticle[] = [
  article({
    slug: 'tdd-banco-que-ainda-nao-existia',
    publishedAt: '2026-09-20',
    tags: ['python', 'typescript', 'tdd', 'postgres'],
    origin: 'Dev.to',
    sources: [
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/tdd-saved-me-from-a-database-i-didnt-have-yet-59ld',
      },
    ],
    pt: {
      title: 'TDD me salvou de um banco de dados que ainda não existia',
      description:
        'Escrever o teste antes fez a regra de risco virar função pura, testável sem banco, sem Docker e sem blockchain por perto.',
      intro:
        'Eu achava TDD cerimônia para código que obviamente ia funcionar. Esse texto, publicado originalmente no Dev.to, conta como testar primeiro mudou o desenho da regra de negócio do Web3 Shield.',
      sections: [
        [
          'A regra antes da infraestrutura',
          'Ao escrever o teste da função de score de risco antes da implementação, a regra nasceu isolada: recebe uma assinatura de função, devolve um número. Nenhuma dependência de banco, rede ou framework entrou no caminho, porque o teste não tinha como montar nada disso.',
        ],
        [
          'Por que isso importa',
          'Quando a infraestrutura chegou depois, ela só precisou chamar uma função já provada. O ganho do TDD aqui não foi cobertura: foi forçar a fronteira certa entre regra de negócio e encanamento logo no primeiro desenho.',
        ],
        [
          'O que eu levo daqui',
          'Teste primeiro funciona melhor como ferramenta de desenho do que como obrigação de processo. Se a regra não cabe num teste simples, provavelmente ela está misturada com coisa demais.',
        ],
      ],
    },
    en: {
      title: "TDD Saved Me From a Database I Didn't Have Yet",
      description:
        'Writing the test first turned the risk rule into a pure function, testable with no database, Docker or blockchain nearby.',
      intro:
        'Originally published on Dev.to, this post is about how test-first development changed the shape of a business rule in Web3 Shield.',
      sections: [
        [
          'The rule before the infrastructure',
          'Writing the risk-score test before the implementation kept the rule isolated: a function signature in, a number out. No database, network or framework crept in, because the test had no way to set any of that up.',
        ],
        [
          'What I take from it',
          'The win was not coverage, it was the boundary. When infrastructure arrived later, it only had to call a rule that was already proven.',
        ],
      ],
    },
  }),
  article({
    slug: 'web3-shield-pipeline-testado-ponta-a-ponta',
    publishedAt: '2026-09-20',
    tags: ['web3', 'go', 'python', 'node', 'postgres'],
    origin: 'Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/the-theory-got-tested-web3-shields-pipeline-end-to-end-374d661826d0',
      },
    ],
    pt: {
      title: 'A teoria foi testada: o pipeline do Web3 Shield, ponta a ponta',
      description:
        'Parte 2 da série: Go ingere, Python pontua risco, Node expõe — e um payload de ataque real atravessou o sistema inteiro.',
      intro:
        'Publicado originalmente no Medium, este é o capítulo em que a arquitetura desenhada na Parte 1 encontrou código de verdade: três linguagens, um Postgres no meio e um teste com payload malicioso simulado.',
      sections: [
        [
          'O que passou a existir',
          'O ingestor em Go ganhou pacotes de domínio e repositório com injeção de dependência e reconexão automática. O serviço Python passou a consultar o Postgres a cada poucos segundos, pontuar transações novas com uma heurística e gravar o score. A API Node, com Fastify e Prisma, expõe os dois lados, incluindo auditoria por carteira.',
        ],
        [
          'O teste que convenceu',
          'Com o Foundry, simulei uma chamada approve infinita — padrão clássico de drenagem de carteira. O Go capturou, o Python marcou risco crítico no ciclo seguinte e a API já mostrava o resultado. Depois derrubei o processo Python no meio: o Go continuou escrevendo sem erro e, ao religar, o Python processou o backlog. Desacoplamento deixou de ser diagrama.',
        ],
        [
          'A lacuna honesta',
          'O sistema avalia risco pela perspectiva do contrato chamado, não da carteira que chama, porque só o endereço de destino é gravado. Nomear essa limitação em público, antes de empilhar features, é parte do método da série.',
        ],
      ],
    },
    en: {
      title: "The Theory Got Tested: Web3 Shield's Pipeline, End to End",
      description:
        'Part 2: Go ingests, Python scores risk, Node serves — and a real attack payload crossed the whole system.',
      intro:
        'Originally published on Medium, this is where the Part 1 architecture met real code and a simulated malicious payload.',
      sections: [
        [
          'What exists now',
          'Go ingestion with domain/repository packages and auto-reconnect, a Python service polling Postgres to score new transactions, and a Fastify + Prisma API exposing raw activity joined with computed risk.',
        ],
        [
          'The convincing test',
          'A simulated infinite-approve call was captured, scored critical and exposed through the API. Killing Python mid-test changed nothing for Go, and the backlog was processed on restart — decoupling stopped being a diagram.',
        ],
      ],
    },
  }),
  article({
    slug: 'go-select-finalmente-fez-sentido',
    publishedAt: '2026-09-15',
    tags: ['go', 'concorrência', 'aprendizado'],
    origin: 'Dev.to',
    sources: [
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/the-moment-gos-select-statement-finally-made-sense-to-me-2471',
      },
    ],
    pt: {
      title: 'O momento em que o select do Go finalmente fez sentido',
      description:
        '"Go é bom em concorrência" era uma frase decorada — até um listener de blockchain precisar esperar várias coisas ao mesmo tempo.',
      intro:
        'Texto originalmente publicado no Dev.to sobre o clique mental do select: esperar em múltiplos canais, reagir ao primeiro evento e não travar o programa inteiro numa espera só.',
      sections: [
        [
          'Da frase decorada ao problema real',
          'Ler que goroutines e canais são bons para concorrência não ensina quando usar cada peça. O entendimento veio de um programa que passa quase todo o tempo esperando a rede: novos blocos, sinais de encerramento, erros de conexão. O select é a forma de esperar tudo isso sem escolher um vencedor antes da hora.',
        ],
        [
          'O que ficou',
          'Concorrência em Go não é sobre velocidade bruta, é sobre modelar espera. Quando o problema é "ficar escutando", a linguagem encaixa no formato do problema — e isso se sente no código, não no slide.',
        ],
      ],
    },
    en: {
      title: "The Moment Go's select Statement Finally Made Sense to Me",
      description:
        '"Go is good at concurrency" was a memorized sentence — until a blockchain listener had to wait on several things at once.',
      intro:
        'Originally published on Dev.to: the mental click of select, waiting on multiple channels and reacting to whichever fires first.',
      sections: [
        [
          'From slogan to real problem',
          'A program that mostly waits on the network — new blocks, shutdown signals, connection errors — is exactly the shape select was made for. You wait on everything without picking a winner in advance.',
        ],
        [
          'What stuck',
          'Go concurrency is less about raw speed and more about modeling waiting. When the problem is listening, the language fits the shape of the problem.',
        ],
      ],
    },
  }),
  article({
    slug: 'ouvindo-blockchain-em-tempo-real',
    publishedAt: '2026-09-15',
    tags: ['go', 'blockchain', 'aprendizado'],
    origin: 'Dev.to',
    sources: [
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/i-listened-to-a-blockchain-in-real-time-for-the-first-time-heres-what-i-learned-38co',
      },
    ],
    pt: {
      title: 'Ouvi uma blockchain em tempo real pela primeira vez',
      description:
        'Sair do explorer e assinar o fluxo de blocos via WebSocket muda a relação com o dado: ele chega, não espera ser consultado.',
      intro:
        'Publicado originalmente no Dev.to, este texto registra o primeiro listener em Go conectado a um nó via WebSocket, gravando transações brutas no Postgres.',
      sections: [
        [
          'Consultar é diferente de escutar',
          'Explorer e query mostram o passado. Assinar blocos novos expõe o ritmo real da rede: rajadas, silêncios e a necessidade de reconectar quando a conexão cai. Foi esse atrito que transformou "estudar blockchain" em engenharia de verdade.',
        ],
        [
          'A primeira peça do Web3 Shield',
          'Esse listener virou a camada de ingestão do Web3 Shield. Começar pela parte que escuta — e só grava dado bruto — manteve o escopo pequeno o bastante para terminar e aprender com ele.',
        ],
      ],
    },
    en: {
      title: "I Listened to a Blockchain in Real Time for the First Time. Here's What I Learned.",
      description:
        'Moving from explorers to a WebSocket block stream changes the relationship with data: it arrives, it does not wait to be queried.',
      intro:
        'Originally published on Dev.to, this post covers the first Go listener writing raw transactions to Postgres.',
      sections: [
        [
          'Querying is not listening',
          'Explorers show the past. Subscribing to new blocks exposes the network rhythm — bursts, silences, dropped connections — and that friction is where the engineering starts.',
        ],
        [
          'The first Web3 Shield piece',
          'That listener became the ingestion layer. Starting with the part that only listens and stores raw data kept the scope small enough to finish.',
        ],
      ],
    },
  }),
  article({
    slug: 'tres-linguagens-um-banco-web3-shield',
    publishedAt: '2026-09-15',
    tags: ['arquitetura', 'go', 'python', 'node', 'postgres'],
    origin: 'Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/three-languages-one-database-my-current-thinking-on-web3-shields-architecture-123f405cdcf6',
      },
    ],
    pt: {
      title: 'Três linguagens, um banco: a arquitetura do Web3 Shield',
      description:
        'Parte 1 da série: Go escuta, Python analisa, Node serve — e o Postgres é o único ponto onde os três concordam.',
      intro:
        'Publicado originalmente no Medium antes de duas das três camadas existirem. A ideia era registrar o raciocínio para depois conferir se ele sobrevivia ao contato com o código.',
      sections: [
        [
          'O problema que separou as camadas',
          'Uma blockchain produz fluxo constante e imprevisível. Misturar escuta de rede, análise de segurança e atendimento a requisições num programa só criaria contenção: a análise faminta de CPU atrasaria a escuta, e vice-versa. Separar por responsabilidade — e pela força de cada linguagem — foi a aposta.',
        ],
        [
          'Postgres como único ponto de encontro',
          'Nenhum serviço chama o outro diretamente. Go escreve dado bruto, Python lê e grava score, Node lê e serve. Se um cai, os outros seguem. Na época era teoria; a Parte 2 testou exatamente esse desacoplamento derrubando processo no meio do caminho.',
        ],
        [
          'Honestidade de estágio',
          'Na publicação, só o worker em Go existia. Python e Node eram raciocínio no papel, e o texto diz isso plainamente — documentar a decisão antes de construir é o que permite revisar depois sem reescrever a história.',
        ],
      ],
    },
    en: {
      title: "Three Languages, One Database: My Current Thinking on Web3 Shield's Architecture",
      description:
        'Part 1: Go listens, Python analyzes, Node serves — and Postgres is the only thing they all agree on.',
      intro:
        'Originally published on Medium before two of the three layers existed, to record the reasoning and later check whether it survived contact with code.',
      sections: [
        [
          'Why split the layers',
          'A chain produces a constant, unpredictable stream. Mixing network listening, security analysis and request serving in one program invites contention, so each responsibility went to the language shaped for it.',
        ],
        [
          'Postgres as the only meeting point',
          'No service calls another directly; they all talk to Postgres. At publication time that was theory — Part 2 tested it by killing a process mid-flight.',
        ],
      ],
    },
  }),
  article({
    slug: 'pausei-dois-produtos-em-que-acredito',
    publishedAt: '2026-09-15',
    tags: ['produto', 'carreira', 'aprendizado'],
    origin: 'Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/i-paused-two-products-i-believe-in-heres-what-i-m-learning-instead-f997cc13f564',
      },
    ],
    pt: {
      title: 'Pausei dois produtos em que acredito. É isso que estou aprendendo no lugar.',
      description:
        'SafeAnchor e Liahona não pararam por ideia ruim: minha visão de produto passou do que eu conseguia construir e testar sozinho.',
      intro:
        'Publicado originalmente no Medium, este texto explica por que congelei dois produtos — sem cancelar nenhum — e comecei o Web3 Shield como laboratório de backend.',
      sections: [
        [
          'Visão maior que as mãos',
          'O padrão era desenhar sistemas complexos demais para uma pessoa construir e testar direito, e travar não por falta de ideia, mas por excesso dela. Congelar foi uma decisão de escopo: esperar maturidade técnica e, talvez, mais gente.',
        ],
        [
          'O que não se perdeu',
          'Modelar domínio, decidir arquitetura e escolher o que não construir são habilidades que ficaram. O Web3 Shield nasceu como exercício real de backend — Python, Node e Go — com a honestidade de quem está aprendendo em público, não de especialista.',
        ],
      ],
    },
    en: {
      title: "I Paused Two Products I Believe In. Here's What I'm Learning Instead.",
      description:
        'SafeAnchor and Liahona did not stop because the ideas were bad: my product vision outgrew what I could build and test alone.',
      intro:
        'Originally published on Medium: why I froze two products without canceling them, and started Web3 Shield as a backend lab.',
      sections: [
        [
          'Vision bigger than my hands',
          'I kept designing systems too complex for one person to build and test properly. Freezing them was a scope decision, waiting for more technical maturity and possibly more people.',
        ],
        [
          'What was not lost',
          'Domain modeling, architecture calls and deciding what not to build all stuck. Web3 Shield became the real backend exercise, learned in public.',
        ],
      ],
    },
  }),
  article({
    slug: 'sistema-de-estudos-ia-nao-aprende-por-mim',
    publishedAt: '2026-09-08',
    tags: ['aprendizado', 'ia', 'produtividade', 'faculdade'],
    origin: 'Dev.to + Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/eu-parei-de-pedir-para-a-ia-estudar-por-mim-e-constru%C3%AD-um-sistema-para-aprender-de-verdade-2d25fbc0d32d',
      },
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/i-built-a-study-operating-system-so-ai-would-stop-doing-my-learning-for-me-mf5',
      },
    ],
    pt: {
      title: 'Parei de pedir para a IA estudar por mim — e construí um sistema para aprender de verdade',
      description:
        'Faculdade, certificações e desafios técnicos conectados num método que cabe na vida real, sem terceirizar o raciocínio.',
      intro:
        'Publicado em português no Medium e em inglês no Dev.to, este é o texto do meu sistema de estudos: quatro camadas conectadas, três modos de execução e um registro auditável de como uso IA.',
      sections: [
        [
          'Movimento não é progresso',
          'Abrir curso novo, criar repositório e pedir uma aplicação inteira à IA parecia avanço, mas o código existia sem o conhecimento ser meu. A virada foi aceitar que aplicação funcionando não prova aprendizado: se não consigo explicar a decisão e testar o comportamento, ainda não virou competência.',
        ],
        [
          'Quatro camadas, três modos',
          'Matemática de base, faculdade, certificação e desafio técnico real enxergam o mesmo conceito em níveis diferentes de zoom. E a rotina tem modo mínimo de 10 a 15 minutos para dias ruins, sessão padrão de recuperação ativa e bloco profundo para construir evidência — sistema que só funciona inspirado é evento, não sistema.',
        ],
        [
          'IA amplia, não substitui',
          'NotebookLM como memória documental, ChatGPT como tutor e revisor, e um ai-log.md em cada desafio registrando o que pensei antes, o que a IA sugeriu, o que estava errado e como verifiquei. O objetivo não é provar que fiz sozinho: é provar que eu estava no comando.',
        ],
      ],
    },
    en: {
      title: 'I built a study operating system so AI would stop doing my learning for me',
      description:
        'Fundamentals, college, certifications and real hiring challenges connected in one workflow, with an auditable AI learning log.',
      intro:
        'Published in English on Dev.to and Portuguese on Medium, this post describes the study system behind my return to tech.',
      sections: [
        [
          'Movement is not progress',
          'New courses, new repositories and AI-built apps felt like progress while the knowledge was not mine. A working application does not prove I learned to build it.',
        ],
        [
          'AI amplifies, never replaces',
          'Four connected layers, three execution modes for good and bad days, and an ai-log.md per challenge recording what I thought first, what AI suggested, what was wrong and how I verified it.',
        ],
      ],
    },
  }),
  article({
    slug: 'arquitetura-nao-e-identidade-pessoal',
    publishedAt: '2026-08-08',
    tags: ['arquitetura', 'processo', 'agile', 'ia'],
    origin: 'Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/a-arquitetura-n%C3%A3o-%C3%A9-identidade-pessoal-de116c075714',
      },
    ],
    pt: {
      title: 'A arquitetura não é identidade pessoal',
      description:
        'Um colaborador rejeitou Agile e IA — e, removendo a emoção da crítica, encontrei um problema real no nosso processo.',
      intro:
        'Publicado originalmente no Medium. Nosso backlog estava detalhado demais: tarefas já determinavam linguagem, framework e persistência antes de respondermos o que precisava ser construído e por quê.',
      sections: [
        [
          'A solução aparecendo antes do problema',
          'Responder "como vamos construir" antes de "o que e por quê" transforma decisão arquitetural em preferência. Nem "a IA sugeriu" nem "eu prefiro essa tecnologia" são argumentos. Daí nasceu a regra: IA propõe, evidências sustentam, a equipe decide.',
        ],
        [
          'Agile sem cerimônia vazia',
          'Não abandonamos Agile; separamos o método das cerimônias. Ciclos de uma semana, objetivo claro, poucas tarefas em andamento, critérios verificáveis e retrospectiva curta. Atualização assíncrona em três perguntas: feito, próximo, bloqueio.',
        ],
        [
          'Uma sprint sem desenvolvimento',
          'A maior mudança foi uma iteração inteira de descoberta: estado atual do sistema, stakeholders, requisitos separados de implementação, dados, custos e só então alternativas arquiteturais — incluindo a resposta válida "ainda não temos informação suficiente para decidir". ADRs registram contexto, alternativas e consequências, para a decisão poder mudar sem fingir que o passado não existiu.',
        ],
      ],
    },
    en: {
      title: 'Architecture is not personal identity',
      description:
        'A collaborator rejected Agile and AI — and underneath the emotion, the criticism exposed a real process problem.',
      intro:
        'Originally published in Portuguese on Medium: our backlog was deciding language, framework and persistence before we had answered what to build and why.',
      sections: [
        [
          'Solution before problem',
          'Neither "AI suggested it" nor "I prefer this stack" is an argument. The rule that came out of it: AI proposes, evidence supports, the team decides.',
        ],
        [
          'A sprint with no development',
          'One full iteration of discovery — current state, stakeholders, requirements, data, costs — before comparing architectures, with ADRs recording context, alternatives and consequences.',
        ],
      ],
    },
  }),
  article({
    slug: 'falha-de-comunicacao-que-eu-reproduzia',
    publishedAt: '2026-08-08',
    tags: ['comunicação', 'gestão', 'icpt', 'aprendizado'],
    origin: 'Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/the-communication-failure-i-didnt-notice-i-was-reproducing-f410fc7ffda4',
      },
    ],
    pt: {
      title: 'A falha de comunicação que eu não percebia estar reproduzindo',
      description:
        'Os 5 Cs da comunicação me mostraram um espelho: eu pedia confiança para cima e segurava controle para baixo.',
      intro:
        'Publicado originalmente em inglês no Medium, a partir de uma disciplina de Gestão de Projetos da faculdade e de uma reunião do ICPT que me deixou incomodado por dias.',
      sections: [
        [
          'O espelho',
          'Numa reunião do instituto, senti que nenhuma decisão podia andar sem passar por um diretor — como se eu não fosse confiável para agir. Dias depois percebi que fazia o mesmo, em miniatura, com quem me ajuda a construir a plataforma do Caminhos de Mambucaba: não dava espaço para errar e descobrir, segurava cada discussão técnica até o fim.',
        ],
        [
          'Controle é espaço para o outro agir',
          'O "controlado" dos 5 Cs fala de uma mensagem, mas vale para liderança: controlar é decidir quanto espaço sobra para a pessoa ao lado agir. O caminho para receber mais confiança é estender para baixo a mesma confiança que peço para cima.',
        ],
      ],
    },
    en: {
      title: "The Communication Failure I Didn't Notice I Was Reproducing",
      description:
        'The 5 Cs of communication held up a mirror: I was asking for trust upward while holding control downward.',
      intro:
        'Originally published on Medium, from a Project Management course and an ICPT meeting that stung for days.',
      sections: [
        [
          'The mirror',
          'Feeling that no decision could move without a director hurt — until I noticed I was doing the same, in miniature, to the friend helping me build the Caminhos de Mambucaba platform, not leaving room to be wrong and figure it out.',
        ],
        [
          'Control is room to act',
          'The fastest way to earn more trust is to extend downward the same trust I ask for from above.',
        ],
      ],
    },
  }),
  article({
    slug: 'mini-kanban-react-go-nao-e-crud',
    publishedAt: '2026-08-06',
    tags: ['react', 'go', 'acessibilidade', 'desafio técnico'],
    origin: 'Dev.to + Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/a-mini-kanban-isnt-just-a-crud-demo-436d55656f0e',
      },
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/react-go-what-i-practiced-building-a-simple-mini-kanban-57kd',
      },
    ],
    pt: {
      title: 'Um mini Kanban não é só uma demo de CRUD',
      description:
        'Desafio fullstack com React e Go: repository isolado, validação no domínio e alternativa acessível ao arrastar e soltar.',
      intro:
        'Publicado no Medium e no Dev.to, este texto conta o desafio técnico da Veritas: construir um mini Kanban tratando a entrega como produto que alguém vai manter, não como demo descartável.',
      sections: [
        [
          'Storage isolado antes de precisar',
          'O enunciado permitia memória, sem banco. Em vez de um mapa global, o armazenamento ficou atrás de uma interface de repositório com RWMutex para acesso concorrente seguro. Trocar o mapa por Postgres depois toca um arquivo, não todos os handlers — escopo documentado como trade-off, não descuido.',
        ],
        [
          'Validação mora com o dado',
          'Criação e atualização passam pela mesma validação no domínio, então normalização e regras valem igual por qualquer entrada. Validação não é enfeite da camada HTTP.',
        ],
        [
          'Acessibilidade como caminho principal',
          'Arrastar e soltar exclui quem usa teclado, toque ou leitor de tela. A troca de status por formulário nasceu como alternativa de primeira classe, com o mesmo resultado — não como remendo. Entrega boa é pensar em quem usa, testa, roda e mantém depois que você sai.',
        ],
      ],
    },
    en: {
      title: "A Mini Kanban Isn't Just a CRUD Demo",
      description:
        'A React + Go full-stack challenge: isolated storage, domain validation and an accessible alternative to drag-and-drop.',
      intro:
        'Published on Medium and Dev.to, this post covers the Veritas technical challenge treated as a maintainable delivery, not a throwaway demo.',
      sections: [
        [
          'Isolating storage before you need to',
          'In-memory storage sat behind a repository interface with an RWMutex for concurrent access, so swapping in Postgres later touches one file instead of every handler.',
        ],
        [
          'Accessibility as a first-class path',
          'Drag-and-drop excludes keyboard, touch and screen-reader users, so form-based status change shipped as an equal alternative with the same result.',
        ],
      ],
    },
  }),
  article({
    slug: 'lia-parte-2-login-sessao-adr-vs-codigo',
    publishedAt: '2026-07-24',
    tags: ['react', 'typescript', 'jwt', 'adr', 'lia'],
    origin: 'Dev.to + Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/building-lia-part-2-shipping-login-and-session-management-and-where-the-plan-and-the-code-e640171f3aeb',
      },
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/building-lia-part-2-implementation-login-session-storage-and-a-real-adr-vs-code-mismatch-1mep',
      },
    ],
    pt: {
      title: 'Construindo a LIA, Parte 2: login, sessão e o desencontro entre ADR e código',
      description:
        'O ADR escolheu cookie httpOnly; o código entregue guardou JWT no localStorage. Ninguém revogou a decisão — ela só não foi relida.',
      intro:
        'Publicado no Medium e no Dev.to. A feature era autenticação da LIA, plataforma hiperlocal de empregabilidade; o aprendizado maior foi pegar a distância entre o plano documentado e o que realmente subiu.',
      sections: [
        [
          'A decisão no papel',
          'O ADR comparou local storage, session storage e cookies httpOnly, e escolheu cookies: backend define a sessão, frontend nunca toca o token, proteção melhor contra XSS e logout mais simples. A especificação desenhava até o endpoint de "estou logado?".',
        ],
        [
          'A decisão no código',
          'O login entregue devolve o JWT no corpo da resposta, o frontend guarda no localStorage e anexa o token manualmente — exatamente a alternativa que o ADR tinha pesado e descartado. Trabalhando prompt a prompt com um assistente sem memória do documento, ninguém conferiu o trabalho novo contra a decisão antiga.',
        ],
        [
          'Para que serve documentar o porquê',
          'Documentação não existe para fazer a IA se comportar; existe para um humano — mesmo ainda aprendendo a linguagem — ter algo firme contra o qual perceber desvio. Só notei o desencontro escrevendo o próprio post, e foi o ADR que tornou isso possível.',
        ],
      ],
    },
    en: {
      title: 'Building LIA (Part 2): Login, Session Storage, and a Real ADR-vs-Code Mismatch',
      description:
        'The ADR chose httpOnly cookies; the shipped code stored the JWT in localStorage. Nobody overruled the decision — it just was not re-read.',
      intro:
        'Published on Medium and Dev.to: the feature was authentication, the lesson was catching drift between documented plan and shipped code.',
      sections: [
        [
          'Paper vs code',
          'The ADR weighed local storage, session storage and httpOnly cookies and chose cookies. The implementation returned the JWT in the response body and persisted it in localStorage — the exact alternative the ADR had set aside.',
        ],
        [
          'Why write the why down',
          'Documentation is not there to make an AI behave; it gives a human something firm to catch drift against. I only noticed the mismatch while writing the post.',
        ],
      ],
    },
  }),
  article({
    slug: 'safeanchor-entidade-que-nao-criei',
    publishedAt: '2026-07-24',
    tags: ['react', 'arquitetura', 'mvvm', 'safeanchor'],
    origin: 'Dev.to + Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/scaling-a-vertical-saas-when-not-to-add-a-new-entity-7d4e7588381b',
      },
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/react-mvvm-the-entity-i-didnt-create-and-the-state-i-didnt-store-2omp',
      },
    ],
    pt: {
      title: 'React + MVVM: a entidade que eu não criei (e o estado que eu não guardei)',
      description:
        'No SafeAnchor, "inspeção" era uma execução de checklist com outro nome — e lista ordenada é cálculo, não estado.',
      intro:
        'Publicado no Medium e no Dev.to, sobre a v0.3.0 do SafeAnchor, SaaS vertical de gestão de frotas marítimas: o módulo de checklists de segurança e a disciplina de reusar em vez de crescer o domínio.',
      sections: [
        [
          'Reusar o domínio em vez de inflar',
          'O histórico de inspeções pedia, no caminho óbvio, uma entidade Inspection nova. Não criamos: a rota de inspeções da embarcação aponta para o mesmo controller do histórico, sobre os mesmos registros de execução de checklist. Inspeção é o nome que o produto usa; por baixo, é o mesmo dado visto por outra lente — uma entidade a menos para manter em sincronia.',
        ],
        [
          'Estado derivado não se guarda',
          'A tela precisava ordenar inspeções por data sem buscar de novo. Em vez de guardar a lista ordenada num useState sincronizado por efeito, ela é calculada a cada render a partir do estado que já existe. Regra prática: se o valor pode ser computado do estado atual, ele não é estado.',
        ],
        [
          'Dívida nomeada de propósito',
          'Nem tudo foi reuso elegante: a camada de dados ainda era em memória, esperando Postgres com Prisma, e telas de histórico ainda precisavam convergir. Escrever a dívida como dívida, em vez de fingir que o mock está ótimo, também é decisão arquitetural.',
        ],
      ],
      authorNote:
        'Relendo hoje: esse texto envelheceu bem. Continuo achando que a melhor decisão de arquitetura costuma ser a entidade que a gente não cria — só trocaria o "nós" por um registro mais honesto de quanto disso foi discussão com IA e quanto foi desenho meu.',
    },
    en: {
      title: "React + MVVM: The Entity I Didn't Create (and the State I Didn't Store)",
      description:
        'In SafeAnchor, an "inspection" was a checklist execution by another name — and a sorted list is a computation, not state.',
      intro:
        'Published on Medium and Dev.to, about SafeAnchor v0.3.0 and the discipline of reusing the domain instead of growing it.',
      sections: [
        [
          'Reuse instead of growth',
          'Inspection history did not need a new entity: the route serves the same checklist-execution records filtered by vessel. One less model to keep in sync, and the domain stays honest.',
        ],
        [
          'Derived state is not stored',
          'The ordered list is computed on every render from existing state. If a value can be computed from state you already have, it is not state.',
        ],
      ],
      authorNote:
        'Rereading today: this one aged well. The best architecture decision is still often the entity you do not create.',
    },
  }),
  article({
    slug: 'lia-parte-1-arquitetura-argon2id',
    publishedAt: '2026-07-15',
    tags: ['node', 'typescript', 'backend', 'arquitetura', 'lia'],
    origin: 'Dev.to + Medium',
    sources: [
      {
        platform: 'Medium',
        url: 'https://medium.com/@luisfellypebotelho/building-lia-how-im-engineering-local-employability-with-a-one-person-big-tech-process-76ef6e053e82',
      },
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/building-lia-part-1-implementation-clean-architecture-and-argon2id-in-a-real-fastify-prisma-17jh',
      },
    ],
    pt: {
      title: 'Construindo a LIA, Parte 1: empregabilidade local com processo de uma pessoa só',
      description:
        'Plataforma hiperlocal para Mambucaba, governança com cinco papéis separados e cadastro com Fastify, Prisma e Argon2id.',
      intro:
        'Publicado no Medium (tese e governança) e no Dev.to (implementação). A LIA é uma plataforma de empregabilidade hiperlocal para Mambucaba, distrito costeiro de Angra dos Reis onde quadros nacionais de vagas não enxergam a densidade e a confiança que movem a contratação local.',
      sections: [
        [
          'Fricção como fosso',
          'O isolamento de Mambucaba costuma ser tratado como desvantagem; a tese do produto trata como defesa. População concentrada, comércio que contrata rápido nos ciclos da região e reputação como moeda: vagas fixas, bicos e um histórico de confiança formam uma camada digital de RH em escala de comunidade.',
        ],
        [
          'Cinco papéis, uma pessoa',
          'Sem time para pegar decisão ruim no corredor, criei um sistema de governança em que produto, desenvolvimento, revisão, debug e registro de aprendizado são papéis separados, nunca misturados. Quem implementa não redefine o critério de aceite no meio do caminho — a decisão já aconteceu, no papel, antes do editor abrir.',
        ],
        [
          'A implementação da fundação',
          'No Dev.to, a parte prática: fluxo de cadastro real com Fastify e Prisma, arquitetura limpa e hash de senha com Argon2id. Software como consequência, produto como intenção — cada decisão técnica rastreável até um motivo documentado.',
        ],
      ],
      authorNote:
        'Relendo hoje: o processo de cinco papéis era ambicioso para uma pessoa só, e parte dele simplifiquei depois. A tese de Mambucaba, essa eu assino de novo sem mudar uma linha.',
    },
    en: {
      title: 'Building LIA (Part 1): Clean Architecture and Argon2id in a Real Fastify + Prisma Registration Flow',
      description:
        'A hyperlocal employability platform for Mambucaba, five separated governance roles, and a real registration flow with Argon2id.',
      intro:
        'Published on Medium (thesis and governance) and Dev.to (implementation), about building local employability software for an isolated coastal district in Brazil.',
      sections: [
        [
          'Friction as a moat',
          'Mambucaba isolation is usually a liability; the product thesis treats it as defense — concentrated population, fast local hiring and reputation as currency.',
        ],
        [
          'Five roles, one person',
          'Product, development, review, debug and learn log stay separated even when one person plays them all, so acceptance criteria are never redefined mid-implementation.',
        ],
      ],
      authorNote:
        'Rereading today: the five-role process was ambitious for one person and I simplified parts of it later. The Mambucaba thesis I would sign again unchanged.',
    },
  }),
  article({
    slug: 'react-mvvm-organizando-frontend-escalavel',
    publishedAt: '2026-07-13',
    tags: ['react', 'arquitetura', 'frontend', 'mvvm'],
    origin: 'Dev.to',
    sources: [
      {
        platform: 'Dev.to',
        url: 'https://dev.to/luisbotelho/react-mvvm-how-im-organizing-my-frontend-for-scalability-4lo1',
      },
    ],
    pt: {
      title: 'React + MVVM: como estou organizando meu frontend para escalar',
      description:
        'Componentes fazendo coisa demais — buscar dado, guardar estado e desenhar tela — pedem separação entre View, ViewModel e Service.',
      intro:
        'O texto mais antigo do blog, publicado originalmente no Dev.to: o esqueleto MVVM que depois sustentou os módulos do SafeAnchor.',
      sections: [
        [
          'O componente que faz tudo',
          'Quando o componente busca dado, transforma, guarda estado e renderiza, qualquer mudança vira cirurgia. Separar View (desenho), ViewModel (estado e comportamento da tela) e Service (comunicação com a API) devolve a cada camada uma responsabilidade testável.',
        ],
        [
          'Escalar é repetir forma, não copiar bagunça',
          'O valor apareceu nos módulos seguintes: gestão de frota, manutenção e checklists repetiram o mesmo formato, então cada módulo novo começava de um molde conhecido em vez de uma página em branco.',
        ],
      ],
      authorNote:
        'Relendo hoje: foi aqui que comecei a escrever em público. O MVVM continuou útil, mas hoje eu defenderia menos cerimônia e mais critério — padrão bom é o que a gente sabe quando não usar.',
    },
    en: {
      title: "React + MVVM: How I'm Organizing My Frontend for Scalability",
      description:
        'Components doing too much — fetching, holding state and rendering — call for a View, ViewModel and Service split.',
      intro:
        'The oldest post in this blog, originally published on Dev.to: the MVVM skeleton that later carried SafeAnchor modules.',
      sections: [
        [
          'The component that does everything',
          'Splitting View, ViewModel and Service gives each layer one testable responsibility instead of turning every change into surgery.',
        ],
        [
          'Scaling is repeating shape',
          'Fleet, maintenance and checklist modules repeated the same form, so each new module started from a known mold instead of a blank page.',
        ],
      ],
      authorNote:
        'Rereading today: this is where I started writing in public. MVVM stayed useful, but now I would argue for less ceremony and more judgment.',
    },
  }),
]

// Artigos originais escritos para este blog em dezembro de 2026, a partir da
// trajetória profissional pública do autor.
const newArticles: BlogArticle[] = [
  article({
    slug: 'licitacoes-por-dentro-diferencial-dev',
    publishedAt: '2026-12-03',
    tags: ['licitações', 'govtech', 'carreira', 'backend'],
    origin: 'original',
    pt: {
      title: 'Licitações por dentro: o diferencial que nenhum tutorial me daria',
      description:
        'Trabalhar com compras públicas desde outubro de 2026 me ensinou o domínio que a maioria dos devs só conhece pela tela do edital.',
      intro:
        'Desde outubro de 2026 trabalho com licitações e compras públicas na Rede Fortaco Angraluz. É um trabalho operacional, de prazo, documento e regra — e virou, sem eu planejar, minha maior vantagem como desenvolvedor.',
      sections: [
        [
          'O domínio antes do código',
          'Quem constrói software para o setor público geralmente lê o edital como texto. Eu leio como rotina: sei onde o processo trava, o que uma certidão vencida custa, como um prazo mal acompanhado vira prejuízo. Esse conhecimento não está em documentação de API nenhuma; está no balcão, no telefone e na planilha de controle.',
        ],
        [
          'Onde isso vira software',
          'O New Horizon, meu projeto de estudo sobre editais, nasceu dessa vivência: organizar oportunidades, traduzir linguagem de edital e acompanhar prazos são dores que eu sinto toda semana. Quando especifico uma feature, não estou imaginando um usuário abstrato — estou descrevendo minha própria terça-feira.',
        ],
        [
          'O plano é juntar os dois mundos',
          'Minha meta não é largar um mundo pelo outro, é conectar: backend forte com entendimento real de compras públicas. Govtech precisa de gente que já esteve dos dois lados do balcão, e é exatamente aí que estou me posicionando para 2027 e 2028.',
        ],
      ],
    },
    en: {
      title: 'Public procurement from the inside: the edge no tutorial could give me',
      description:
        'Working with public purchasing since October 2026 taught me the domain most developers only know from the notice screen.',
      intro:
        'Since October 2026 I have worked with public procurement and purchasing at Rede Fortaco Angraluz — operational work of deadlines, documents and rules that became my biggest advantage as a developer.',
      sections: [
        [
          'Domain before code',
          'I know where the process stalls, what an expired certificate costs and how a missed deadline becomes a loss. That knowledge is not in any API documentation.',
        ],
        [
          'Where it becomes software',
          'New Horizon, my procurement-notice project, was born from that routine. When I specify a feature, I am describing my own Tuesday, not an abstract user.',
        ],
      ],
    },
  }),
  article({
    slug: 'o-que-aprendi-na-osf-digital',
    publishedAt: '2026-12-05',
    tags: ['carreira', 'frontend', 'osf digital'],
    origin: 'original',
    pt: {
      title: 'O que aprendi como front-end júnior na OSF Digital',
      description:
        'Seis meses de agência em 2022 me ensinaram ritmo de entrega, revisão de código e a diferença entre funcionar e estar pronto.',
      intro:
        'De janeiro a junho de 2022 fui desenvolvedor front-end júnior na OSF Digital. Foi minha primeira experiência formal como dev, logo depois do técnico em Desenvolvimento Web na Blue EdTech — e a base de tudo que construí depois.',
      sections: [
        [
          'Entrega tem dono e prazo',
          'Em projeto pessoal, "pronto" é quando eu canso. Em agência, pronto é quando passa na revisão, respeita o design, funciona no navegador do cliente e entra no prazo combinado. Aprendi a quebrar tarefa grande em pedaços revisáveis e a pedir ajuda cedo, não depois de dois dias travado.',
        ],
        [
          'Código que outra pessoa lê',
          'Revisão de código de verdade muda a escrita: nome de variável vira comunicação, componente gigante vira problema de quem vem depois. Foi ali que entendi que legibilidade não é estética, é manutenção.',
        ],
        [
          'Por que isso ainda importa',
          'Anos depois, voltando para a área, é essa experiência que ancora meu currículo: já trabalhei em time, com processo e entrega real. O resto da trajetória é construção sobre essa fundação.',
        ],
      ],
    },
    en: {
      title: 'What I learned as a junior front-end developer at OSF Digital',
      description:
        'Six months at an agency in 2022 taught me delivery rhythm, code review and the difference between working and done.',
      intro:
        'From January to June 2022 I was a junior front-end developer at OSF Digital, right after my web development technical course at Blue EdTech.',
      sections: [
        [
          'Delivery has an owner and a deadline',
          'In agency work, done means reviewed, faithful to the design, working in the client browser and on schedule. I learned to split big tasks into reviewable pieces and ask for help early.',
        ],
        [
          'Code other people read',
          'Real code review changes how you write: naming becomes communication and a giant component becomes someone else problem. Readability is maintenance, not aesthetics.',
        ],
      ],
    },
  }),
  article({
    slug: 'voltar-a-tech-depois-de-anos-fora',
    publishedAt: '2026-12-07',
    tags: ['carreira', 'retorno', 'estudos'],
    origin: 'original',
    pt: {
      title: 'Voltar à tecnologia depois de anos fora do mercado',
      description:
        'Sair da área não apaga a base, mas voltar exige método: um caminho só, evidência pública e paciência com o próprio ritmo.',
      intro:
        'Depois da OSF Digital em 2022, passei anos trabalhando fora da tecnologia. Voltar não foi apertar um botão de "retomar": foi reconstruir rotina, repertório e confiança, nessa ordem.',
      sections: [
        [
          'A base não some, enferruja',
          'Lógica, HTML, CSS, JavaScript e noção de produto continuaram lá. O que enferrujou foi velocidade e vocabulário: frameworks mudaram, ferramentas de IA mudaram o ofício inteiro. Reconhecer o que ainda sei — e o que preciso reaprender — evitou tanto o desespero quanto a arrogância.',
        ],
        [
          'Um caminho só',
          'Em vez de perseguir todas as stacks, defini uma direção: backend forte em TypeScript e Node, com Go e Python como apoio, fullstack rumo a AI Engineer. 2027 é ano de construção; 2028, de entrada no mercado. Horizonte claro transforma ansiedade em sequência.',
        ],
        [
          'Evidência em vez de promessa',
          'Escrever em público, manter projetos com testes e deixar o portfólio mostrar estado honesto de cada coisa é minha forma de provar retorno sem inflar currículo. Quem lê este blog está vendo o processo, não um anúncio.',
        ],
      ],
    },
    en: {
      title: 'Coming back to tech after years away from the market',
      description:
        'Leaving the field does not erase the foundation, but returning takes method: one path, public evidence and patience.',
      intro:
        'After OSF Digital in 2022, I spent years working outside technology. Coming back meant rebuilding routine, repertoire and confidence, in that order.',
      sections: [
        [
          'The foundation rusts, it does not vanish',
          'Logic and web fundamentals stayed; speed and vocabulary rusted. Knowing what I still know, and what to relearn, avoided both despair and arrogance.',
        ],
        [
          'One path',
          'Strong backend with TypeScript and Node, Go and Python in support, full-stack toward AI Engineer. 2027 is construction, 2028 is market entry — a clear horizon turns anxiety into sequence.',
        ],
      ],
    },
  }),
  article({
    slug: 'estudar-engenharia-de-software-trabalhando',
    publishedAt: '2026-12-09',
    tags: ['faculdade', 'estácio', 'rotina', 'estudos'],
    origin: 'original',
    pt: {
      title: 'Estudar Engenharia de Software trabalhando em tempo integral',
      description:
        'Entro no 3º semestre da Estácio em janeiro de 2027 conciliando trabalho, projeto social e estudo — com sistema, não com heroísmo.',
      intro:
        'Curso Engenharia de Software na Estácio e entro no 3º semestre em janeiro de 2027. Trabalho o dia todo com licitações e ainda sou diretor financeiro voluntário de um projeto social. A faculdade só cabe nisso tudo com método.',
      sections: [
        [
          'A disciplina conversa com o trabalho',
          'Banco de dados explica o Postgres que uso nos projetos; gestão de projetos virou texto sobre comunicação; engenharia de requisitos organiza meu backlog. Quando a matéria encontra um problema real da semana, ela fixa. Meu sistema de estudos, descrito em outro artigo daqui, existe para forçar esse encontro.',
        ],
        [
          'Ritmo sustentável vence intensidade',
          'Bloco curto todo dia vale mais que maratona de fim de semana seguida de abandono. Tenho modo mínimo para dia ruim e protejo sono como parte do plano, porque constância de semestre inteiro não nasce de semana heroica.',
        ],
        [
          'Diploma como parte do caminho',
          'A graduação não é troféu isolado: é a estrutura que organiza fundamentos enquanto construo portfólio e experiência. Em 2028 quero chegar ao mercado com diploma em andamento avançado, projetos provados e domínio de negócio — as três coisas juntas.',
        ],
      ],
    },
    en: {
      title: 'Studying Software Engineering while working full time',
      description:
        'I enter my third semester at Estácio in January 2027, balancing a full-time job, volunteer work and study — with a system, not heroics.',
      intro:
        'I study Software Engineering at Estácio while working full time in public procurement and volunteering as finance director of a social project.',
      sections: [
        [
          'Coursework talks to the job',
          'Databases explain the Postgres in my projects; project management became a post about communication. When a subject meets a real problem from my week, it sticks.',
        ],
        [
          'Sustainable rhythm beats intensity',
          'A short block every day, with a minimum mode for bad days, beats weekend marathons followed by abandonment. Sleep is part of the plan.',
        ],
      ],
    },
  }),
  article({
    slug: 'voluntariado-que-virou-produto-em-producao',
    publishedAt: '2026-12-11',
    tags: ['icpt', 'caminhos de mambucaba', 'produto', 'voluntariado'],
    origin: 'original',
    pt: {
      title: 'Voluntariado que virou produto em produção: Caminhos de Mambucaba',
      description:
        'Como diretor financeiro voluntário do ICPT, ajudei a colocar no ar uma plataforma de turismo comunitário com Next.js e Supabase.',
      intro:
        'Sou diretor financeiro voluntário do ICPT, instituto ligado ao Caminhos de Mambucaba, projeto social de turismo de base comunitária em Angra dos Reis. Voluntariado, não emprego — e mesmo assim é meu produto mais real em produção.',
      sections: [
        [
          'Problema real, usuário real',
          'A plataforma organiza experiências, parceiros e conteúdo de um território que o turismo convencional mal enxerga. Cada decisão técnica passa por gente de verdade: quem cadastra, quem visita, quem mantém. Isso muda o critério de "pronto" de um jeito que projeto de estudo não muda.',
        ],
        [
          'A stack a serviço do território',
          'Next.js, React e TypeScript no front, Supabase e PostgreSQL atrás, Leaflet para mapas e Vercel para publicar. Nada exótico: ferramentas que eu consigo manter sozinho, com custo compatível com projeto social.',
        ],
        [
          'O que o voluntariado ensina que o mercado cobra',
          'Governança, prestação de contas, comunicação com diretoria e parceiros, prioridade com recurso escasso. Quem lê meu currículo vê voluntariado; quem conversa comigo descobre uma escola de produto.',
        ],
      ],
    },
    en: {
      title: 'Volunteering that became a production product: Caminhos de Mambucaba',
      description:
        'As volunteer finance director at ICPT, I helped ship a community tourism platform with Next.js and Supabase.',
      intro:
        'I am volunteer finance director at ICPT, the institute behind Caminhos de Mambucaba, a community-based tourism project in Angra dos Reis. Volunteering, not employment — and still my most real production product.',
      sections: [
        [
          'Real problem, real users',
          'The platform organizes experiences and partners in a territory conventional tourism barely sees. Every technical decision passes through real people, which changes what done means.',
        ],
        [
          'Stack in service of the territory',
          'Next.js, React, TypeScript, Supabase, PostgreSQL, Leaflet maps and Vercel. Nothing exotic: tools I can maintain alone at social-project cost.',
        ],
      ],
    },
  }),
  article({
    slug: 'especificar-para-ia-sem-terceirizar-julgamento',
    publishedAt: '2026-12-13',
    tags: ['ia', 'método', 'engenharia assistida por ia'],
    origin: 'original',
    pt: {
      title: 'Como especifico para IA sem terceirizar o julgamento',
      description:
        'Meu método é especificar, pesquisar, delegar e julgar o resultado. A IA acelera a escrita; a responsabilidade continua minha.',
      intro:
        'Não escrevo mais código linha por linha como em 2022. Meu trabalho hoje é pensar "preciso de algo que faça tal coisa", pesquisar como se faz, mandar a IA construir e julgar o que volta. Isso só funciona com disciplina.',
      sections: [
        [
          'Especificar é o trabalho',
          'Pedido vago gera código vago. Antes de delegar, escrevo o problema, as restrições, os critérios de aceite e o que não deve ser feito. A qualidade da especificação aparece direto na qualidade do resultado — e especificar bem exige entender o domínio.',
        ],
        [
          'Revisar, testar, documentar',
          'Código gerado entra no projeto depois de leitura, teste e registro da decisão. Se não consigo explicar o fluxo numa entrevista, ele não entra como aprendizado concluído. O guia de recuperação de projeto TypeScript aqui do blog nasceu exatamente dessa exigência.',
        ],
        [
          'AI Engineer é julgamento com ferramenta',
          'Meu rumo de carreira passa por aí: quem constrói com IA profissionalmente precisa de arquitetura, testes, segurança e avaliação de saída de modelo. A ferramenta muda; o julgamento é o ofício.',
        ],
      ],
    },
    en: {
      title: 'How I specify for AI without outsourcing judgment',
      description:
        'My method is specify, research, delegate and judge the result. AI speeds up writing; responsibility stays mine.',
      intro:
        'I no longer write code line by line as in 2022. I think through what needs to exist, research how, delegate the build and judge what comes back.',
      sections: [
        [
          'Specification is the work',
          'Vague requests produce vague code. Problem, constraints, acceptance criteria and non-goals come first — and specifying well requires understanding the domain.',
        ],
        [
          'Review, test, document',
          'Generated code enters a project after reading, testing and a recorded decision. If I cannot explain the flow in an interview, it does not count as learned.',
        ],
      ],
    },
  }),
  article({
    slug: 'testes-como-rede-de-seguranca',
    publishedAt: '2026-12-15',
    tags: ['testes', 'qualidade', 'tdd', 'vitest'],
    origin: 'original',
    pt: {
      title: 'Testes como rede de segurança de quem constrói com IA',
      description:
        'Quando parte do código é gerada, teste automatizado é o que separa confiança de torcida.',
      intro:
        'Construir com IA sem testes é acumular código que ninguém — nem eu — sabe se continua funcionando. Nos meus projetos, teste é a rede que permite mudar rápido sem quebrar em silêncio.',
      sections: [
        [
          'O New Horizon como exemplo',
          'O New Horizon tem cerca de 6.500 linhas de TypeScript e 17 arquivos de teste. Não é cobertura para exibir em slide: é o que me permite refatorar o parser de editais e o quadro de operação sabendo, em segundos, se quebrei alguma regra.',
        ],
        [
          'Testar comportamento, não implementação',
          'O teste que vale descreve o que o usuário percebe: assumiu a tarefa, atualizou a página, a tarefa continua lá; outro usuário não acessa. Teste preso a detalhe interno quebra a cada refatoração e ensina a equipe a ignorar a suíte.',
        ],
        [
          'Baseline antes de corrigir',
          'Lint, tipos, testes e build rodando antes da mudança criam o retrato do estado atual. Sem baseline, qualquer correção vira opinião sobre o que já estava quebrado.',
        ],
      ],
    },
    en: {
      title: 'Tests as the safety net for building with AI',
      description:
        'When part of the code is generated, automated tests are what separate confidence from hope.',
      intro:
        'Building with AI without tests means accumulating code nobody knows still works. Tests are the net that lets me change fast without breaking silently.',
      sections: [
        [
          'New Horizon as the example',
          'About 6,500 lines of TypeScript and 17 test files — not coverage for a slide, but the ability to refactor the notice parser and know in seconds whether a rule broke.',
        ],
        [
          'Test behavior, not implementation',
          'The valuable test describes what the user sees after reloading the page, not internal details that break on every refactor.',
        ],
      ],
    },
  }),
  article({
    slug: 'node-go-python-quando-uso-cada-um',
    publishedAt: '2026-12-17',
    tags: ['node', 'go', 'python', 'backend'],
    origin: 'original',
    pt: {
      title: 'Node, Go e Python: quando uso cada um',
      description:
        'Três linguagens de backend no meu caminho, cada uma com um papel claro — e TypeScript como casa principal.',
      intro:
        'Meu núcleo é TypeScript com Node e NestJS, mas Go e Python aparecem nos projetos com função definida. Não é coleção de linguagem: é ferramenta certa para formato de problema.',
      sections: [
        [
          'Node e TypeScript, a casa',
          'API, regra de negócio e integração com o front moram aqui. Um idioma só entre cliente e servidor reduz atrito, e o ecossistema resolve autenticação, validação e ORM sem reinventar roda. Caminhos de Mambucaba e New Horizon vivem nesse mundo.',
        ],
        [
          'Go para escutar e aguentar concorrência',
          'Worker que fica conectado, reagindo a eventos, é o formato do Go: goroutines, canais e binário simples de operar. O ingestor do Web3 Shield e o backend do mini Kanban me ensinaram isso na prática.',
        ],
        [
          'Python para analisar',
          'Quando o problema vira dado, heurística e caminho para machine learning, Python tem o ecossistema. A camada de score de risco do Web3 Shield nasceu testável e simples exatamente por isso. Saber o papel de cada uma evita guerra de linguagem e foca na arquitetura.',
        ],
      ],
    },
    en: {
      title: 'Node, Go and Python: when I use each one',
      description:
        'Three backend languages on my path, each with a clear role — and TypeScript as home base.',
      intro:
        'My core is TypeScript with Node and NestJS, but Go and Python show up with defined jobs. Not language collecting: right tool for the shape of the problem.',
      sections: [
        [
          'Node and TypeScript, home',
          'APIs, business rules and front-end integration live here. One language across client and server reduces friction.',
        ],
        [
          'Go to listen, Python to analyze',
          'Event-driven workers fit Go concurrency; data and heuristics fit Python ecosystem. Knowing each role ends language wars and focuses on architecture.',
        ],
      ],
    },
  }),
]

const moreArticles: BlogArticle[] = [
  article({
    slug: 'postgres-ponto-de-encontro',
    publishedAt: '2026-12-19',
    tags: ['postgres', 'banco de dados', 'arquitetura'],
    origin: 'original',
    pt: {
      title: 'Postgres como ponto de encontro entre serviços',
      description:
        'Em vez de serviços se chamando, todos conversam com o mesmo banco bem modelado. Simples, observável e difícil de quebrar.',
      intro:
        'Uma decisão que repito nos projetos: o PostgreSQL como contrato entre as partes. No Web3 Shield, Go escreve, Python pontua e Node serve, sem nenhum chamar o outro diretamente.',
      sections: [
        [
          'Contrato no dado, não na chamada',
          'Quando o contrato é a tabela, cada serviço evolui no seu ritmo e a falha de um não derruba os outros. O estado do sistema fica visível numa consulta, não escondido em fila que ninguém monitora.',
        ],
        [
          'Modelagem é arquitetura',
          'Chave, restrição, índice e transação são decisões de produto disfarçadas de SQL. A disciplina de banco de dados da faculdade conversa direto com isso: normalização e integridade são o que impedem o dado de virar opinião.',
        ],
        [
          'Quando não basta',
          'Banco como integração tem limite de escala e de latência, e reconhecer o limite faz parte. Para o tamanho dos meus projetos hoje, Postgres bem usado resolve com folga — e simplicidade também é qualidade.',
        ],
      ],
    },
    en: {
      title: 'Postgres as the meeting point between services',
      description:
        'Instead of services calling each other, they all talk to the same well-modeled database. Simple, observable, hard to break.',
      intro:
        'A decision I repeat across projects: PostgreSQL as the contract between parts, as in Web3 Shield where Go writes, Python scores and Node serves.',
      sections: [
        [
          'Contract in the data',
          'When the contract is the table, each service evolves at its own pace and one failure does not cascade. System state is visible in a query.',
        ],
        [
          'Modeling is architecture',
          'Keys, constraints, indexes and transactions are product decisions disguised as SQL. Simplicity at my current scale is also quality.',
        ],
      ],
    },
  }),
  article({
    slug: 'homologacao-sem-prometer-data',
    publishedAt: '2026-12-21',
    tags: ['produto', 'homologação', 'mv pisos', 'na-rota'],
    origin: 'original',
    pt: {
      title: 'Homologação sem prometer data: M&V Pisos e na-rota',
      description:
        'Dois projetos de negócio em validação me ensinaram que status honesto vale mais que previsão bonita no portfólio.',
      intro:
        'Estou desenvolvendo o site da M&V Pisos e o na-rota, aplicação de apoio a frete e entregas. Os dois estão em homologação — e este texto explica por que não coloco mês de lançamento em nenhum dos dois.',
      sections: [
        [
          'O gargalo nem sempre é código',
          'No e-commerce, o problema inicial não era reconstruir o site: era estoque zerado nos produtos visíveis, com calculadora e WhatsApp já funcionando. Continuidade e dado real destravam venda; reescrita bonita, não. Descoberta antes de proposta virou regra.',
        ],
        [
          'Homologar é validar com quem opera',
          'Frete e entrega envolvem motorista, equipe e cliente final. Sistema em homologação está sendo conferido contra a operação real, e é essa conferência — não o calendário — que diz quando está pronto.',
        ],
        [
          'Status honesto no portfólio',
          'Troquei previsão de lançamento por estado verificável: em homologação. Recrutador e cliente leem a mesma coisa, e eu não fico devendo data que não controlo. Confiança também é feature.',
        ],
      ],
    },
    en: {
      title: 'Validation without promising a date: M&V Pisos and na-rota',
      description:
        'Two business projects in validation taught me that honest status beats a pretty launch forecast.',
      intro:
        'I am developing the M&V Pisos store and na-rota, a freight and delivery support app. Both are in validation, with no launch month promised.',
      sections: [
        [
          'The bottleneck is not always code',
          'The store problem was zero stock, not a missing rebuild: calculator and WhatsApp already worked. Discovery before proposal became the rule.',
        ],
        [
          'Honest status',
          'Validation against real operations decides readiness, not the calendar. The portfolio says in validation, and I owe no date I do not control.',
        ],
      ],
    },
  }),
  article({
    slug: 'portfolio-como-prova-nao-vitrine',
    publishedAt: '2026-12-23',
    tags: ['portfólio', 'carreira', 'escrita'],
    origin: 'original',
    pt: {
      title: 'Portfólio como prova, não como vitrine',
      description:
        'Cortei vinte cases para oito destaques, tirei promessa de data e coloquei este blog para dentro. Portfólio bom mostra estado, não enfeite.',
      intro:
        'Este site passou por uma reforma em dezembro de 2026 com uma pergunta simples: o que aqui prova alguma coisa? O resto era volume.',
      sections: [
        [
          'Menos cases, mais leitura',
          'Vinte projetos listados diluíam os fortes. Ficaram oito destaques com capa, status e prova concreta — linhas, testes, produção — e o restante virou arquivo recolhido. Quem avalia tem minutos, não uma tarde.',
        ],
        [
          'Data e origem em cada texto',
          'Trazer os artigos do Dev.to e do Medium para dentro, com data original e link para a fonte, transforma escrita espalhada em trajetória legível. Dá para ver o que eu pensava em julho, o que mudou em setembro e o que escrevo agora.',
        ],
        [
          'Honestidade como posicionamento',
          'Status de homologação sem mês, métrica só quando verificável, voluntariado chamado de voluntariado. Portfólio que não infla nada é, por si só, uma demonstração de como trabalho.',
        ],
      ],
    },
    en: {
      title: 'Portfolio as proof, not as a showcase',
      description:
        'I cut twenty cases to eight highlights, removed date promises and brought this blog inside. A good portfolio shows state, not decoration.',
      intro:
        'This site was reworked in December 2026 around one question: what here proves something? The rest was volume.',
      sections: [
        [
          'Fewer cases, more reading',
          'Eight highlights with cover, status and concrete proof; the rest became a collapsed archive. Reviewers have minutes, not an afternoon.',
        ],
        [
          'Honesty as positioning',
          'Validation status without a month, metrics only when verifiable, volunteering called volunteering. A portfolio that inflates nothing demonstrates how I work.',
        ],
      ],
    },
  }),
  article({
    slug: 'de-angra-para-o-remoto',
    publishedAt: '2026-12-25',
    tags: ['angra dos reis', 'remoto', 'carreira'],
    origin: 'original',
    pt: {
      title: 'De Angra dos Reis para o trabalho remoto',
      description:
        'Morar fora de capital não é limitação quando a entrega é assíncrona, documentada e em inglês quando precisa.',
      intro:
        'Moro em Angra dos Reis, no litoral do Rio de Janeiro, e trabalho remoto para o mercado de tecnologia. A distância geográfica virou parte do meu método, não desculpa.',
      sections: [
        [
          'Assíncrono por necessidade, bom por escolha',
          'Quem está longe aprende a escrever decisão, registrar contexto e deixar o próximo passo claro sem depender de reunião. É a mesma disciplina dos ADRs e dos registros de aprendizado: comunicação que sobrevive ao fuso e à agenda.',
        ],
        [
          'Inglês como ponte',
          'Escrevo e leio inglês avançado, publico nas duas línguas e este blog inteiro tem versão em inglês. Para time distribuído, isso encurta a distância mais que qualquer mudança de cidade.',
        ],
        [
          'Território como repertório',
          'Angra e Mambucaba me deram domínio de turismo comunitário, empregabilidade local e compras públicas. Repertório de lugar real é diferencial que capital nenhuma entrega pronto.',
        ],
      ],
    },
    en: {
      title: 'From Angra dos Reis to remote work',
      description:
        'Living outside a capital city is no limitation when delivery is async, documented and in English when needed.',
      intro:
        'I live in Angra dos Reis, on the Rio de Janeiro coast, and work remotely toward the tech market. Distance became part of my method.',
      sections: [
        [
          'Async by necessity, good by choice',
          'Writing decisions down and leaving the next step clear, without depending on meetings, is the same discipline behind my ADRs and learning logs.',
        ],
        [
          'English as the bridge',
          'I publish in both languages and this whole blog has an English version. For distributed teams, that shortens distance more than moving cities.',
        ],
      ],
    },
  }),
  article({
    slug: 'new-horizon-licitar-com-software',
    publishedAt: '2026-12-27',
    tags: ['new horizon', 'licitações', 'nextjs', 'produto'],
    origin: 'original',
    pt: {
      title: 'New Horizon: o que aprendi construindo software para licitações',
      description:
        'Next.js, React e TypeScript num painel de editais com testes — e a honestidade de dizer que a integração com o PNCP ainda é roadmap.',
      intro:
        'O New Horizon é meu projeto-prova: uma aplicação para organizar oportunidades de licitação, com quadro de operação, parser de edital em PDF e tradutor de linguagem burocrática.',
      sections: [
        [
          'Escopo de quem vive o problema',
          'Onboarding, Kanban do operador, pool de investidores e exportação local nasceram de dores reais do meu trabalho com compras públicas. Cerca de 6.500 linhas de TypeScript com 17 arquivos de teste sustentam a evolução sem virar castelo de cartas.',
        ],
        [
          'O que ainda não é',
          'A API de editais ainda trabalha com dados simulados e a integração somente leitura com o PNCP está no roadmap, não em produção. Dizer isso no case, sem maquiagem, é o que separa projeto-prova de peça de marketing.',
        ],
        [
          'Próximos passos sem promessa',
          'Deploy público, integração contínua e PNCP em leitura são os passos naturais de 2027. Sem data prometida: construção é o ano, e o blog vai registrar cada etapa quando ela existir.',
        ],
      ],
    },
    en: {
      title: 'New Horizon: what I learned building software for public procurement',
      description:
        'Next.js, React and TypeScript in a procurement-notice panel with tests — and the honesty to say PNCP integration is still roadmap.',
      intro:
        'New Horizon is my proof project: organizing procurement opportunities with an operator board, a PDF notice parser and a bureaucracy translator.',
      sections: [
        [
          'Scope from living the problem',
          'About 6,500 lines of TypeScript and 17 test files support evolution without a house of cards.',
        ],
        [
          'What it is not yet',
          'Notice data is still mocked and read-only PNCP integration is roadmap, not production. Saying so separates a proof project from marketing.',
        ],
      ],
    },
  }),
  article({
    slug: 'roadmap-2027-construcao-2028-mercado',
    publishedAt: '2026-12-28',
    tags: ['roadmap', 'carreira', '2027', '2028'],
    origin: 'original',
    pt: {
      title: '2027 é construção, 2028 é mercado: meu roadmap',
      description:
        'Backend forte, fullstack rumo a AI Engineer, faculdade andando e domínio de licitações — um caminho só, com ano para cada fase.',
      intro:
        'Depois de voltar à tecnologia, a tentação é querer tudo ao mesmo tempo. Meu antídoto foi dar nome aos anos: 2027 para construir fundamento e prova, 2028 para entrar no mercado com lastro.',
      sections: [
        [
          '2027: fundamento e evidência',
          'Estácio andando, backend em TypeScript e Node aprofundado, Go e Python em projeto real, New Horizon ganhando deploy e integração, escrita em público mantida. Cada trimestre precisa terminar com algo demonstrável, não com curso iniciado.',
        ],
        [
          '2028: mercado com posicionamento',
          'A entrada que busco não é qualquer vaga: é onde backend, produto e domínio de compras públicas se encontram. Estágio e posições júnior fazem parte do caminho, desde que somem à direção em vez de dispersar.',
        ],
        [
          'Um caminho só',
          'Backend forte mais fullstack rumo a AI Engineer não são dois planos concorrendo; são a mesma estrada vista de perto e de longe. Este blog é o diário de bordo dessa estrada.',
        ],
      ],
    },
    en: {
      title: '2027 is construction, 2028 is market: my roadmap',
      description:
        'Strong backend, full-stack toward AI Engineer, college in motion and procurement domain — one path, one year per phase.',
      intro:
        'After returning to tech, the temptation is wanting everything at once. My antidote was naming the years.',
      sections: [
        [
          '2027: foundation and evidence',
          'College in motion, deeper TypeScript and Node backend, Go and Python in real projects, New Horizon gaining deploy and integration, public writing kept up.',
        ],
        [
          '2028: market with positioning',
          'Not any job: where backend, product and public-procurement domain meet. One path, seen up close and from afar.',
        ],
      ],
    },
  }),
  article({
    slug: 'o-que-um-recrutador-deveria-saber-de-mim',
    publishedAt: '2026-12-29',
    tags: ['carreira', 'recrutamento', 'resumo'],
    origin: 'original',
    pt: {
      title: 'O que um recrutador deveria saber de mim em dois minutos',
      description:
        'Front-end júnior em 2022, licitações por dentro desde 2026, Engenharia de Software em andamento e produto social em produção.',
      intro:
        'Se você avalia candidatos e tem dois minutos, este texto é o resumo honesto da minha trajetória — sem inflar cargo, data ou métrica.',
      sections: [
        [
          'A trajetória em uma frase por etapa',
          'Técnico em Desenvolvimento Web pela Blue EdTech em 2021–2022. Front-end júnior na OSF Digital de janeiro a junho de 2022. Anos fora da tecnologia trabalhando em outras áreas. Retorno construído em público desde 2026, com Engenharia de Software na Estácio — 3º semestre em janeiro de 2027 — e trabalho atual com licitações e compras públicas.',
        ],
        [
          'O que eu entrego hoje',
          'Backend em TypeScript e Node com PostgreSQL, front em React e Next.js, Go e Python em apoio, testes como hábito e método de engenharia assistida por IA com revisão e decisão documentada. Em produção: Caminhos de Mambucaba. Em homologação: M&V Pisos e na-rota. Inglês avançado, remoto de Angra dos Reis.',
        ],
        [
          'O diferencial e o plano',
          'Conheço compras públicas por dentro, o que me posiciona para govtech e produtos de operação real. 2027 é construção, 2028 é mercado — e este blog, com datas e fontes, é a prova contínua do caminho.',
        ],
      ],
    },
    en: {
      title: 'What a recruiter should know about me in two minutes',
      description:
        'Junior front-end in 2022, public procurement from inside since 2026, Software Engineering in progress and a social product in production.',
      intro:
        'If you screen candidates and have two minutes, this is the honest summary of my path — no inflated titles, dates or metrics.',
      sections: [
        [
          'The path, one line per stage',
          'Web development technical course at Blue EdTech, junior front-end at OSF Digital in 2022, years outside tech, and a public return since 2026 with Software Engineering at Estácio and current work in public procurement.',
        ],
        [
          'What I deliver today',
          'TypeScript and Node backend with PostgreSQL, React and Next.js front-end, Go and Python in support, tests as habit and AI-assisted engineering with review. Caminhos de Mambucaba in production; M&V Pisos and na-rota in validation. Advanced English, remote from Angra dos Reis.',
        ],
      ],
    },
  }),
]

export const blogArticles: BlogArticle[] = [
  ...knowledgeArticles,
  ...externalArticles,
  ...newArticles,
  ...moreArticles,
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const getBlogArticle = (slug: string) =>
  blogArticles.find((article) => article.slug === slug)

export const originLabel = (origin: ArticleOrigin, locale: 'pt' | 'en') =>
  origin === 'original'
    ? locale === 'en'
      ? 'Original'
      : 'Original'
    : origin
