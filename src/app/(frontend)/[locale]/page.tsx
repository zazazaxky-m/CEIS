import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { CollabCta } from '@/components/home/CollabCta'
import { GroupCards } from '@/components/home/GroupCards'
import { Hero } from '@/components/home/Hero'
import { NewsSection } from '@/components/home/NewsSection'
import { PeopleMarquee } from '@/components/home/PeopleMarquee'
import { StatsBand } from '@/components/home/StatsBand'
import { routing } from '@/i18n/routing'
import { getSiteSettings } from '@/lib/site'
import { localeAlternates } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  return { alternates: localeAlternates('/', locale) }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const settings = await getSiteSettings(locale)

  return (
    <>
      <Hero locale={locale} home={settings?.home} />
      <StatsBand />
      <NewsSection locale={locale} />
      <PeopleMarquee />
      <GroupCards />
      <CollabCta />
    </>
  )
}
