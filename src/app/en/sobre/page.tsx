import { pageMetadata } from '@/lib/i18n'
import Link from 'next/link'
import { englishProfile as profile } from '@/data/profile.en'
import { curriculo } from '@/content/curriculo'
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
            <p>I took over the evolution of a store prototype into an e-commerce product; target launch January 2027, subject to acceptance.</p>
            <Link href="/en/projetos/mv-pisos">Read the case ↗</Link>
          </article>
          <article className={styles.entry}>
            <p className={styles.meta}>Business project · Acceptance testing</p>
            <h3>na-rota</h3>
            <p>Delivery system for the company’s operations; target launch January 2027, subject to acceptance.</p>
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
          <p className="eyebrow">Additional experience</p>
          <h2 id="experiencia-titulo">User, operations and business context.</h2>
          <p>
            This page prioritizes software products, education and published
            projects; complete dates and roles are in the resume.
          </p>
        </div>
        <div className={styles.entries}>
          <p>
            Earlier experience includes front-end development at OSF Digital, IT
            support, customer service and operations. Dates, roles and details
            are in the full resume.
          </p>
          <Link href="/en/curriculo">View full resume ↗</Link>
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
        <p>Resume, projects and background are available on this site.</p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </section>
    </main>
  )
}
