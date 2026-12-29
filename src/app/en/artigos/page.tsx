import { pageMetadata } from '@/lib/i18n'
import { ArticleSection } from '@/components/articles/ArticleSection'
import styles from '@/components/articles/Articles.module.scss'

export const metadata = pageMetadata('en', '/artigos', 'Software engineering, TypeScript and programming articles | Luis Fellype Botelho', 'Practical guides to programming, debugging and recovering AI-assisted software projects, architecture, tests and TypeScript by Luis Fellype Botelho.')
export const revalidate = 21600
export default function ArticlesPage() {
  return <main id="conteudo"><header className={styles.section}><h1>Software engineering, TypeScript and programming articles.</h1><p className={styles.intro}>Practical guides to programming, debugging and recovering AI-assisted software projects, architecture, tests and TypeScript by Luis Fellype Botelho.</p></header><ArticleSection locale="en" /></main>
}
