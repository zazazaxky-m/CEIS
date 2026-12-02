import type { Metadata } from 'next'
import { Newsreader, Plus_Jakarta_Sans } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { routing } from '@/i18n/routing'
import { getUnits, themeCss } from '@/lib/content'
import { getSiteSettings } from '@/lib/site'
import '@/styles/globals.css'

// Plus Jakarta Sans (by Indonesian foundry Tokotype) for text, Newsreader for headlines.
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-jakarta', display: 'swap' })
const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

type Props = { children: ReactNode; params: Promise<{ locale: string }> }

// No pages are prerendered at build time, so `next build` never needs the
// database. Each page renders on its first request and is then cached until a
// CMS publish or sync revalidates its tags.
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: { default: t('defaultTitle'), template: t('titleTemplate') },
    description: t('description'),
    openGraph: {
      siteName: t('siteName'),
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      type: 'website',
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const [t, settings, units] = await Promise.all([getTranslations('a11y'), getSiteSettings(locale), getUnits(locale)])
  // colours chosen in CMS → Site settings → Theme (validated #rrggbb only)
  const theme = themeCss(settings?.theme)

  return (
    <html lang={locale} suppressHydrationWarning className={`${jakarta.variable} ${newsreader.variable}`}>
      {theme ? (
        <head>
          <style id="cms-theme">{theme}</style>
        </head>
      ) : null}
      <body className="flex min-h-dvh flex-col antialiased">
        <NextIntlClientProvider>
          <ThemeProvider>
            <a
              href="#main"
              className="bg-brand sr-only z-[60] rounded-md px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              {t('skipToContent')}
            </a>
            <SiteHeader settings={settings} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter settings={settings} units={units} />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
