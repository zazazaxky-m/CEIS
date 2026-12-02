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
import { getHomeData, resolveStats } from '@/lib/content'
import { getSiteSettings } from '@/lib/site'
import { localeAlternates } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  return { alternates: localeAlternates('/', locale) }
}

/** Every section reads its content from the CMS; empty sections are left out. */
export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const [settings, data] = await Promise.all([getSiteSettings(locale), getHomeData(locale)])
  const sections = settings?.sections

  return (
    <>
      <Hero locale={locale} home={settings?.home} />
      <StatsBand stats={resolveStats(settings, data.counts)} />
      <NewsSection locale={locale} posts={data.posts} title={sections?.newsTitle} subtitle={sections?.newsSubtitle} />
      <PeopleMarquee lecturers={data.lecturers} units={data.units} title={sections?.peopleTitle} subtitle={sections?.peopleSubtitle} />
      <GroupCards units={data.units} labs={data.labs} lecturers={data.lecturers} title={sections?.groupsTitle} subtitle={sections?.groupsSubtitle} />
      <CollabCta cta={settings?.cta} />
    </>
  )
}
