import type { Metadata } from 'next'

import { getPathname } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'

type Href = Parameters<typeof getPathname>[0]['href']

/**
 * Canonical + hreflang alternates for a route whose path is known for every
 * locale (static routes). CMS documents with per-locale slugs build their own
 * map in M1.
 */
export function localeAlternates(href: Href, locale: Locale): Metadata['alternates'] {
  const languages: Record<string, string> = {}
  for (const l of routing.locales) {
    languages[l] = getPathname({ href, locale: l })
  }
  languages['x-default'] = languages[routing.defaultLocale]
  return {
    canonical: languages[locale],
    languages,
  }
}
