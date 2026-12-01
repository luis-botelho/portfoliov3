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

  it('features current projects and keeps incomplete Itera off the catalog', () => {
    const featuredSlugs = featuredProjects.map((project) => project.slug)

    expect(featuredSlugs).toContain('open-megazord')
    expect(featuredSlugs).toContain('guaiamu-travel-platform')
    expect(featuredSlugs).toContain('new-horizon')
    expect(featuredSlugs).toContain('vending-machine')
    expect(getProject('itera')).toBeUndefined()
  })

  it('filters projects by visible status', () => {
    expect(filterProjects('Em produção')).toHaveLength(1)
    expect(filterProjects('MVP concluído').map((project) => project.name)).toContain(
      'SafeAnchor',
    )
  })
})
