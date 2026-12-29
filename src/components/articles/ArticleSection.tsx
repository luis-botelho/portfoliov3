import { getArticles } from '@/lib/articles'
import Link from 'next/link'
import { knowledgeArticles } from '@/data/knowledge'
import { localizedPath } from '@/lib/i18n'
import type { Locale } from '@/lib/i18n'
import styles from './Articles.module.scss'

export async function ArticleSection({ locale = 'pt' }: { locale?: Locale }) {
  const articles = await getArticles()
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
      className={styles.section}
      aria-labelledby="artigos-titulo"
    >
      <p className="eyebrow">
        05 / {english ? 'Writing & learning' : 'Escrita e aprendizado'}
      </p>
      <h2 id="artigos-titulo">{english ? 'Articles' : 'Artigos'}</h2>
      <p className={styles.intro}>
        {english
          ? 'Practical guides on debugging, software engineering and TypeScript, plus my writing on Dev.to and Medium.'
          : 'Guias práticos de depuração, engenharia de software e TypeScript, além das minhas publicações no Dev.to e Medium.'}
      </p>
      <div className={styles.grid}>
        {knowledgeArticles.map(article => (
          <article key={article.slug} className={styles.card}>
            <div className={styles.meta}><span className={styles.badge}>{english ? 'Original guide' : 'Guia original'}</span></div>
            <h3><Link href={localizedPath(locale, '/artigos/' + article.slug)}>{article[locale].title} ↗</Link></h3>
            <p>{article[locale].description}</p>
          </article>
        ))}
      </div>
      <div className={styles.profiles}><Link href={localizedPath(locale, '/artigos')}>{english ? 'Browse technical articles' : 'Ver artigos técnicos'} ↗</Link></div>
      <h2>{english ? 'External publications' : 'Publicações externas'}</h2>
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
        <a
          href="https://dev.to/luisbotelho"
          target="_blank"
          rel="noopener noreferrer"
        >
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
