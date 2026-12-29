import { SiteDocument } from '@/components/layout/SiteDocument'
import { pageMetadata } from '@/lib/i18n'
export const metadata = pageMetadata('pt', '/', 'Luis Fellype Botelho | Desenvolvedor TypeScript e Backend', 'Desenvolvedor full-stack em Angra dos Reis, RJ. Projetos de software, APIs TypeScript e Node.js, engenharia de backend, testes e desenvolvimento assistido por IA.')
export default function Layout({ children }: { children: React.ReactNode }) { return <SiteDocument>{children}</SiteDocument> }
