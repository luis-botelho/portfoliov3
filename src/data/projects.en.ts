import { projects, featuredProjects, studyProjects } from './projects'
import type { Project } from '@/types/project'

type Translatable =
  | 'eyebrow'
  | 'summary'
  | 'problem'
  | 'role'
  | 'architecture'
  | 'decisions'
  | 'validation'
  | 'currentState'
type ListKey = 'scope' | 'constraints' | 'limitations' | 'stack' | 'proof'
type Translation = Partial<Pick<Project, Translatable | ListKey>> & {
  name?: string
  coverAlt?: string
  coverCaption?: string
}

const translations: Record<string, Translation> = {
"mv-pisos": {
  "eyebrow": "Business project · E-commerce",
  "proof": ["Catalog, commercial rules and orders in one workflow", "Catalog and inventory administration", "Operational validation underway, with no confirmed public launch"],
  "summary": "E-commerce for a flooring store; I took over development from an existing prototype. In acceptance testing.",
  "problem": "Turn an initial prototype into a digital store supporting commercial operations.",
  "role": "I took responsibility for evolving the product at the company where I work in procurement and public tenders.",
  "scope": [
    "Catalog and commercial rules",
    "Shopping journey and order management",
    "Catalog and inventory administration"
  ],
  "constraints": [
    "Private repository",
    "In acceptance testing, with no confirmed public launch"
  ],
  "architecture": "Next.js, TypeScript, NestJS, Prisma, PostgreSQL and Docker.",
  "decisions": "Separate the prototype from the operational foundation; evolve by domain and validate workflows before launch.",
  "validation": "Foundation and development workflows have undergone automated checks; commercial operations are still being validated.",
  "currentState": "In development and acceptance testing.",
  "limitations": [
    "No confirmed public launch.",
    "Commercial integrations and operational acceptance remain pending."
  ],
  "stack": [
    "Next.js",
    "TypeScript",
    "NestJS",
    "Prisma",
    "PostgreSQL",
    "Docker"
  ]
},
"na-rota": {
  "eyebrow": "Business project · Logistics",
  "proof": ["Picking, dispatch and proof of delivery in one system", "Permissions and responsibilities modeled server-side", "Automated tests and acceptance testing with operational feedback"],
  "summary": "Construction material delivery system, from organizing deliveries to recording evidence. In acceptance testing.",
  "problem": "Organize picking, dispatch, tracking and proof of delivery across operational roles.",
  "role": "Product conception, domain modeling, implementation and acceptance testing around real operational workflows.",
  "scope": [
    "Delivery management and operational roles",
    "Picking and dispatch workflow",
    "Delivery evidence and history"
  ],
  "constraints": [
    "Private repository",
    "In acceptance testing, with no confirmed public launch"
  ],
  "architecture": "Next.js, NestJS, TypeScript, PostgreSQL, Prisma and Docker.",
  "decisions": "Model permissions and responsibilities server-side; validate using fictitious data before production.",
  "validation": "Automated tests and acceptance testing are underway; operational feedback informs adjustments.",
  "currentState": "In development and acceptance testing.",
  "limitations": [
    "Operational acceptance and production use have not been confirmed."
  ],
  "stack": [
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Docker"
  ]
},
"itera": {
  "eyebrow": "Experimental engineering · MMORPG",
  "summary": "Web companion with explainable recommendations and local deterministic rules.",
  "problem": "Help players select routes with verifiable criteria.",
  "role": "Model and implement the interface and eligibility and ranking engine.",
  "scope": [
    "Player profiles",
    "Deterministic ranking",
    "Explainable recommendations"
  ],
  "constraints": [
    "Small catalog",
    "No backend or AI"
  ],
  "architecture": "React, TypeScript, Vite and Sass.",
  "decisions": "Keep rules deterministic before adding infrastructure.",
  "validation": "Scope and criteria are documented in the repository.",
  "currentState": "Local web MVP.",
  "limitations": [
    "Does not perform in-game actions.",
    "No backend or AI."
  ],
  "stack": [
    "React",
    "TypeScript",
    "Vite",
    "Sass"
  ]
},
"ragnarock": {
  "eyebrow": "Experimental engineering · Documents",
  "summary": "Python document-ingestion scanner, the first stage of a future procurement copilot.",
  "problem": "Organize heterogeneous documents for future information retrieval.",
  "role": "Implement directory discovery, file validation and classification.",
  "scope": [
    "Recursive scanning",
    "Identification of PDFs, spreadsheets and images"
  ],
  "constraints": [
    "Early stage"
  ],
  "architecture": "Python, environment-based configuration and CLI.",
  "decisions": "Validate ingestion before extraction, embedding and RAG.",
  "validation": "Scanner documented in the repository.",
  "currentState": "Early ingestion stage.",
  "limitations": [
    "Extraction, embeddings and RAG are not yet implemented."
  ],
  "stack": [
    "Python"
  ]
},
"web3-shield": {
  "eyebrow": "Experimental engineering · Security",
  "summary": "Experimental ingestion and risk-analysis pipeline for EVM networks.",
  "problem": "Explore loosely coupled transaction analysis.",
  "role": "Implementation and documentation of experimental architecture.",
  "scope": [
    "Go ingestion",
    "Python analysis",
    "Node.js API"
  ],
  "constraints": [
    "Technical experiment"
  ],
  "architecture": "Go, Python, PostgreSQL and Node.js.",
  "decisions": "Separate ingestion, analysis and querying.",
  "validation": "Architecture, local execution and tests are documented; articles discuss lessons learned.",
  "currentState": "Experimental lab, without verified commercial operation.",
  "limitations": [
    "No guarantee of fraud prevention or commercial deployment."
  ],
  "stack": [
    "Go",
    "Python",
    "PostgreSQL",
    "Node.js"
  ]
},
  'caminhos-de-mambucaba': {
    coverAlt: 'Published homepage of Caminhos de Mambucaba, a territorial platform with a map and local experiences',
    coverCaption: 'Published product interface at caminhosdemambucaba.live.',
    eyebrow: 'Territorial platform',
    proof: ["Published at caminhosdemambucaba.live", "Requests with protocol numbers and text, JSON and PDF export", "Next.js 16, React 19 and Supabase/PostgreSQL with RLS"],
    summary:
      'Territorial platform in production, with an MVP published at caminhosdemambucaba.live.',
    problem:
      'Bring the experiences, map, initiatives and requests of the Mambucaba territory together in one place.',
    role: 'Product conception, interface, content modeling and full-stack implementation.',
    scope: [
      'Experiences and map',
      'Registration of initiatives and requests with protocol numbers',
      'Export of records to text, JSON and PDF',
      'Observatory and technical SEO',
      'Redirects from the previous WordPress site',
    ],
    constraints: ['Published MVP', 'No access metrics in the case'],
    architecture:
      'Next.js 16, React 19, TypeScript, Tailwind, Leaflet and Supabase/PostgreSQL with RLS, published on Vercel.',
    decisions:
      'Keep experiences, map, registrations and the observatory in one territorial platform with its own content model.',
    validation: 'MVP published at caminhosdemambucaba.live.',
    currentState: 'Platform in production, with a published MVP.',
    limitations: ['There are no access metrics in the case.'],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind',
      'Leaflet',
      'Supabase/PostgreSQL with RLS',
      'Vercel',
    ],
  },
  'goomer-menu-api': {
    eyebrow: 'Menu API',
    proof: ["Products and time-based promotions in a REST API", "Plain SQL, manual transactions and layered architecture", "Vitest unit tests and Docker Compose"],
    summary:
      'REST menu API with products and time-based promotions. Completed MVP, running locally and with no deployment.',
    problem: 'Represent products and time-based promotions in a menu API.',
    role: 'Implementation of the API and unit tests.',
    scope: [
      'Products and time-based promotions',
      'Plain SQL, with Prisma only for migrations',
      'TypeBox and manual transactions',
      'Layered architecture',
      'Unit tests with Vitest',
      'Docker Compose',
    ],
    constraints: ['Runs locally, with no deployment', 'No authentication', 'No pagination'],
    architecture:
      'TypeScript, Fastify, Node.js and PostgreSQL 16, with plain SQL and Prisma only for migrations.',
    decisions:
      'Keep plain SQL for operations, use Prisma only for migrations and organize the code in layers.',
    validation: 'Unit tests with Vitest.',
    currentState: 'Completed MVP, running locally and with no deployment.',
    limitations: ['No authentication.', 'No pagination.', 'No deployment.'],
    stack: [
      'TypeScript',
      'Fastify',
      'Node.js',
      'PostgreSQL 16',
      'Plain SQL',
      'Prisma (migrations)',
      'TypeBox',
      'Vitest',
      'Docker Compose',
    ],
  },
  'mini-kanban-veritas': {
    eyebrow: 'API and interface',
    proof: ["Go API with Chi and a React/TypeScript interface", "Backend tests and Docker-based execution", "Keyboard alternative to drag-and-drop"],
    summary:
      'Go API with Chi, React/TypeScript interface, Docker, backend tests and a keyboard alternative to drag-and-drop. Completed MVP.',
    problem:
      'Provide a navigable task board with an API, an interface and backend tests.',
    role: 'Implementation of the Go API and the React/TypeScript interface.',
    scope: [
      'Go API with Chi',
      'React/TypeScript interface',
      'Backend tests',
      'Docker',
      'Keyboard alternative to drag-and-drop',
    ],
    constraints: ['Completed MVP'],
    architecture: 'Go API with Chi and a React/TypeScript interface, run with Docker.',
    decisions: 'Include a keyboard alternative to drag-and-drop on the task board.',
    validation: 'Backend tests.',
    currentState: 'Completed MVP.',
    limitations: [],
    stack: ['Go', 'Chi', 'React', 'TypeScript', 'Docker'],
  },
  safeanchor: {
    eyebrow: 'Boats and inspections',
    proof: ["Published web demo", "Boats, maintenance and inspections modeled in the domain", "React 19/Vite interface and Node.js/Express 5 API"],
    summary:
      'System for boats, maintenance and inspections. Completed MVP, with a published web demo.',
    problem: 'Organize boats, maintenance and inspections in a web system.',
    role: 'Implementation of the interface and API, plus documented domain modeling.',
    scope: [
      'Boats, maintenance and inspections',
      'React 19 and Vite on the interface',
      'Node.js and Express 5 on the API',
      'Documented domain modeling',
      'Experimental intake agent with LangGraph, Ollama and Supabase',
    ],
    constraints: ['Completed MVP', 'Published web demo'],
    architecture:
      'React 19 and Vite interface with a Node.js and Express 5 API, plus documented domain modeling.',
    decisions:
      'Document the domain of boats, maintenance and inspections and keep the intake agent experimental.',
    validation: 'Completed MVP, with a published web demo.',
    currentState: 'Completed MVP, with a published web demo.',
    limitations: [],
    stack: [
      'React 19',
      'Vite',
      'Node.js',
      'Express 5',
      'LangGraph',
      'Ollama',
      'Supabase',
    ],
  },
  'open-megazord': {
    eyebrow: 'Developer tooling · open source',
    proof: ["JSON manifests as the source of truth", "Installer with dry-run and safe mode", "Explicit compatibility rules across profiles"],
    summary:
      'Modular OpenCode setup that organizes plugins, MCPs, skills and agents into compatible profiles, with conflicts documented.',
    problem:
      'Combine extensions from a growing ecosystem without installing redundant or incompatible tools.',
    role:
      'Ecosystem curation, manifest modeling and implementation of profiles and the installer.',
    scope: [
      'Catalog of plugins, MCPs, skills and agents',
      'Core, vibe, builder and mega profiles',
      'Explicit compatibility rules',
      'Installer with dry-run and safe mode',
      'Automated manifest validation',
    ],
    constraints: [
      'Open-source project in development',
      'Full automatic merge remains on the roadmap',
    ],
    architecture:
      'JSON manifests as the source of truth, configurable profiles, Shell scripts and continuous validation on GitHub.',
    decisions:
      'Separate the complete catalog from install profiles and preserve the existing opencode.json configuration in safe mode.',
    validation:
      'The repository documents dry-run, manifest validation and compatibility rules.',
    currentState:
      'Active project with install profiles and a safe installer available in the repository.',
    limitations: ['Full automatic merging is planned, not implemented.'],
    stack: ['Shell', 'JSON', 'GitHub Actions', 'OpenCode'],
    coverAlt:
      'Illustration of developer tooling modules organized into compatible profiles.',
    coverCaption: 'Modular profiles and explicit compatibility for OpenCode.',
  },
  'guaiamu-travel-platform': {
    eyebrow: 'Digital product · nautical tourism',
    summary:
      'Mobile-first guide to discover beaches, boat tours, local guides and crossings in Angra dos Reis and Ilha Grande.',
    problem:
      'Help visitors discover nautical experiences and turn local references into explorable itineraries.',
    role:
      'Concept and implementation of a frontend-first MVP, from navigation to discovery and map experiences.',
    scope: [
      'Search and filters for nautical experiences',
      'Interactive illustrated map and editable itinerary',
      'Editorial content, guide and business profiles',
      'Demonstration community feed, crossings and packages',
    ],
    constraints: [
      'Demonstrable MVP with curated data and browser-based interactions',
      'No authentication, payments or real message delivery',
      'Supabase and map services are optional integrations',
    ],
    architecture:
      'Next.js 14, React 18, TypeScript and Tailwind, with curated data and optional integrations with Supabase/PostGIS and map providers.',
    decisions:
      'Keep the demo navigable without credentials and clarify the limits between local flows and real integrations.',
    validation:
      'The repository documents routes, MVP scope and includes a smoke test for public pages.',
    currentState:
      'Demonstrable MVP; user persistence and actions are local, with no required backend.',
    limitations: [
      'User interactions persist only in the browser.',
      'There are no payments, authentication or real message delivery.',
    ],
    stack: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Supabase/PostGIS'],
    coverAlt:
      'Illustration of a nautical route between islands on a stylized map of Angra dos Reis.',
    coverCaption:
      'Nautical discovery and local experiences in Angra dos Reis and Ilha Grande.',
  },
  'new-horizon': {
    eyebrow: 'Digital product · public procurement',
    proof: ["About 6,500 lines of TS/TSX", "17 Vitest test files", "Next.js 15 and React 19, with local PDF processing"],
    summary:
      'Digital experience to make public tenders easier to understand and organize the work of participating businesses.',
    problem:
      'Lower the barrier created by lengthy notices and procurement processes that are difficult to track.',
    role:
      'Product concept and implementation of an MVP with a workflow and local tools for reviewing tender notices.',
    scope: [
      'Opportunity tracking workflow',
      'Reading and reviewing data extracted from PDFs',
      'Local generation of checklists, folders and spreadsheets',
      'Browser-based file export',
    ],
    constraints: [
      'MVP application with simulated API route data',
      'No active PNCP integration or database persistence in this phase',
      'Local export; selected PDFs are not uploaded to the server',
    ],
    architecture:
      'Next.js 15, React 19, TypeScript, SCSS Modules and Zod; parsing and export run in the browser.',
    decisions:
      'Separate demonstrable features from the roadmap and process documents locally without transferring the notice to a server.',
    validation:
      'About 6,500 lines of TS/TSX and 17 Vitest test files, plus type checking.',
    currentState:
      'MVP in demonstrable phase; public-source integration and a real backend remain future steps.',
    limitations: [
      'The product is not a substitute for legal or financial advice.',
      'This version does not retrieve opportunities from an active data source.',
    ],
    stack: ['Next.js', 'TypeScript', 'Zod', 'Vitest', 'PDF.js', 'ExcelJS'],
    coverAlt:
      'Illustration of procurement documents organized into a digital workflow.',
    coverCaption: 'From tender notice to an organized participation process.',
  },
  'vending-machine': {
    eyebrow: 'SaaS product · sales operations',
    summary:
      'Multi-tenant sales cockpit for configuring company context and tracking leads, conversations and meetings.',
    problem:
      'Bring sales configuration, opportunity tracking and agent operations into a product experience.',
    role:
      'Product concept and development of the cockpit areas, with an architecture prepared for tenant isolation.',
    scope: [
      'Public product and email-authentication areas',
      'Customer cockpit and admin panel',
      'Supabase database with tenant-level RLS policies',
      'Organization of leads, conversations and meetings',
    ],
    constraints: [
      'Lab project; agent and outbound integrations do not yet have a finalized contract',
      'Global admin panel is restricted to authorized users by design',
    ],
    architecture:
      'Next.js 14, TypeScript and Supabase Auth/PostgreSQL, with RLS for tenant data isolation.',
    decisions:
      'Keep the service-role key on the server and separate customer access from the admin panel.',
    validation:
      'The repository records current status, open decisions and database setup steps.',
    currentState:
      'MVP in the lab; authentication, outbound consent and the agent engine still need finalized contracts.',
    limitations: [
      'The autonomous agent is not active.',
      'The Supabase project must be configured to enable authenticated areas.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Supabase Auth', 'PostgreSQL', 'RLS'],
    coverAlt:
      'Illustration of a sales cockpit with lead cards, conversations and meetings.',
    coverCaption: 'A central workspace for tracking sales operations.',
  },
  lia: {
    eyebrow: 'Local services',
    summary:
      'Local services platform in its foundation: documentation, domain modeling and parts of the code.',
    problem:
      'Structure a local services platform from documentation and domain modeling.',
    role: 'Documentation, domain modeling and parts of the code.',
    scope: [
      'Documentation',
      'Domain modeling',
      'Parts of the code with Fastify, Prisma, PostgreSQL, React and TanStack Query',
    ],
    constraints: ['In its foundation'],
    architecture:
      'Fastify, Prisma, PostgreSQL, React and TanStack Query appear in the code produced so far.',
    decisions: 'Start with documentation and domain modeling for the platform.',
    validation: 'Documentation, domain modeling and parts of the code.',
    currentState: 'In its foundation.',
    limitations: [],
    stack: ['Fastify', 'Prisma', 'PostgreSQL', 'React', 'TanStack Query'],
  },
  'lia-operating-system': {
    eyebrow: 'Agent architecture',
    summary:
      'Documented and paused architecture study of AI agent orchestration with n8n, Docker and PostgreSQL.',
    problem:
      'Document AI agent orchestration with GitHub Issues as the source of truth.',
    role: 'Architecture study.',
    scope: [
      'Orchestration with n8n, Docker and PostgreSQL',
      'Workers for analysis, code generation and GitOps',
      'GitHub Issues as the source of truth',
    ],
    constraints: ['Documented and paused study'],
    architecture: 'n8n, Docker and PostgreSQL, with GitHub Issues as the source of truth.',
    decisions: 'Record the architecture as a study, not as a product.',
    validation: 'Documented architecture.',
    currentState: 'Paused architecture study.',
    limitations: [],
    stack: ['n8n', 'Docker', 'PostgreSQL', 'GitHub Issues'],
  },
  'formulario-dinamico': {
    eyebrow: 'Lab',
    summary:
      'HTML, CSS and JavaScript applied to field construction and step-by-step navigation.',
    scope: ['Field construction', 'Step-by-step navigation'],
    currentState: 'Laboratory project.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    coverAlt:
      'Editorial illustration of modular fields and step-by-step navigation for the dynamic form lab',
    coverCaption: 'Editorial cover of the Formulário Dinâmico laboratory project.',
  },
  'secureauth-web3': {
    eyebrow: 'Lab',
    summary: 'An older Web3 authentication study with no documented product scope.',
    currentState: 'Laboratory project.',
  },
  'frostycamp-home': {
    eyebrow: 'Archive · landing page',
    summary: 'An older React landing page, kept as a record of my initial training.',
    currentState: 'Kept only in the project archive.',
  },
  bluesoul: {
    eyebrow: 'Archive · narrative study',
    summary: 'An older narrative study, kept in the archive with no current product scope.',
    currentState: 'Kept only in the project archive.',
  },
  'jogo-do-humor': {
    name: 'Mood Game',
    eyebrow: 'Archive · HTML, CSS and JavaScript',
    summary: 'An older mood-switching exercise built with HTML, CSS and JavaScript.',
    currentState: 'Kept only in the project archive.',
  },
}

const textKeys: Translatable[] = [
  'eyebrow',
  'summary',
  'problem',
  'role',
  'architecture',
  'decisions',
  'validation',
  'currentState',
]
const listKeys: ListKey[] = ['scope', 'constraints', 'limitations', 'stack', 'proof']

function localize(project: Project): Project {
  const translation = translations[project.slug] ?? {}
  const result: Project = { ...project, ...translation }
  for (const key of textKeys) result[key] = translation[key] ?? ''
  for (const key of listKeys) result[key] = translation[key] ?? []
  result.cover = project.cover
    ? {
        ...project.cover,
        alt:
          translation.coverAlt ??
          `${translation.name ?? project.name} — project image`,
        caption: translation.coverCaption ?? 'Project image.',
      }
    : undefined
  return result
}

export const englishProjects: Project[] = projects.map(localize)
export const englishFeaturedProjects = featuredProjects.map(localize)
export const englishStudyProjects = studyProjects.map(localize)
