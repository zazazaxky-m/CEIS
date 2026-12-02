import { Search } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import type { SiteSetting } from '@/payload-types'

import { BrandMark } from './BrandMark'
import { Container } from './Container'
import { HeaderShell } from './HeaderShell'
import { LocaleSwitcher } from './LocaleSwitcher'
import { MobileNav } from './MobileNav'
import { NavLink } from './NavLink'
import { PRIMARY_NAV } from './nav'
import { ThemeToggle } from './ThemeToggle'

const iconButton =
  'inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-ink/5 group-data-[overlay=true]/header:hover:bg-white/15'

export async function SiteHeader({ settings }: { settings: SiteSetting | null }) {
  const t = await getTranslations()

  return (
    <HeaderShell>
      <Container className="flex h-16 items-center justify-between gap-6">
        <BrandMark shortName={settings?.shortName ?? t('meta.siteName')} />

        <nav aria-label={t('a11y.mainNav')} className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-7">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href} className="flex">
                <NavLink
                  href={item.href}
                  className="relative flex items-center text-[15px] font-medium opacity-80 transition-opacity hover:opacity-100"
                  activeClassName="opacity-100 after:bg-gold after:absolute after:inset-x-0 after:-bottom-px after:h-[3px]"
                >
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-0.5">
          <Link href="/search" className={iconButton} aria-label={t('a11y.search')} title={t('a11y.search')}>
            <Search className="size-[18px]" aria-hidden />
          </Link>
          <LocaleSwitcher className="hidden px-2 sm:flex" />
          <ThemeToggle className={iconButton} />
          <MobileNav buttonClassName={iconButton} />
        </div>
      </Container>
    </HeaderShell>
  )
}
