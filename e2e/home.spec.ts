import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('home apresenta o posicionamento e navega para projetos', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', {
      name: 'Desenvolvedor Full-stack com foco em Backend.',
      exact: true,
    }),
  ).toBeVisible()
  await expect(
    page.getByText('Transformo problemas reais de negócio em software.'),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'M&V Pisos', exact: true }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'na-rota', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Explorar projetos ↗' }).click()
  await expect(page).toHaveURL(/#projetos/)
})

test('home em inglês mantém a frase e o destaque dos projetos empresariais', async ({ page }) => {
  await page.goto('/en')
  await expect(
    page.getByRole('heading', {
      name: 'Backend-focused Full-stack Developer.',
      exact: true,
    }),
  ).toBeVisible()
  await expect(
    page.getByText('I turn real business problems into software.'),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'na-rota', exact: true }),
  ).toBeVisible()
})

test('home não tem violações axe', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('cases empresariais são bilíngues e não publicam repositório privado', async ({ page }) => {
  for (const prefix of ['', '/en']) {
    for (const slug of ['mv-pisos', 'na-rota']) {
      await page.goto(prefix + '/projetos/' + slug)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.getByRole('link', { name: /^(Repositório|Repository)/ })).toHaveCount(0)
      await expect(page.locator('main')).toContainText(/(homologação|acceptance testing)/i)
      await expect(page.locator('main')).not.toContainText(/(janeiro|January)( de)? 2027/)
    }
  }
})
