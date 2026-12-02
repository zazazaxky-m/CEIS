import { expect, test } from '@playwright/test'

test.describe('bilingual shell', () => {
  test('root redirects to a locale', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/(id|en)$/)
  })

  for (const locale of ['id', 'en'] as const) {
    test(`home page (${locale}) has correct lang, hreflang and canonical`, async ({ page }) => {
      const res = await page.goto(`/${locale}`)
      expect(res?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/${locale}$`))
      for (const l of ['id', 'en', 'x-default']) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`)).toHaveCount(1)
      }
    })
  }

  test('language switch keeps the translated route', async ({ page, isMobile }) => {
    test.skip(isMobile, 'switcher lives in the mobile menu; covered on desktop')
    const res = await page.goto('/id/peneliti')
    expect(res?.status()).toBe(404) // page arrives in M3; the localized 404 is shown meanwhile
    await expect(page.locator('html')).toHaveAttribute('lang', 'id')
    await page.locator('header [role="group"] a[hreflang="en"]').click()
    await expect(page).toHaveURL(/\/en\/researchers$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })

  test('search form submits to the localized search path', async ({ page }) => {
    await page.goto('/id')
    await page.locator('#hero-search').fill('robotika')
    await page.locator('form[role="search"] button[type="submit"]').click()
    await expect(page).toHaveURL(/\/id\/cari\?q=robotika$/)
  })

  test('hero slideshow can be paused and navigated', async ({ page }) => {
    await page.goto('/en')
    const hero = page.locator('section[aria-roledescription="carousel"]')
    await expect(hero.getByText('Students in a lab discussion')).toBeVisible()
    // retry until React has hydrated and handles the click
    await expect(async () => {
      await hero.getByRole('button', { name: 'Show photo 2' }).click()
      await expect(hero.getByText('IoT workshop at SMAN Situraja, May 2025')).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 15_000 })
    await hero.getByRole('button', { name: 'Pause slideshow' }).click()
    await expect(hero.getByRole('button', { name: 'Play slideshow' })).toBeVisible()
  })

  test('home shows real people, figures and news', async ({ page }) => {
    await page.goto('/id')
    await expect(page.getByRole('heading', { name: 'Peneliti kami' })).toBeVisible()
    await expect(page.locator('#stats-title + * , section[aria-labelledby="stats-title"]').first()).toContainText('41')
    // interim: news cards open the article on the old CEIS site until M1
    const firstNews = page.locator('section[aria-labelledby="news-title"] a[href^="https://ceis.rg.telkomuniversity.ac.id/"]').first()
    await expect(firstNews).toBeVisible()
    // every image on the page actually loads
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    const broken = await page.evaluate(() =>
      [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src),
    )
    expect(broken).toEqual([])
  })

  test('no horizontal scroll', async ({ page }) => {
    await page.goto('/id')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('mobile menu opens and lists navigation', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto('/en')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const nav = page.getByRole('navigation', { name: 'Mobile navigation' })
    await expect(nav).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Researchers' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(nav).toBeHidden()
  })
})

test('admin login page is reachable', async ({ page }) => {
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin\/login/)
  await expect(page.locator('input[type="email"]')).toBeVisible({ timeout: 30_000 })
})
