import { describe, expect, it } from 'vitest'
import { blogArticles } from './blog'

describe('mini blog', () => {
  it('reúne 30 artigos ordenados por data desc, sem slug duplicado', () => {
    expect(blogArticles).toHaveLength(30)
    expect(new Set(blogArticles.map((a) => a.slug)).size).toBe(30)
    const dates = blogArticles.map((a) => a.publishedAt)
    expect(dates).toEqual([...dates].sort().reverse())
  })
  it('externos têm fonte real e mesclados têm os dois links', () => {
    const external = blogArticles.filter((a) => a.origin !== 'original')
    expect(external).toHaveLength(14)
    for (const article of external) {
      expect(article.sources?.length).toBeGreaterThan(0)
      for (const source of article.sources ?? [])
        expect(source.url).toMatch(/^https:\/\/(dev\.to|medium\.com)\//)
    }
    expect(blogArticles.filter((a) => a.origin === 'Dev.to + Medium')).toHaveLength(5)
  })
  it('todo artigo tem PT e EN com seções, tags e data válida', () => {
    for (const article of blogArticles) {
      expect(Number.isFinite(Date.parse(article.publishedAt))).toBe(true)
      expect(article.tags.length).toBeGreaterThan(0)
      for (const locale of ['pt', 'en'] as const) {
        expect(article[locale].title.length).toBeGreaterThan(0)
        expect(article[locale].sections.length).toBeGreaterThan(0)
      }
    }
  })
})
