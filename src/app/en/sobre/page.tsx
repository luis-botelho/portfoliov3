import { pageMetadata } from '@/lib/i18n'
import Link from 'next/link'
import { englishProfile as profile } from '@/data/profile.en'
import { curriculo } from '@/content/curriculo'
import { Trajectory } from '@/components/profile/Trajectory'
import styles from '@/app/(pt)/sobre/page.module.scss'

export const metadata = pageMetadata(
  'en',
  '/sobre',
  'Software engineering background | Luis Fellype Botelho',
  'Luis Fellype Botelho’s background in backend development, TypeScript, operations and procurement; business software projects and engineering studies.',
)

export default function AboutPage() {
  const [icpt] = curriculo.experience

  return (
    <main id="conteudo" className={styles.main}>
      <header className={styles.hero}>
        <p className="eyebrow">About / Background</p>
        <h1>Software engineering applied to digital products.</h1>
        <p>{curriculo.summary.en}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={profile.resume} download>
            Download resume PDF ↓
          </a>
          <Link href="/en/curriculo">View resume online ↗</Link>
          <a href={`mailto:${profile.email}`}>Get in touch by email ↗</a>
        </div>
      </header>
      <section className={styles.story} aria-labelledby="tecnologia-titulo">
        <div>
          <p className="eyebrow">Featured projects</p>
          <h2 id="tecnologia-titulo">From building software to production.</h2>
        </div>
        <div className={styles.entries}>
          <article className={styles.entry}>
            <p className={styles.meta}>Territorial platform · ICPT</p>
            <h3>Caminhos de Mambucaba</h3>
            <p>{icpt.bullets.en[1]}</p>
            <Link href="/en/projetos/caminhos-de-mambucaba">Read the case ↗</Link>
          </article>
          <article className={styles.entry}>
            <p className={styles.meta}>Business project · In development</p>
            <h3>M&amp;V Pisos</h3>
            <p>I took over the evolution of a store prototype into an e-commerce product; now in acceptance testing, with no confirmed public launch.</p>
            <Link href="/en/projetos/mv-pisos">Read the case ↗</Link>
          </article>
          <article className={styles.entry}>
            <p className={styles.meta}>Business project · Acceptance testing</p>
            <h3>na-rota</h3>
            <p>Delivery system for the company’s operations; now in acceptance testing, with no confirmed production use.</p>
            <Link href="/en/projetos/na-rota">Read the case ↗</Link>
          </article>
        </div>
      </section>
      <section className={styles.story} aria-labelledby="licitacoes-titulo">
        <div>
          <p className="eyebrow">Product context</p>
          <h2 id="licitacoes-titulo">Firsthand experience with procurement.</h2>
        </div>
        <div>
          <p>
            My experience with tender notices and bidding also informs New
            Horizon. The product is still a demonstrable MVP and does not yet
            retrieve opportunities through an active PNCP integration.
          </p>
        </div>
      </section>
      <section className={styles.story} aria-labelledby="experiencia-titulo">
        <div>
          <p className="eyebrow">Background</p>
          <h2 id="experiencia-titulo">Milestones without opening the resume.</h2>
          <p>
            Operations, volunteering, education and my first formal technology
            role — the rest of the timeline is in the resume.
          </p>
          <Link href="/en/curriculo">View full resume ↗</Link>
        </div>
        <div className={styles.entries}>
          <Trajectory locale="en" />
        </div>
      </section>
      <section className={styles.story} aria-labelledby="formacao-titulo">
        <div>
          <p className="eyebrow">Education</p>
          <h2 id="formacao-titulo">Study and practice.</h2>
        </div>
        <div className={styles.entries}>
          {curriculo.education.en.map((item) => (
            <article key={item.title} className={styles.entry}>
              <h3>{item.title}</h3>
              {item.detail && <p>{item.detail}</p>}
            </article>
          ))}
          <Link href="/en/certificados">View certificates ↗</Link>
        </div>
      </section>
      <section className={styles.contact}>
        <p className="eyebrow">Contact</p>
        <h2>Professional contact.</h2>
        <p>Direct email, code on GitHub and background on LinkedIn.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="https://github.com/luis-botelho" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com/in/luis-botelho" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.resume} download>Resume PDF ↓</a>
        </div>
      </section>
    </main>
  )
}
