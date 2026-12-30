import { pageMetadata } from '@/lib/i18n'
import { ProjectCard } from '@/components/projects/ProjectCard'
import {
  englishFeaturedProjects,
  englishStudyProjects,
} from '@/data/projects.en'
import styles from '@/app/(pt)/projetos/page.module.scss'

export const metadata = pageMetadata(
  'en',
  '/projetos',
  'Software projects, APIs and backend | Luis Fellype Botelho',
  'Software engineering cases: REST APIs, TypeScript, Go, PostgreSQL, open-source tooling and business software with transparent delivery status.',
)

export default function ProjectsPage() {
  return (
    <main id="conteudo" className={styles.main}>
      <p className="eyebrow">Projects / selected portfolio</p>
      <h1>Products, tools and evolving solutions.</h1>
      <p className={styles.intro}>
        From a published platform to open-source tools and demonstrable MVPs.
        Each case makes clear what is ready, what is experimental and what
        remains on the roadmap.
      </p>
      <section className={styles.group} aria-labelledby="projetos-solidos">
        <h2 id="projetos-solidos">Featured projects</h2>
        <p>My most representative product and engineering work.</p>
        <div className={styles.grid}>
          {englishFeaturedProjects.map((project) => (
            <ProjectCard locale="en" key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <section className={styles.group} aria-labelledby="estudos-legado">
        <h2 id="estudos-legado">Archive and experiments</h2>
        <p>
          Studies, technical MVPs and earlier projects stay collapsed so they do
          not dilute the main cases. Each one keeps its real status.
        </p>
        <details className={styles.archive}>
          <summary>Open archive ({englishStudyProjects.length} projects)</summary>
          <div className={styles.grid}>
            {englishStudyProjects.map((project) => (
              <ProjectCard locale="en" key={project.slug} project={project} compact />
            ))}
          </div>
        </details>
      </section>
    </main>
  )
}
