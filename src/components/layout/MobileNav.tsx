'use client'

import { Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useId, useState } from 'react'

import { usePathname } from '@/i18n/navigation'

import { LocaleSwitcher } from './LocaleSwitcher'
import { NavLink } from './NavLink'
import { PRIMARY_NAV, SECONDARY_NAV } from './nav'

export function MobileNav({ buttonClassName }: { buttonClassName?: string }) {
  const pathname = usePathname()
  // Remember which page the menu was opened on: navigating elsewhere closes it
  // without an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null)
  const open = openedOn === pathname
  const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null)
  const t = useTranslations()
  const panelId = useId()

  // Close on Escape, and lock page scroll while open
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenedOn(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? t('a11y.closeMenu') : t('a11y.openMenu')}
        className={buttonClassName}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>

      {open ? (
        <nav
          id={panelId}
          aria-label={t('a11y.mobileNav')}
          className="bg-paper text-ink border-line fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t"
        >
          <ul className="px-5 pt-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href} className="border-line border-b">
                <NavLink href={item.href} className="font-display block py-4 text-[1.75rem] leading-none" activeClassName="text-brand">
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-x-4 px-5 py-5">
            {SECONDARY_NAV.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="text-slate block py-2 text-[15px]" activeClassName="text-brand">
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="border-line mx-5 border-t pt-3 pb-10">
            <LocaleSwitcher />
          </div>
        </nav>
      ) : null}
    </div>
  )
}
