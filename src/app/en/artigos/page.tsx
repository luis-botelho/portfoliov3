import { pageMetadata } from '@/lib/i18n'
import { ArticleSection } from '@/components/articles/ArticleSection'
import styles from '@/components/articles/Articles.module.scss'

export const metadata = pageMetadata('en', '/artigos', 'Software engineering, TypeScript and programming articles | Luis Fellype Botelho', 'AI-assisted engineering with review, tests and documented decisions — plus selected writing on TypeScript, Go and architecture.')
export const revalidate = 21600
export default function ArticlesPage() {
  return <main id="conteudo"><header className={styles.section}><h1>Software engineering, TypeScript and programming articles.</h1><p className={styles.intro}>AI-assisted engineering with review, tests and documented decisions — plus selected writing on TypeScript, Go and architecture.</p></header><ArticleSection locale="en" variant="page" /></main>
}
