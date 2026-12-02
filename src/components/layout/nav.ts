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

export type GroupCode = 'ASIC' | 'REAEE' | 'EDES'

/**
 * Research groups as listed on the old CEIS site (group pages 5680/5682/5684).
 * Static until the `units` / `labs` collections arrive in M1.
 */
export const RESEARCH_GROUPS: ReadonlyArray<{
  code: GroupCode
  slug: string
  color: string
  head: string
  photo: string
  photoPosition?: string
  labs: readonly string[]
}> = [
  {
    code: 'ASIC',
    slug: 'asic',
    color: 'var(--g-asic)',
    head: 'Erwin Susanto, S.T., M.T., Ph.D.',
    photo: '/legacy/group-asic-robotkit.jpg',
    photoPosition: '38% 50%',
    labs: ['INACOS', 'EIRRG (Robotika)', 'ELITIA & IoT', 'Engineering Service Community'],
  },
  {
    code: 'REAEE',
    slug: 'reaee',
    color: 'var(--g-reaee)',
    head: 'Husneni Mukhtar, S.Si., M.T., Ph.D.',
    photo: '/legacy/group-reaee.jpg',
    photoPosition: '45% 88%',
    labs: ['Renewable Energy & Smart Grid', 'BioSPIN', 'Mikroprosesor & Antarmuka', 'Teknik Digital'],
  },
  {
    code: 'EDES',
    slug: 'edes',
    color: 'var(--g-edes)',
    head: 'Dr. Rizki Ardianto Priramadhi, S.T., M.T.',
    photo: '/legacy/group-edes.png',
    photoPosition: '50% 40%',
    labs: ['Electronic Design'],
  },
]
