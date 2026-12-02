import { defineRouting } from 'next-intl/routing'

/**
 * Internal (folder) paths are English; each locale gets its own public path.
 * Content slugs from the CMS are localized separately (M1).
 */
export const routing = defineRouting({
  locales: ['id', 'en'],
  defaultLocale: 'id',
  localePrefix: 'always',
  // hreflang is built per page in generateMetadata, because CMS slugs differ per locale
  alternateLinks: false,
  pathnames: {
    '/': '/',
    '/researchers': { id: '/peneliti', en: '/researchers' },
    '/researchers/[slug]': { id: '/peneliti/[slug]', en: '/researchers/[slug]' },
    '/publications': { id: '/publikasi', en: '/publications' },
    '/research': { id: '/riset', en: '/research' },
    '/groups/[slug]': { id: '/kelompok-riset/[slug]', en: '/research-groups/[slug]' },
    '/labs': { id: '/laboratorium', en: '/labs' },
    '/labs/[slug]': { id: '/laboratorium/[slug]', en: '/labs/[slug]' },
    '/dashboard': { id: '/dasbor-riset', en: '/research-dashboard' },
    '/news': { id: '/berita', en: '/news' },
    '/news/[slug]': { id: '/berita/[slug]', en: '/news/[slug]' },
    '/events': { id: '/agenda', en: '/events' },
    '/events/[slug]': { id: '/agenda/[slug]', en: '/events/[slug]' },
    '/achievements': { id: '/capaian', en: '/achievements' },
    '/achievements/[kind]': { id: '/capaian/[kind]', en: '/achievements/[kind]' },
    '/community-service': { id: '/pengabdian-masyarakat', en: '/community-service' },
    '/community-service/[slug]': { id: '/pengabdian-masyarakat/[slug]', en: '/community-service/[slug]' },
    '/downloads': { id: '/unduhan', en: '/downloads' },
    '/search': { id: '/cari', en: '/search' },
    '/contact': { id: '/kontak', en: '/contact' },
    '/about': { id: '/tentang', en: '/about' },
  },
})

export type Locale = (typeof routing.locales)[number]
export type AppPathname = keyof typeof routing.pathnames
