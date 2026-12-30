import { pageMetadata } from '@/lib/i18n'
import Link from 'next/link'
import { profile } from '@/data/profile'
import { curriculo } from '@/content/curriculo'
import { Trajectory } from '@/components/profile/Trajectory'
import styles from './page.module.scss'

export const metadata = pageMetadata(
  'pt',
  '/sobre',
  'Engenharia de software e experiência profissional | Luis Fellype Botelho',
  'Trajetória de Luis Fellype Botelho em desenvolvimento backend, TypeScript, operações e compras; projetos empresariais e formação em engenharia de software.',
)

export default function AboutPage() {
  const [icpt] = curriculo.experience

  return (
    <main id="conteudo" className={styles.main}>
      <header className={styles.hero}>
        <p className="eyebrow">Sobre / Trajetória</p>
        <h1>Engenharia de software aplicada a produtos digitais.</h1>
        <p>{curriculo.summary.pt}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={profile.resume} download>
            Baixar currículo PDF ↓
          </a>
          <Link href="/curriculo">Ver currículo online ↗</Link>
          <a href={`mailto:${profile.email}`}>Conversar por e-mail ↗</a>
        </div>
      </header>
      <section className={styles.story} aria-labelledby="tecnologia-titulo">
        <div>
          <p className="eyebrow">Projetos em destaque</p>
          <h2 id="tecnologia-titulo">Da construção de software à produção.</h2>
        </div>
        <div className={styles.entries}>
          <article className={styles.entry}>
            <p className={styles.meta}>Plataforma territorial · ICPT</p>
            <h3>Caminhos de Mambucaba</h3>
            <p>{icpt.bullets.pt[1]}</p>
            <Link href="/projetos/caminhos-de-mambucaba">Ler o case ↗</Link>
          </article>
          <article className={styles.entry}>
            <p className={styles.meta}>Projeto empresarial · Em desenvolvimento</p>
            <h3>M&amp;V Pisos</h3>
            <p>Assumi a evolução de um protótipo da loja para um e-commerce; hoje em homologação, sem lançamento público confirmado.</p>
            <Link href="/projetos/mv-pisos">Ler o case ↗</Link>
          </article>
          <article className={styles.entry}>
            <p className={styles.meta}>Projeto empresarial · Em homologação</p>
            <h3>na-rota</h3>
            <p>Sistema de entregas para a operação da empresa; hoje em homologação, sem uso em produção confirmado.</p>
            <Link href="/projetos/na-rota">Ler o case ↗</Link>
          </article>
        </div>
      </section>
      <section className={styles.story} aria-labelledby="licitacoes-titulo">
        <div>
          <p className="eyebrow">Contexto de produto</p>
          <h2 id="licitacoes-titulo">Experiência prática com licitações.</h2>
        </div>
        <div>
          <p>
            Conhecer o ciclo de editais e participação em pregões também informa
            o New Horizon. O produto ainda é um MVP demonstrável: não consulta
            oportunidades em uma integração ativa com o PNCP.
          </p>
        </div>
      </section>
      <section className={styles.story} aria-labelledby="experiencia-titulo">
        <div>
          <p className="eyebrow">Trajetória</p>
          <h2 id="experiencia-titulo">Marcos sem abrir o currículo.</h2>
          <p>
            Operação, voluntariado, formação e primeira experiência formal em
            tecnologia — o restante da linha do tempo está no currículo.
          </p>
          <Link href="/curriculo">Consultar currículo completo ↗</Link>
        </div>
        <div className={styles.entries}>
          <Trajectory />
        </div>
      </section>
      <section className={styles.story} aria-labelledby="formacao-titulo">
        <div>
          <p className="eyebrow">Formação</p>
          <h2 id="formacao-titulo">Estudo e prática.</h2>
        </div>
        <div className={styles.entries}>
          {curriculo.education.pt.map((item) => (
            <article key={item.title} className={styles.entry}>
              <h3>{item.title}</h3>
              {item.detail && <p>{item.detail}</p>}
            </article>
          ))}
          <Link href="/certificados">Consultar certificados ↗</Link>
        </div>
      </section>
      <section className={styles.contact}>
        <p className="eyebrow">Contato</p>
        <h2>Contato profissional.</h2>
        <p>E-mail direto, código no GitHub e trajetória no LinkedIn.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="https://github.com/luis-botelho" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com/in/luis-botelho" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.resume} download>Currículo PDF ↓</a>
        </div>
      </section>
    </main>
  )
}
