// Origem canônica compartilhada por metadados, sitemap e identidade pública.
export const siteUrl = (
  process.env.VERCEL_ENV === 'preview'
    ? 'https://luis-botelho.tech'
    : process.env.NEXT_PUBLIC_SITE_URL ?? 'https://luis-botelho.tech'
).replace(/\/$/, '')
