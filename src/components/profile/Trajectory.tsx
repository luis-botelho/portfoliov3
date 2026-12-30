import styles from './Profile.module.scss'

const entries = {
  pt: [
    {
      period: 'Desde out/2026',
      title: 'Licitações e operações — Rede Fortaco Angraluz / JLV',
      detail:
        'Ciclo de editais e entregas na operação real; também assumi M&V Pisos e na-rota, hoje em homologação.',
    },
    {
      period: 'Atual · voluntário',
      title: 'Diretor Financeiro — ICPT',
      detail:
        'Gestão financeira voluntária e responsabilidade pelas plataformas digitais do Caminhos de Mambucaba.',
    },
    {
      period: '3º semestre em jan/2027',
      title: 'Engenharia de Software — Estácio',
      detail: 'Formação em andamento, aplicada a produtos, APIs e decisões documentadas.',
    },
    {
      period: '2022',
      title: 'Desenvolvedor Front-End Júnior — OSF Digital',
      detail:
        'Ambiente Salesforce: interfaces, catálogo de produtos e correção de bugs.',
    },
  ],
  en: [
    {
      period: 'Since Oct 2026',
      title: 'Public tenders and operations — Rede Fortaco Angraluz / JLV',
      detail:
        'Tender and delivery cycles in real operations; I also took responsibility for M&V Pisos and na-rota, now in acceptance testing.',
    },
    {
      period: 'Current · volunteer',
      title: 'Finance Director — ICPT',
      detail:
        'Volunteer financial management and responsibility for the Caminhos de Mambucaba digital platforms.',
    },
    {
      period: '3rd semester in Jan 2027',
      title: 'Software Engineering — Estácio',
      detail: 'Degree in progress, applied to products, APIs and documented decisions.',
    },
    {
      period: '2022',
      title: 'Junior Front-End Developer — OSF Digital',
      detail: 'Salesforce environment: interfaces, product catalog and bug fixes.',
    },
  ],
}

export function Trajectory({ locale = 'pt' }: { locale?: 'pt' | 'en' }) {
  return (
    <ol className={styles.trajectory}>
      {entries[locale].map((entry) => (
        <li key={entry.title}>
          <p className={styles.period}>{entry.period}</p>
          <h3>{entry.title}</h3>
          <p>{entry.detail}</p>
        </li>
      ))}
    </ol>
  )
}
