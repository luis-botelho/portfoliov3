import { pageMetadata } from '@/lib/i18n'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { featuredProjects, studyProjects } from '@/data/projects'
import styles from './page.module.scss'

export const metadata = pageMetadata(
  'pt',
  '/projetos',
  'Projetos de software, APIs e backend | Luis Fellype Botelho',
  'Cases de engenharia de software: APIs REST, TypeScript, Go, PostgreSQL, ferramentas open source e produtos empresariais com status e decisões verificáveis.',
)

export default function ProjectsPage() {
  return (
    <main id="conteudo" className={styles.main}>
      <p className="eyebrow">Projetos / portfólio selecionado</p>
      <h1>Produtos, ferramentas e soluções em evolução.</h1>
      <p className={styles.intro}>
        De uma plataforma publicada a ferramentas open source e MVPs
        demonstráveis. Cada case deixa claro o que está pronto, o que é
        experimental e quais decisões ainda fazem parte do roadmap.
      </p>
      <section className={styles.group} aria-labelledby="projetos-solidos">
        <h2 id="projetos-solidos">Projetos em destaque</h2>
        <p>Os trabalhos mais representativos da minha atuação técnica e de produto.</p>
        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <section className={styles.group} aria-labelledby="estudos-legado">
        <h2 id="estudos-legado">Arquivo e experimentos</h2>
        <p>
          Estudos, MVPs técnicos e projetos anteriores ficam recolhidos para
          não diluir os cases principais. Cada um mantém o status real.
        </p>
        <details className={styles.archive}>
          <summary>
            Abrir arquivo ({studyProjects.length} projetos)
          </summary>
          <div className={styles.grid}>
            {studyProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </details>
      </section>
    </main>
  )
}
