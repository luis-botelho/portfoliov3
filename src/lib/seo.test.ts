import { afterEach, describe, expect, it, vi } from 'vitest'
import { pageMetadata } from './i18n'

const title = 'Practical guide | Luis Fellype Botelho'
const description = 'A technical guide with a reproducible baseline.'
afterEach(() => vi.unstubAllEnvs())
describe('editorial metadata', () => {
  it('indexes production pages with reciprocal locale URLs', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    const metadata = pageMetadata('pt', '/artigos/guide', title, description, 'article')
    expect(metadata.robots).toEqual({ index: true, follow: true })
    expect(metadata.alternates).toEqual({ canonical: '/artigos/guide', languages: { 'pt-BR': '/artigos/guide', en: '/en/artigos/guide', 'x-default': '/artigos/guide' } })
    expect(metadata.openGraph).toMatchObject({ type: 'article' })
  })
  it('keeps previews out of search without removing alternate links', () => {
    vi.stubEnv('VERCEL_ENV', 'preview')
    const metadata = pageMetadata('en', '/artigos/guide', title, description)
    expect(metadata.robots).toEqual({ index: false, follow: true })
    expect(metadata.alternates?.canonical).toBe('/en/artigos/guide')
  })
})
