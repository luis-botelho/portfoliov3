import Link from 'next/link'
import { blogArticles, originLabel } from '@/data/blog'
import { localizedPath } from '@/lib/i18n'
import type { Locale } from '@/lib/i18n'
import styles from './Articles.module.scss'

export function ArticleSection({
  locale = 'pt',
  variant = 'home',
}: {
  locale?: Locale
  variant?: 'home' | 'page'
}) {
  const articles = variant === 'home' ? blogArticles.slice(0, 4) : blogArticles
  const english = locale === 'en'
  const dateFormat = new Intl.DateTimeFormat(english ? 'en-US' : 'pt-BR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <section
      id="artigos"
      className={`${styles.section} ${variant === 'page' ? styles.pageSection : ''}`}
      aria-labelledby={variant === 'home' ? 'artigos-titulo' : undefined}
      aria-label={variant === 'page' ? (english ? 'Articles' : 'Artigos') : undefined}
    >
      {variant === 'home' && (
        <>
          <p className="eyebrow">
            05 / {english ? 'Writing & learning' : 'Escrita e aprendizado'}
          </p>
          <h2 id="artigos-titulo">
            {english
              ? 'A mini blog: trajectory, engineering and honest status.'
              : 'Um mini blog: trajetória, engenharia e status honesto.'}
          </h2>
          <p className={styles.intro}>
            {english
              ? 'Original writing plus everything I published on Dev.to and Medium, gathered here with original dates and source links.'
              : 'Textos originais e tudo que publiquei no Dev.to e no Medium, reunidos aqui com data original e link para a fonte.'}
          </p>
        </>
      )}
      <div className={styles.grid}>
        {articles.map((article) => (
          <article key={article.slug} className={styles.card}>
            <div className={styles.meta}>
              <span className={styles.badge}>{originLabel(article.origin, locale)}</span>
              <time dateTime={article.publishedAt}>
                {dateFormat.format(new Date(article.publishedAt + 'T12:00:00Z'))}
              </time>
            </div>
            <h3>
              <Link href={localizedPath(locale, '/artigos/' + article.slug)}>
                {article[locale].title} ↗
              </Link>
            </h3>
            <p>{article[locale].description}</p>
            {article.tags.length > 0 && (
              <ul className={styles.tags}>
                {article.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
      <div className={styles.profiles}>
        {variant === 'home' && (
          <Link href={localizedPath(locale, '/artigos')}>
            {english
              ? `Browse all ${blogArticles.length} articles`
              : `Ver todos os ${blogArticles.length} artigos`}{' '}
            ↗
          </Link>
        )}
        <a href="https://dev.to/luisbotelho" target="_blank" rel="noopener noreferrer">
          {english ? 'Profile on Dev.to' : 'Perfil no Dev.to'} ↗
        </a>
        <a
          href="https://medium.com/@luisfellypebotelho"
          target="_blank"
          rel="noopener noreferrer"
        >
          {english ? 'Profile on Medium' : 'Perfil no Medium'} ↗
        </a>
      </div>
    </section>
  )
}
