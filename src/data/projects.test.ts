import { describe, expect, it } from 'vitest'
import { featuredProjects, filterProjects, getProject, projects } from './projects'

describe('project catalog', () => {
  it('contains only declared statuses', () => {
    const statuses = [
      'Em produção',
      'MVP concluído',
      'MVP demonstrável',
      'Em desenvolvimento',
      'Fundação',
      'Laboratório',
      'Legado',
    ]

    expect(projects.every((project) => statuses.includes(project.status))).toBe(true)
  })

  it('finds a case study by slug', () => {
    expect(getProject('mini-kanban-veritas')?.name).toBe('Mini Kanban Veritas')
  })

  it('features business cases without disclosing private repository links', () => {
    const slugs = featuredProjects.map(project => project.slug)
    expect(slugs.slice(0, 3)).toEqual(['caminhos-de-mambucaba', 'mv-pisos', 'na-rota'])
    for (const slug of ['mv-pisos', 'na-rota']) {
      expect(getProject(slug)?.status).toBe('Em desenvolvimento')
      expect(getProject(slug)?.repository).toBeUndefined()
      expect(getProject(slug)?.readme).toBeUndefined()
      expect(getProject(slug)?.demo).toBeUndefined()
    }
    expect(slugs).toContain('goomer-menu-api')
    expect(slugs).toContain('mini-kanban-veritas')
    expect(getProject('itera')).toBeDefined()
  })

  it('filters projects by visible status', () => {
    expect(filterProjects('Em produção')).toHaveLength(1)
    expect(filterProjects('MVP concluído').map((project) => project.name)).toContain(
      'SafeAnchor',
    )
  })
})
