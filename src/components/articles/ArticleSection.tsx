import { getArticles } from '@/lib/articles'
import Link from 'next/link'
import { knowledgeArticles } from '@/data/knowledge'
import { localizedPath } from '@/lib/i18n'
import type { Locale } from '@/lib/i18n'
import styles from './Articles.module.scss'

export async function ArticleSection({
  locale = 'pt',
  variant = 'home',
}: {
  locale?: Locale
  variant?: 'home' | 'page'
}) {
  const allArticles = await getArticles()
  const articles = variant === 'home' ? allArticles.slice(0, 3) : allArticles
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
              ? 'AI-assisted engineering, with review and tests.'
              : 'Engenharia assistida por IA, com revisão e testes.'}
          </h2>
          <p className={styles.intro}>
            {english
              ? 'How I specify, review and validate AI-assisted work — plus selected writing on TypeScript, Go and software engineering.'
              : 'Como especifico, reviso e valido trabalho assistido por IA — e uma seleção de textos sobre TypeScript, Go e engenharia de software.'}
          </p>
        </>
      )}
      <div className={styles.grid}>
        {knowledgeArticles.map((article) => (
          <article key={article.slug} className={styles.card}>
            <div className={styles.meta}>
              <span className={styles.badge}>
                {english ? 'Original guide' : 'Guia original'}
              </span>
            </div>
            <h3>
              <Link href={localizedPath(locale, '/artigos/' + article.slug)}>
                {article[locale].title} ↗
              </Link>
            </h3>
            <p>{article[locale].description}</p>
          </article>
        ))}
      </div>
      {variant === 'home' && (
        <div className={styles.profiles}>
          <Link href={localizedPath(locale, '/artigos')}>
            {english ? 'Browse all articles' : 'Ver todos os artigos'} ↗
          </Link>
        </div>
      )}
      <h2 className={styles.externalTitle}>
        {english ? 'Selected external publications' : 'Publicações externas selecionadas'}
      </h2>
      {articles.length ? (
        <div className={styles.grid}>
          {articles.map((article) => (
            <article key={article.url} className={styles.card}>
              <div className={styles.meta}>
                <span className={styles.badge}>{article.platform}</span>
                <time dateTime={article.publishedAt}>
                  {dateFormat.format(new Date(article.publishedAt))}
                </time>
              </div>
              <h3>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  {article.title}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </h3>
              <p>
                {article.summary ||
                  (english
                    ? 'Read the article on the original platform.'
                    : 'Leia o artigo na plataforma original.')}
              </p>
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
      ) : (
        <p>
          {english
            ? 'No articles available right now. You can explore my publications directly below.'
            : 'Nenhum artigo disponível no momento. Você pode conferir minhas publicações diretamente abaixo.'}
        </p>
      )}
      <div className={styles.profiles}>
        <a href="https://dev.to/luisbotelho" target="_blank" rel="noopener noreferrer">
          {english ? 'All on Dev.to' : 'Todos no Dev.to'} ↗
        </a>
        <a
          href="https://medium.com/@luisfellypebotelho"
          target="_blank"
          rel="noopener noreferrer"
        >
          {english ? 'All on Medium' : 'Todos no Medium'} ↗
        </a>
      </div>
    </section>
  )
}
