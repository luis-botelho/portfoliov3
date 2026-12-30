import { ArticleSection } from '@/components/articles/ArticleSection'
import Link from 'next/link'
import Image from 'next/image'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { featuredProjects } from '@/data/projects'
import { Trajectory } from '@/components/profile/Trajectory'
import { profile } from '@/data/profile'
import styles from './page.module.scss'

export const revalidate = 21600

export default function HomePage() {
  return (
    <>
      <main id="conteudo">
        <section className={styles.hero}>
          <div>
            <p className="eyebrow">
              Luis Fellype Botelho · Desenvolvedor de produtos web
            </p>
            <h1>Desenvolvedor Full-stack com foco em Backend.</h1>
            <p className={styles.statement}>
              Transformo problemas reais de negócio em software.
            </p>
            <p className={styles.lede}>
              Estudante de Engenharia de Software na Estácio. Uno experiência em operações e compras à construção de software, da modelagem à entrega, com revisão, testes e decisões documentadas.
            </p>
            <p className={styles.note}>
              TypeScript · Node.js · NestJS · PostgreSQL · React/Next.js
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#projetos">
                Explorar projetos ↗
              </a>
              <a href={profile.resume} download>
                Baixar currículo PDF ↓
              </a>
              <a href={`mailto:${profile.email}`}>Entrar em contato ↗</a>
            </div>
            <div className={styles.socialActions} aria-label="Perfis profissionais">
              <a href="https://github.com/luis-botelho" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/luis-botelho" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <aside
            className={styles.profileCard}
            aria-label="Resumo profissional"
          >
            <p className="eyebrow">Perfil</p>
            <p className={styles.monogram} aria-hidden="true">
              LB<span>.</span>
            </p>
            <h2>{profile.shortName}</h2>
            <p>{profile.location}</p>
            <dl>
              <div>
                <dt>Atuação</dt>
                <dd>
                  Desenvolvimento full-stack · Backend
                  <br />
                  <span>Produtos web · APIs · plataformas</span>
                </dd>
              </div>
              <div>
                <dt>Formação</dt>
                <dd>
                  Engenharia de Software
                  <br />
                  <span>Estácio · em andamento</span>
                </dd>
              </div>
              <div>
                <dt>Idioma</dt>
                <dd>Inglês avançado</dd>
              </div>
            </dl>
            <Link href="/sobre">Conheça minha trajetória ↗</Link>
          </aside>
        </section>
        <section className={styles.spotlight} aria-labelledby="destaque-titulo">
          <div className={styles.spotlightCopy}>
            <p className="eyebrow">01 / Plataforma publicada</p>
            <h2 id="destaque-titulo">Caminhos de Mambucaba.</h2>
            <p className={styles.spotlightLead}>
              Plataforma territorial em produção, com MVP publicado.
            </p>
            <p>
              Concepção, interface, modelagem de conteúdo e implementação
              full-stack. Experiências, mapa, cadastro de iniciativas e demandas
              com protocolo e exportação em texto, JSON e PDF, observatório e
              redirecionamentos do WordPress antigo.
            </p>
            <ul className={styles.tags}>
              <li>Next.js 16 + React 19</li>
              <li>TypeScript</li>
              <li>Supabase/PostgreSQL</li>
              <li>Leaflet</li>
              <li>Vercel</li>
            </ul>
            <div className={styles.actions}>
              <Link href="/projetos/caminhos-de-mambucaba">
                Conhecer o case ↗
              </Link>
              <a
                href="https://caminhosdemambucaba.live"
                target="_blank"
                rel="noreferrer"
              >
                Visitar o site ↗
              </a>
            </div>
          </div>
          <figure>
            <Image
              src="/images/projects/mambucaba-live.jpg"
              alt="Página inicial publicada do Caminhos de Mambucaba, plataforma territorial com mapa e experiências"
              width={1440}
              height={1000}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <figcaption>
              Interface do produto publicado · caminhosdemambucaba.live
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
              <p className="eyebrow">02 / Projetos</p>
              <h2 id="projetos-titulo">
                Escopo, decisões e status de cada entrega.
              </h2>
            </div>
            <Link href="/projetos">Ver todos os cases ↗</Link>
          </div>
          <p className={styles.intro}>
            Ao lado de Caminhos de Mambucaba, M&amp;V Pisos e na-rota representam minha atuação em projetos empresariais reais. Ambos estão em homologação, sem lançamento público confirmado. Cada case distingue entrega, validação e roadmap.
          </p>
          <div className={styles.projectGrid}>
            {featuredProjects
              .filter((project) => project.slug !== 'caminhos-de-mambucaba')
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>
        </section>
        <section className={styles.journey} aria-labelledby="jornada">
          <div>
            <p className="eyebrow">03 / Trajetória</p>
            <h2 id="jornada">Operação real, software e formação em andamento.</h2>
            <p>
              A trajetória completa está no currículo; aqui ficam os marcos que
              explicam o trabalho atual, sem precisar abrir o PDF.
            </p>
            <Link href="/sobre">Conheça minha formação e trajetória ↗</Link>
          </div>
          <Trajectory />
        </section>
        <section className={styles.stack} aria-labelledby="stack">
          <p className="eyebrow">04 / Competências</p>
          <h2 id="stack">Tecnologias que aplico nos projetos.</h2>
          <div className={styles.skillGroups}>
            <div>
              <h3>Núcleo</h3>
              <ul className={styles.tags}>
                {profile.coreSkills.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Também aplico</h3>
              <ul className={`${styles.tags} ${styles.secondaryTags}`}>
                {profile.secondarySkills.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <ArticleSection />
        <section
          className={styles.contact}
          id="contato"
          aria-labelledby="contato-titulo"
        >
          <div>
            <p className="eyebrow">06 / Contato</p>
            <h2 id="contato-titulo">Contato profissional.</h2>
            <p>
              Para vaga, projeto ou conversa técnica: e-mail é o caminho mais
              direto. Código e trajetória estão nos perfis abaixo.
            </p>
          </div>
          <div className={styles.contactLinks}>
            <a className={styles.email} href={`mailto:${profile.email}`}>
              {profile.email} ↗
            </a>
            <a href="https://github.com/luis-botelho" target="_blank" rel="noreferrer">
              GitHub — código e projetos ↗
            </a>
            <a
              href="https://linkedin.com/in/luis-botelho"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn — trajetória profissional ↗
            </a>
            <a href={profile.resume} download>
              Baixar currículo PDF ↓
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
