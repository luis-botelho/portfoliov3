import { SiteDocument } from '@/components/layout/SiteDocument'
import { pageMetadata } from '@/lib/i18n'
export const metadata = pageMetadata(
  'en',
  '/',
  'Luis Fellype Botelho | Full-stack Developer',
  'Full-stack developer and Software Engineering student building web products, APIs and production-ready platforms.'
)
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument english>{children}</SiteDocument>
}
