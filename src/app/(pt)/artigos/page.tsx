import { pageMetadata } from '@/lib/i18n'
import { ArticleSection } from '@/components/articles/ArticleSection'
import styles from '@/components/articles/Articles.module.scss'

export const metadata = pageMetadata('pt', '/artigos', 'Mini blog: trajetória, engenharia de software e aprendizado | Luis Fellype Botelho', 'Artigos originais e publicações do Dev.to e do Medium reunidas com data original: backend, licitações, faculdade, IA com revisão e status honesto.')
export default function ArticlesPage() {
  return <main id="conteudo"><header className={styles.section}><h1>Mini blog: trajetória, engenharia e aprendizado em público.</h1><p className={styles.intro}>Textos originais e tudo que publiquei no Dev.to e no Medium, reunidos com data original e link para a fonte — do primeiro MVVM em julho ao roadmap de 2027–2028.</p></header><ArticleSection locale="pt" variant="page" /></main>
}
