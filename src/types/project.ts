export type ProjectStatus =
  | 'Em produção'
  | 'MVP concluído'
  | 'MVP demonstrável'
  | 'Em desenvolvimento'
  | 'Fundação'
  | 'Laboratório'
  | 'Legado'

export type Project = {
  slug: string
  name: string
  status: ProjectStatus
  eyebrow: string
  summary: string
  problem: string
  role: string
  scope: string[]
  constraints: string[]
  architecture: string
  decisions: string
  validation: string
  currentState: string
  limitations: string[]
  stack: string[]
  repository?: string
  readme?: {
    repository: string
    branch: string
    path: string
  }
  cover?: {
    src: string
    alt: string
    caption: string
  }
  demo?: string
  images?: string[]
  featured?: boolean
  proof?: string[]
}
