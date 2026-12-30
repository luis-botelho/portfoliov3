import { pageMetadata } from '@/lib/i18n'
import { ArticleSection } from '@/components/articles/ArticleSection'
import styles from '@/components/articles/Articles.module.scss'

export const metadata = pageMetadata('en', '/artigos', 'Mini blog: trajectory, software engineering and learning | Luis Fellype Botelho', 'Original articles plus Dev.to and Medium publications gathered with original dates: backend, public procurement, college, AI with review and honest status.')
export default function ArticlesPage() {
  return <main id="conteudo"><header className={styles.section}><h1>Mini blog: trajectory, engineering and learning in public.</h1><p className={styles.intro}>Original writing plus everything I published on Dev.to and Medium, gathered with original dates and source links — from the first MVVM post in July to the 2027–2028 roadmap.</p></header><ArticleSection locale="en" variant="page" /></main>
}
