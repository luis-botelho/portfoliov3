import { SiteDocument } from '@/components/layout/SiteDocument'
import { pageMetadata } from '@/lib/i18n'
export const metadata = pageMetadata('pt', '/', 'Luis Fellype Botelho | Desenvolvedor Full-stack', 'Desenvolvedor full-stack e estudante de Engenharia de Software. Produtos web, APIs, projetos em produção e estudos aplicados.')
export default function Layout({ children }: { children: React.ReactNode }) { return <SiteDocument>{children}</SiteDocument> }
