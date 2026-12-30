import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'
import { originLabel, type BlogArticle } from '@/data/blog'
import styles from './Articles.module.scss'

export function KnowledgeArticle({ article, locale }: { article: BlogArticle; locale: Locale }) {
  const entry = article[locale]
  const path = localizedPath(locale, '/artigos/' + article.slug)
  const english = locale === 'en'
  const dateFormat = new Intl.DateTimeFormat(english ? 'en-US' : 'pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': siteUrl + path + '#article',
    headline: entry.title,
    description: entry.description,
    inLanguage: english ? 'en' : 'pt-BR',
    url: siteUrl + path,
    mainEntityOfPage: siteUrl + path,
    datePublished: article.publishedAt,
    keywords: article.tags.join(', '),
    author: { '@type': 'Person', '@id': siteUrl + '/#person', name: 'Luis Fellype Botelho', url: siteUrl + localizedPath(locale, '/sobre') },
  }
  return (
    <main id="conteudo" className={styles.section}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      <article className={styles.knowledge}>
        <header>
          <p className="eyebrow">{originLabel(article.origin, locale)} / {english ? 'Mini blog' : 'Mini blog'}</p>
          <h1>{entry.title}</h1>
          <p>
            {english ? 'By' : 'Por'} <Link href={localizedPath(locale, '/sobre')}>Luis Fellype Botelho</Link>
            {' · '}
            <time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt + 'T12:00:00Z'))}</time>
          </p>
          {article.tags.length > 0 && (
            <ul className={styles.tags}>
              {article.tags.map((tag) => (
                <li key={tag}>#{tag}</li>
              ))}
            </ul>
          )}
          <p>{entry.intro}</p>
          {article.sources && article.sources.length > 0 && (
            <div className={styles.sourceBox}>
              {article.sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
                  {english
                    ? `Read the original article on ${source.platform} ↗`
                    : `Ler o artigo original no ${source.platform} ↗`}
                </a>
              ))}
            </div>
          )}
        </header>
        {entry.sections.map(section => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.code && <pre><code>{section.code}</code></pre>}
          </section>
        ))}
        {entry.authorNote && (
          <section className={styles.authorNote}>
            <h2>{english ? "Author's note" : 'Nota do autor'}</h2>
            <p>{entry.authorNote}</p>
          </section>
        )}
        {entry.related.length > 0 && (
          <section>
            <h2>{english ? 'Related cases' : 'Cases relacionados'}</h2>
            <ul>{entry.related.map(item => <li key={item.slug}><Link href={localizedPath(locale, '/projetos/' + item.slug)}>{item.label} ↗</Link></li>)}</ul>
          </section>
        )}
        <section>
          <Link href={localizedPath(locale, '/artigos')}>{english ? 'All articles' : 'Todos os artigos'} ↗</Link>
        </section>
      </article>
    </main>
  )
}
