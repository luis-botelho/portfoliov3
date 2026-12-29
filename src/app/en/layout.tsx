import { SiteDocument } from '@/components/layout/SiteDocument'
import { pageMetadata } from '@/lib/i18n'
export const metadata = pageMetadata(
  'en',
  '/',
  'Luis Fellype Botelho | TypeScript and Backend Developer',
  'Backend-focused full-stack developer in Angra dos Reis, Brazil. Software projects, TypeScript and Node.js APIs, backend engineering, tests and AI-assisted development.'
)
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument english>{children}</SiteDocument>
}
