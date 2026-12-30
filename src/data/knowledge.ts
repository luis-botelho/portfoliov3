export type KnowledgeSection = { heading: string; paragraphs: string[]; code?: string }
export type ArticleSource = { platform: 'Dev.to' | 'Medium'; url: string }
export type ArticleOrigin = 'original' | 'Dev.to' | 'Medium' | 'Dev.to + Medium'
export type KnowledgeLocale = { title: string; description: string; intro: string; sections: KnowledgeSection[]; related: { slug: string; label: string }[]; authorNote?: string }
export type KnowledgeArticle = { slug: string; publishedAt: string; tags: string[]; origin: ArticleOrigin; sources?: ArticleSource[]; pt: KnowledgeLocale; en: KnowledgeLocale }

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    "slug": "recuperar-projeto-typescript-vibe-coding",
    "publishedAt": "2026-12-01",
    "tags": ["typescript", "engenharia assistida por IA", "testes", "git"],
    "origin": "original",
    "pt": {
      "title": "Como recuperar um projeto TypeScript de engenharia assistida por IA",
      "description": "Engenharia assistida por IA com revisão, testes e decisões documentadas: Git, ambiente reproduzível, baseline, testes de fluxo e checkpoints.",
      "intro": "Um projeto que parecia pronto no chat pode falhar fora da máquina original. Antes de reescrever o código, é melhor identificar o que funciona, o que está quebrado e como reproduzir o estado atual. Este guia descreve uma sequência de diagnóstico com exemplos fictícios, válida para um projeto TypeScript com npm e Git.",
      "sections": [
        {
          "heading": "1. Preserve as mudanças antes de corrigir",
          "paragraphs": [
            "O primeiro objetivo é não perder trabalho. Confirme a pasta do projeto, o nome da branch, a versão atual e o diff. Não use git reset --hard, git clean ou comandos de descarte como procedimento automático. Se existe trabalho não commitado, registre o estado e combine como preservá-lo antes de qualquer troca de branch.",
            "No exemplo abaixo, os comandos são somente de leitura. O resultado diferencia arquivos modificados, não rastreados e a história já commitada."
          ],
          "code": "git rev-parse --show-toplevel\ngit status --short --branch\ngit diff --stat\ngit log -5 --oneline"
        },
        {
          "heading": "2. Reproduza o ambiente",
          "paragraphs": [
            "Leia o README, o package.json, o lockfile e os exemplos de variáveis antes de instalar qualquer dependência. Verifique a versão de Node e compare com a documentação do projeto. Um lockfile npm permite que npm ci reproduza a árvore declarada; não execute npm install para atualizar dependências sem entender o motivo. Não copie credenciais reais para arquivos versionados.",
            "Os comandos seguintes são uma referência para um clone isolado de um projeto que usa npm, e pressupõem que o lockfile e os scripts tenham sido revisados."
          ],
          "code": "node --version\nnpm --version\nnpm ci\nnpm run"
        },
        {
          "heading": "3. Crie um baseline verificável",
          "paragraphs": [
            "Rode apenas scripts disponíveis no projeto. Um exemplo de baseline inclui lint, verificação de tipos, testes e build. Registre versão da branch, comando, código de saída e a primeira mensagem de erro útil. Dizer que o build passou não comprova que o usuário consegue entrar, salvar uma alteração e reencontrar os dados após atualizar a página.",
            "Separe falha de compilação, erro de banco, erro de autorização e erro de fluxo. Isso evita corrigir infraestrutura quando o problema é regra de negócio."
          ],
          "code": "npm run lint\nnpm run typecheck\nnpm test\nnpm run build"
        },
        {
          "heading": "4. Corrija o menor problema e proteja o comportamento",
          "paragraphs": [
            "Reproduza o problema com dados fictícios em ambiente separado. Por exemplo: uma tela mostra a confirmação de que uma tarefa foi assumida, mas deixa de exibi-la após atualizar a página. O teste precisa verificar não só a ação inicial, mas também a leitura posterior e o isolamento entre usuários.",
            "Antes da correção, escreva o caso esperado: usuário A assume a tarefa; atualiza a tela; a tarefa aparece na lista de A; usuário B não consegue acessá-la. Não use dados reais, não execute migrations destrutivas e não declare homologação apenas porque um teste unitário passou.",
            "A API de Goomer é outro exemplo público de como delimitar responsabilidades: a consulta do menu e o serviço são camadas diferentes. Teste cada contrato onde ele realmente pode falhar. Veja o case relacionado ao final."
          ]
        },
        {
          "heading": "5. Deixe a próxima sessão pronta",
          "paragraphs": [
            "Um checkpoint útil registra a revisão Git, mudanças locais preservadas, comandos executados, resultados observados, bloqueios e a próxima ação exata. Se houver mais de um computador, controle qual clone contém a alteração. O estado de uma máquina não comprova o estado da outra.",
            "O Open Megazord é um projeto público de ferramentas de desenvolvimento voltado à curadoria de configurações e compatibilidade. A orquestração multiagente completa continua em desenvolvimento. O princípio aqui é independente de ferramenta: mantenha a fonte de verdade no repositório e revise o trabalho gerado por IA antes de aceitar uma mudança."
          ]
        },
        {
          "heading": "Quando interromper o trabalho",
          "paragraphs": [
            "Se ainda falta backup, configuração de homologação, credencial de teste ou definição de regra de negócio, documente como bloqueio. Não invente um resultado, não transforme uma previsão em produção e não use permissões amplas para contornar um erro de autenticação. O marco é um fluxo reproduzível e verificável, não apenas uma versão nova do código."
          ]
        }
      ],
      "related": [
        {
          "slug": "open-megazord",
          "label": "Open Megazord — ferramentas de desenvolvimento"
        },
        {
          "slug": "goomer-menu-api",
          "label": "Goomer Menu API — arquitetura e testes"
        }
      ]
    },
    "en": {
      "title": "How to recover an AI-assisted TypeScript project",
      "description": "AI-assisted engineering with review, tests and documented decisions: Git, reproducible setup, baseline checks, workflow tests and checkpoints.",
      "intro": "A project that looked ready in chat can fail outside its original machine. Before rewriting the code, identify what works, what is broken and how to reproduce the current state. This guide uses fictitious examples for a TypeScript project with npm and Git.",
      "sections": [
        {
          "heading": "1. Preserve changes before fixing anything",
          "paragraphs": [
            "Your first goal is to avoid losing work. Confirm the project directory, current branch, revision and diff. Do not use git reset --hard, git clean or other discard commands as an automatic procedure. If uncommitted work exists, record its state and agree how to preserve it before switching branches.",
            "These read-only commands distinguish modified and untracked files from committed history."
          ],
          "code": "git rev-parse --show-toplevel\ngit status --short --branch\ngit diff --stat\ngit log -5 --oneline"
        },
        {
          "heading": "2. Reproduce the environment",
          "paragraphs": [
            "Read the README, package.json, lockfile and environment examples before installing dependencies. Check Node's version against the project's documentation. An npm lockfile lets npm ci reproduce declared dependencies; avoid npm install to update packages unless the reason is understood. Never copy real credentials into versioned files.",
            "These commands assume an isolated clone of an npm project and that its lockfile and scripts have been reviewed."
          ],
          "code": "node --version\nnpm --version\nnpm ci\nnpm run"
        },
        {
          "heading": "3. Establish a verifiable baseline",
          "paragraphs": [
            "Run only scripts actually available. A sample baseline includes lint, type checking, tests and build. Record the Git revision, command, exit code and first useful error. A successful build does not prove that a user can sign in, save a change and find it after reloading the page.",
            "Separate compilation, database, authorization and workflow failures. This avoids changing infrastructure when a business rule is at fault."
          ],
          "code": "npm run lint\nnpm run typecheck\nnpm test\nnpm run build"
        },
        {
          "heading": "4. Fix the smallest problem and protect behavior",
          "paragraphs": [
            "Reproduce the issue with synthetic data in an isolated environment. For example, a screen confirms a task was claimed but fails to show it after refresh. Test both the initial action and the subsequent read, as well as user isolation.",
            "Before fixing it, write the expected case: user A claims the task; reloads; sees the task in their list; user B cannot access it. Do not use real records or destructive migrations. A passing unit test alone is not operational acceptance.",
            "The public Goomer API illustrates why separating responsibilities matters: the menu query and service are distinct layers. Test each contract where it can actually fail. See the related case below."
          ]
        },
        {
          "heading": "5. Prepare the next session",
          "paragraphs": [
            "A useful checkpoint records Git revision, preserved local changes, commands, observed results, blockers and the exact next action. With more than one computer, track which checkout contains the changes. One machine's state does not establish another's.",
            "Open Megazord is a public developer-tooling project for curating configurations and compatibility. Full multi-agent orchestration remains in development. The principle does not depend on a specific tool: keep the source of truth in the repository and review AI-generated changes before accepting them."
          ]
        },
        {
          "heading": "When to stop",
          "paragraphs": [
            "If a backup, test environment, test account or business-rule decision is missing, document the blocker. Do not invent results, turn a forecast into a production claim or grant broad permissions to bypass authentication. The milestone is a reproducible and verifiable workflow, not merely a new revision."
          ]
        }
      ],
      "related": [
        {
          "slug": "open-megazord",
          "label": "Open Megazord — developer tooling"
        },
        {
          "slug": "goomer-menu-api",
          "label": "Goomer Menu API — architecture and tests"
        }
      ]
    }
  }
]

export const getKnowledgeArticle = (slug: string) => knowledgeArticles.find(article => article.slug === slug)
