import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import type { Locale } from '@/i18n/routing'
import type { Site, SiteSetting } from '@/payload-types'

/** The KK site (tenant) this app instance serves. */
export const SITE_SLUG = process.env.SITE_SLUG || 'ceis'

export const getPayloadClient = () => getPayload({ config })

/**
 * Cache in production (invalidated by tags on CMS publish / sync); in
 * development always read fresh so seeds and edits show up immediately.
 */
export const cached = <T>(fn: () => Promise<T>, key: string[], tags: string[]) =>
  process.env.NODE_ENV === 'development' ? fn : unstable_cache(fn, key, { tags, revalidate: 86400 })

async function fetchSite(): Promise<Site | null> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'sites',
    where: { slug: { equals: SITE_SLUG } },
    limit: 1,
    depth: 0,
  })
  return res.docs[0] ?? null
}

export const getSite = cached(fetchSite, ['site', SITE_SLUG], [`site:${SITE_SLUG}`])

/** Locale is passed explicitly: request-scoped APIs are not allowed inside unstable_cache. */
export const getSiteSettings = (locale: Locale) =>
  cached(
    async (): Promise<SiteSetting | null> => {
      const site = await getSite()
      if (!site) return null
      const payload = await getPayloadClient()
      const res = await payload.find({
        collection: 'site-settings',
        where: { tenant: { equals: site.id } },
        locale,
        limit: 1,
        depth: 1,
      })
      return res.docs[0] ?? null
    },
    ['site-settings', SITE_SLUG, locale],
    ['site-settings', 'home', `site:${SITE_SLUG}`],
  )()
