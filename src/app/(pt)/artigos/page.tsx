import { pageMetadata } from '@/lib/i18n'
import { ArticleSection } from '@/components/articles/ArticleSection'
import styles from '@/components/articles/Articles.module.scss'

export const metadata = pageMetadata('pt', '/artigos', 'Artigos de engenharia de software, TypeScript e programação | Luis Fellype Botelho', 'Guias práticos de programação, depuração e recuperação de projetos com IA, arquitetura, testes e TypeScript por Luis Fellype Botelho.')
export const revalidate = 21600
export default function ArticlesPage() {
  return <main id="conteudo"><header className={styles.section}><h1>Artigos de engenharia de software, TypeScript e programação.</h1><p className={styles.intro}>Guias práticos de programação, depuração e recuperação de projetos com IA, arquitetura, testes e TypeScript por Luis Fellype Botelho.</p></header><ArticleSection locale="pt" /></main>
}
