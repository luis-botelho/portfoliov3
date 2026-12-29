import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'
import type { KnowledgeArticle as Knowledge } from '@/data/knowledge'
import styles from './Articles.module.scss'

export function KnowledgeArticle({ article, locale }: { article: Knowledge; locale: Locale }) {
  const entry = article[locale]
  const path = localizedPath(locale, '/artigos/' + article.slug)
  const english = locale === 'en'
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': siteUrl + path + '#article',
    headline: entry.title,
    description: entry.description,
    inLanguage: english ? 'en' : 'pt-BR',
    url: siteUrl + path,
    mainEntityOfPage: siteUrl + path,
    author: { '@type': 'Person', '@id': siteUrl + '/#person', name: 'Luis Fellype Botelho', url: siteUrl + localizedPath(locale, '/sobre') },
  }
  return (
    <main id="conteudo" className={styles.section}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      <article className={styles.knowledge}>
        <header>
          <p className="eyebrow">{english ? 'Software engineering / Practical guide' : 'Engenharia de software / Guia prático'}</p>
          <h1>{entry.title}</h1>
          <p>{english ? 'By' : 'Por'} <Link href={localizedPath(locale, '/sobre')}>Luis Fellype Botelho</Link></p>
          <p>{entry.intro}</p>
        </header>
        {entry.sections.map(section => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.code && <pre><code>{section.code}</code></pre>}
          </section>
        ))}
        <section>
          <h2>{english ? 'Related cases' : 'Cases relacionados'}</h2>
          <ul>{entry.related.map(item => <li key={item.slug}><Link href={localizedPath(locale, '/projetos/' + item.slug)}>{item.label} ↗</Link></li>)}</ul>
          <Link href={localizedPath(locale, '/artigos')}>{english ? 'All articles' : 'Todos os artigos'} ↗</Link>
        </section>
      </article>
    </main>
  )
}
