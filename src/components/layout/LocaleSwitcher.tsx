'use client'

import { useParams } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Fragment } from 'react'

import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { cn } from '@/lib/cn'

/**
 * Switches language while staying on the same page (translated route paths).
 * CMS documents with per-locale slugs get an explicit alternate map in M1.
 */
type Href = Parameters<typeof Link>[0]['href']

/**
 * The same page in another language. If the current URL matched a localized
 * route template whose params are missing (e.g. a 404 rendered by the
 * catch-all for a page that does not exist yet), fall back to the home page
 * instead of throwing.
 */
function alternateHref(pathname: string, params: Record<string, unknown>): Href {
  const needed = [...pathname.matchAll(/\[(?:\.\.\.)?([^\]]+)\]/g)].map((m) => m[1])
  if (needed.some((name) => params[name] === undefined)) return '/'
  // pathname is the internal route template; params fill its dynamic segments
  return { pathname, params } as Href
}

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale()
  const pathname = usePathname()
  const params = useParams()
  const t = useTranslations('language')
  const href = alternateHref(pathname, params)

  return (
    <div role="group" aria-label={t('label')} className={cn('flex items-center gap-1.5 text-[13px]', className)}>
      {routing.locales.map((l, i) => {
        const active = l === locale
        return (
          <Fragment key={l}>
            {i > 0 ? (
              <span aria-hidden className="opacity-40">
                /
              </span>
            ) : null}
            <Link
              href={href}
              locale={l}
              hrefLang={l}
              lang={l}
              aria-current={active ? 'true' : undefined}
              title={t(l)}
              className={cn(
                'py-2 font-bold tracking-wide transition-opacity',
                active ? 'opacity-100' : 'opacity-55 hover:opacity-100',
              )}
            >
              {l.toUpperCase()}
            </Link>
          </Fragment>
        )
      })}
    </div>
  )
}
