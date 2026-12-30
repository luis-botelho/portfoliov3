import { pageMetadata } from '@/lib/i18n'
import { ArticleSection } from '@/components/articles/ArticleSection'
import styles from '@/components/articles/Articles.module.scss'

export const metadata = pageMetadata('pt', '/artigos', 'Artigos de engenharia de software, TypeScript e programação | Luis Fellype Botelho', 'Engenharia assistida por IA com revisão, testes e decisões documentadas — e textos selecionados de TypeScript, Go e arquitetura.')
export const revalidate = 21600
export default function ArticlesPage() {
  return <main id="conteudo"><header className={styles.section}><h1>Artigos de engenharia de software, TypeScript e programação.</h1><p className={styles.intro}>Engenharia assistida por IA com revisão, testes e decisões documentadas — e textos selecionados de TypeScript, Go e arquitetura.</p></header><ArticleSection locale="pt" variant="page" /></main>
}
