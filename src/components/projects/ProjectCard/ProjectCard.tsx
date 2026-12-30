import Link from 'next/link'
import Image from 'next/image'
import { localizedPath, englishStatus, type Locale } from '@/lib/i18n'
import type { Project } from '@/types/project'
import styles from './ProjectCard.module.scss'

export function ProjectCard({
  project,
  locale = 'pt',
  compact = false,
}: {
  project: Project
  locale?: Locale
  compact?: boolean
}) {
  const status = locale === 'en' ? englishStatus[project.status] : project.status
  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      {!compact &&
        (project.cover ? (
          <div className={styles.image}>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={800}
              height={450}
              sizes="(max-width: 760px) 100vw, 33vw"
            />
          </div>
        ) : (
          <div className={styles.typographicCover} aria-hidden="true">
            <span>{status}</span>
            <strong>{project.name}</strong>
            <small>{project.eyebrow}</small>
          </div>
        ))}
      <div className={styles.meta}>
        <span className={styles.status}>{status}</span>
        <span>{project.eyebrow}</span>
      </div>
      <h3>{project.name}</h3>
      <p className={styles.summary}>{project.summary}</p>
      {!compact && project.proof && project.proof.length > 0 && (
        <ul
          className={styles.proof}
          aria-label={locale === 'en' ? 'Concrete evidence' : 'Prova concreta'}
        >
          {project.proof.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {project.stack.length > 0 && (
        <ul className={styles.stack}>
          {project.stack.slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <Link
        className={styles.caseLink}
        href={localizedPath(locale, `/projetos/${project.slug}`)}
      >
        {locale === 'en' ? 'Read case study' : 'Ler case study'}{' '}
        <span aria-hidden="true">↗</span>
      </Link>
    </article>
  )
}
