import { ArticleSection } from '@/components/articles/ArticleSection'
import { pageMetadata } from '@/lib/i18n'
import Link from 'next/link'
import Image from 'next/image'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { englishFeaturedProjects as featuredProjects } from '@/data/projects.en'
import { CertificateSection } from '@/components/certificates/CertificateSection'
import { englishProfile as profile } from '@/data/profile.en'
import styles from '@/app/(pt)/page.module.scss'

export const metadata = pageMetadata(
  'en',
  '/',
  'Luis Fellype Botelho | TypeScript and Backend Developer',
  'Backend-focused full-stack developer in Angra dos Reis, Brazil. Software projects, TypeScript and Node.js APIs, backend engineering, tests and AI-assisted development.'
)
export const revalidate = 21600

export default function HomePage() {
  return (
    <>
      <main id="conteudo">
        <section className={styles.hero}>
          <div>
            <p className="eyebrow">
              Luis Fellype Botelho · Full-stack product development
            </p>
            <h1>Backend-focused Full-stack Developer.</h1>
            <p className={styles.statement}>
              I turn real business problems into software.
            </p>
            <p className={styles.lede}>
              Software Engineering student at Estácio. I combine experience in operations and procurement with software development, from modeling to delivery, with review, testing and documented decisions.
            </p>
            <p className={styles.note}>
              TypeScript · Node.js · NestJS · Python · Go · PostgreSQL
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#projetos">
                Explore projects ↗
              </a>
              <a href={profile.resume} download>
                Download resume PDF ↓
              </a>
              <a href={`mailto:${profile.email}`}>Get in touch ↗</a>
            </div>
          </div>
          <aside
            className={styles.profileCard}
            aria-label="Professional summary"
          >
            <p className="eyebrow">Profile</p>
            <p className={styles.monogram} aria-hidden="true">
              LB<span>.</span>
            </p>
            <h2>{profile.shortName}</h2>
            <p>{profile.location}</p>
            <dl>
              <div>
                <dt>Focus</dt>
                <dd>
                  Full-stack development · Backend
                  <br />
                  <span>Web products · APIs · platforms</span>
                </dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>
                  Software Engineering
                  <br />
                  <span>Estácio · in progress</span>
                </dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>Advanced English</dd>
              </div>
            </dl>
            <Link href="/en/sobre">Explore my background ↗</Link>
          </aside>
        </section>
        <section className={styles.spotlight} aria-labelledby="destaque-titulo">
          <div className={styles.spotlightCopy}>
            <p className="eyebrow">01 / Published platform</p>
            <h2 id="destaque-titulo">Caminhos de Mambucaba.</h2>
            <p className={styles.spotlightLead}>
              Territorial platform in production, with a published MVP.
            </p>
            <p>
              Concept, interface, content modeling and full-stack implementation.
              Experiences, a map, registration of initiatives and requests with
              protocol and export to text, JSON and PDF, an observatory and
              redirects from the previous WordPress site.
            </p>
            <ul className={styles.tags}>
              <li>Next.js 16 + React 19</li>
              <li>TypeScript</li>
              <li>Supabase/PostgreSQL</li>
              <li>Leaflet</li>
              <li>Vercel</li>
            </ul>
            <div className={styles.actions}>
              <Link href="/en/projetos/caminhos-de-mambucaba">
                Explore the case study ↗
              </Link>
              <a
                href="https://caminhosdemambucaba.live"
                target="_blank"
                rel="noreferrer"
              >
                Visit the website ↗
              </a>
            </div>
          </div>
          <figure>
            <Image
              src="/images/projects/mambucaba-live.jpg"
              alt="Published homepage of Caminhos de Mambucaba, a territorial platform with a map and local experiences"
              width={1440}
              height={1000}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <figcaption>
              Published product interface · caminhosdemambucaba.live
            </figcaption>
          </figure>
        </section>
        <section
          id="projetos"
          className={styles.projects}
          aria-labelledby="projetos-titulo"
        >
          <div className={styles.sectionHead}>
            <div>
              <p className="eyebrow">02 / Projects</p>
              <h2 id="projetos-titulo">Scope, decisions and honest status.</h2>
            </div>
            <Link href="/en/projetos">View all case studies ↗</Link>
          </div>
          <p className={styles.intro}>
            Alongside Caminhos de Mambucaba, M&amp;V Pisos and na-rota represent my work on real business projects. Both target a January 2027 launch, subject to acceptance. Each case separates delivery, validation and roadmap.
          </p>
          <div className={styles.projectGrid}>
            {featuredProjects
              .filter((project) => project.slug !== 'caminhos-de-mambucaba')
              .map((project) => (
                <ProjectCard locale="en" key={project.slug} project={project} />
              ))}
          </div>
        </section>
        <section className={styles.journey} aria-labelledby="jornada">
          <div>
            <p className="eyebrow">03 / Education and practice</p>
            <h2 id="jornada">A Software Engineering student. A developer in practice.</h2>
            <p>
              I study Software Engineering at Estácio and apply that training to
              web products, APIs and platforms with documented scope and decisions.
            </p>
            <Link href="/en/sobre">Explore my education and background ↗</Link>
          </div>
          <ol>
            <li>
              <span>In progress</span>
              <h3>Software Engineering</h3>
              <p>Estácio de Sá University.</p>
            </li>
            <li>
              <span>Focus</span>
              <h3>Full-stack development</h3>
              <p>Web applications, APIs and digital products.</p>
            </li>
            <li>
              <span>Technical transparency</span>
              <h3>Cases with clear status and limitations</h3>
              <p>Repositories and project scope are available for review.</p>
            </li>
          </ol>
        </section>
        <section className={styles.stack} aria-labelledby="stack">
          <p className="eyebrow">04 / Skills</p>
          <h2 id="stack">Technologies I apply in my work.</h2>
          <ul className={styles.tags}>
            {profile.skills.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <ArticleSection locale="en" />
        <CertificateSection locale="en" />
        <section
          className={styles.contact}
          id="contato"
          aria-labelledby="contato-titulo"
        >
          <div>
            <p className="eyebrow">07 / Contact</p>
            <h2 id="contato-titulo">Professional contact.</h2>
            <p>
              Resume, projects, certificates and background are available on this
              site.
            </p>
          </div>
          <div className={styles.contactLinks}>
            <a className={styles.email} href={`mailto:${profile.email}`}>
              Talk by email ↗
            </a>
            <a
              href="https://linkedin.com/in/luis-botelho"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://wa.me/5524992772357"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
