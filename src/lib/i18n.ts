import type { Metadata } from 'next'
import { siteUrl } from './site'
export type Locale = 'pt' | 'en'
export const localizedPath = (locale: Locale, path: string) =>
  locale === 'en' ? `/en${path === '/' ? '' : path}` : path
export const languageAlternates = (path: string) => ({
  'pt-BR': path,
  en: localizedPath('en', path),
  'x-default': path,
})
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    icons: {
      icon: [
        {
          url: '/favicon.ico',
          sizes: '16x16 32x32 48x48',
          type: 'image/x-icon',
        },
        { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      ],
      apple: '/apple-touch-icon.png',
    },
    title:
      path === '/'
        ? { default: title, template: '%s | Luis Fellype Botelho' }
        : { absolute: title },
    description,
    authors: [{ name: 'Luis Fellype Botelho', url: localizedPath(locale, '/sobre') }],
    robots: { index: process.env.VERCEL_ENV !== 'preview', follow: true },
    alternates: {
      canonical: localizedPath(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url: localizedPath(locale, path),
      locale: locale === 'en' ? 'en_US' : 'pt_BR',
      alternateLocale: locale === 'en' ? ['pt_BR'] : ['en_US'],
      siteName: 'Luis Fellype Botelho',
      type,
      images: [
        {
          url: locale === 'en' ? '/en/opengraph-image' : '/opengraph-image',
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        locale === 'en' ? '/en/opengraph-image' : '/opengraph-image',
      ],
    },
  }
}
export const englishStatus: Record<string, string> = {
  'Em produção': 'Live',
  'MVP concluído': 'MVP completed',
  'MVP demonstrável': 'Demonstrable MVP',
  'Em desenvolvimento': 'In development',
  'Em construção': 'Under construction',
  Fundação: 'Foundation',
  Laboratório: 'Lab',
  Legado: 'Legacy',
  Arquivado: 'Archived',
}
