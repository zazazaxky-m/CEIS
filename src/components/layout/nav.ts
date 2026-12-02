import type { AppPathname } from '@/i18n/routing'

/** Primary navigation. Becomes editable in the CMS (site-settings) in M1. */
export const PRIMARY_NAV = [
  { href: '/researchers', key: 'researchers' },
  { href: '/publications', key: 'publications' },
  { href: '/research', key: 'research' },
  { href: '/news', key: 'news' },
  { href: '/events', key: 'events' },
  { href: '/about', key: 'about' },
] as const satisfies ReadonlyArray<{ href: AppPathname; key: string }>

export const SECONDARY_NAV = [
  { href: '/achievements', key: 'achievements' },
  { href: '/community-service', key: 'communityService' },
  { href: '/dashboard', key: 'dashboard' },
  { href: '/downloads', key: 'downloads' },
  { href: '/contact', key: 'contact' },
] as const satisfies ReadonlyArray<{ href: AppPathname; key: string }>
