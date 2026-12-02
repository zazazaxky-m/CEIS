import type { Locale } from '@/i18n/routing'
import type { Lab, Lecturer, Post, SiteSetting, Unit } from '@/payload-types'

import { cached, getPayloadClient, getSite, SITE_SLUG } from './site'

/** Accent colour of a research group (chosen in the CMS) as a CSS value. */
export const UNIT_COLOR: Record<string, string> = {
  maroon: 'var(--brand)',
  gold: 'var(--gold)',
  slate: 'var(--g-edes)',
  teal: '#0f8b8d',
  navy: '#1f3a68',
}
export const unitColor = (u: Pick<Unit, 'color'> | null | undefined) => UNIT_COLOR[u?.color ?? 'maroon'] ?? UNIT_COLOR.maroon

export type HomeData = {
  posts: Post[]
  lecturers: Lecturer[]
  units: Unit[]
  labs: Lab[]
  counts: { lecturers: number; units: number; labs: number; posts: number }
}

/** Everything the home page shows, read from the CMS for the current site. */
export const getHomeData = (locale: Locale) =>
  cached(
    async (): Promise<HomeData> => {
      const empty: HomeData = { posts: [], lecturers: [], units: [], labs: [], counts: { lecturers: 0, units: 0, labs: 0, posts: 0 } }
      const site = await getSite()
      if (!site) return empty
      const payload = await getPayloadClient()
      const tenant = { tenant: { equals: site.id } }
      const published = { _status: { equals: 'published' } }

      const [posts, postCount, lecturers, units, labs] = await Promise.all([
        payload.find({ collection: 'posts', where: { and: [tenant, published] }, sort: '-publishedAt', limit: 5, locale, depth: 1 }),
        payload.count({ collection: 'posts', where: { and: [tenant, published] } }),
        payload.find({
          collection: 'lecturers',
          where: { and: [tenant, { status: { equals: 'active' } }] },
          sort: 'order',
          limit: 1000,
          locale,
          depth: 1,
        }),
        payload.find({ collection: 'units', where: tenant, sort: 'order', limit: 100, locale, depth: 1 }),
        payload.find({ collection: 'labs', where: tenant, sort: 'order', limit: 500, locale, depth: 0 }),
      ])

      return {
        posts: posts.docs,
        lecturers: lecturers.docs,
        units: units.docs,
        labs: labs.docs,
        counts: { lecturers: lecturers.totalDocs, units: units.totalDocs, labs: labs.totalDocs, posts: postCount.totalDocs },
      }
    },
    ['home', SITE_SLUG, locale],
    ['home', 'posts', 'lecturers', 'units', 'labs', `site:${SITE_SLUG}`],
  )()

/** Research groups only (footer on every page). */
export const getUnits = (locale: Locale) =>
  cached(
    async (): Promise<Unit[]> => {
      const site = await getSite()
      if (!site) return []
      const payload = await getPayloadClient()
      const res = await payload.find({ collection: 'units', where: { tenant: { equals: site.id } }, sort: 'order', limit: 100, locale, depth: 0 })
      return res.docs
    },
    ['units', SITE_SLUG, locale],
    ['units', 'home', `site:${SITE_SLUG}`],
  )()

/** Figures for the stats band: CMS rows, with automatic sources resolved. */
export function resolveStats(settings: SiteSetting | null, counts: HomeData['counts']) {
  return (settings?.stats ?? [])
    .map((s) => ({
      value: s.source === 'manual' ? (s.value ?? 0) : (counts[s.source as keyof typeof counts] ?? 0),
      label: s.label,
    }))
    .filter((s) => s.label)
}

/** Only accept #rrggbb (the value is written into a <style> tag). */
const HEX = /^#[0-9a-fA-F]{6}$/
export function themeCss(theme: SiteSetting['theme'] | undefined): string | null {
  const brand = theme?.brandColor && HEX.test(theme.brandColor) ? theme.brandColor : null
  const gold = theme?.accentColor && HEX.test(theme.accentColor) ? theme.accentColor : null
  if (!brand && !gold) return null
  const light: string[] = []
  const dark: string[] = []
  if (brand) {
    light.push(`--brand:${brand}`, `--brand-deep:color-mix(in oklab,${brand} 78%,black)`, `--brand-soft:color-mix(in oklab,${brand} 8%,white)`)
    dark.push(`--brand:color-mix(in oklab,${brand} 72%,white)`, `--brand-deep:color-mix(in oklab,${brand} 88%,black)`, `--brand-soft:color-mix(in oklab,${brand} 22%,#111113)`)
  }
  if (gold) {
    light.push(`--gold:${gold}`, `--gold-text:color-mix(in oklab,${gold} 58%,black)`, `--gold-light:color-mix(in oklab,${gold} 55%,white)`)
    dark.push(`--gold:color-mix(in oklab,${gold} 85%,white)`, `--gold-text:color-mix(in oklab,${gold} 65%,white)`, `--gold-light:color-mix(in oklab,${gold} 50%,white)`)
  }
  return `:root{${light.join(';')}}.dark{${dark.join(';')}}`
}
