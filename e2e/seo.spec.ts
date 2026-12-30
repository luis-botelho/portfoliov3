import { expect, test } from '@playwright/test'

test('artigo técnico é descoberto na home e possui alternates canônicos', async ({ page, request }) => {
  const slug = 'recuperar-projeto-typescript-vibe-coding'
  const base = 'https://luis-botelho.tech'
  await page.goto('/')
  await expect(page).toHaveTitle('Luis Fellype Botelho | Desenvolvedor TypeScript e Backend')
  await page.locator('#artigos').getByRole('link', { name: /Ver todos os 30 artigos/ }).click()
  await expect(page).toHaveURL(/\/artigos$/)
  const link = page.getByRole('link', { name: /Como recuperar um projeto TypeScript/ })
  await expect(link).toBeVisible()
  await link.click()
  await expect(page).toHaveURL(new RegExp('/artigos/' + slug + '$'))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/recuperar um projeto TypeScript/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', base + '/artigos/' + slug)
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', base + '/en/artigos/' + slug)
  const article = JSON.parse(await page.locator('main script[type="application/ld+json"]').innerText())
  expect(article['@type']).toBe('Article')
  expect(article.author['@id']).toBe(base + '/#person')
  expect(article.inLanguage).toBe('pt-BR')
  expect(article.datePublished).toBe('2026-12-01')
  await page.getByRole('link', { name: 'English', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/recover an AI-assisted TypeScript project/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', base + '/en/artigos/' + slug)
  await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute('href', base + '/artigos/' + slug)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain(base + '/artigos/' + slug)
  expect(sitemap).toContain(base + '/en/artigos/' + slug)
  expect(sitemap).not.toContain('<lastmod>2026-11-24')
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Sitemap: ' + base + '/sitemap.xml')
})

test('artigo externo mesclado mostra data original e links fonte', async ({ page }) => {
  await page.goto('/artigos/sistema-de-estudos-ia-nao-aprende-por-mim')
  await expect(page.locator('time')).toHaveAttribute('datetime', '2026-09-08')
  await expect(page.getByRole('link', { name: /artigo original no Medium/ })).toHaveAttribute('href', /medium\.com/)
  await expect(page.getByRole('link', { name: /artigo original no Dev\.to/ })).toHaveAttribute('href', /dev\.to/)
})
