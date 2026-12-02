import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { NumberTicker } from '@/components/ui/NumberTicker'
import { LEGACY_LECTURERS } from '@/content/legacy'

/**
 * Figures are counted from real data: the lecturer list and the group/lab
 * pages of the old site, and its "Pengabdian Masyarakat" category (44 posts).
 * From M2 they come from the database.
 */
const OUTREACH_POSTS = 44
const LAB_COUNT = 9

export async function StatsBand() {
  const t = await getTranslations('home.stats')
  const stats = [
    { value: LEGACY_LECTURERS.length, label: t('lecturers') },
    { value: 3, label: t('groups') },
    { value: LAB_COUNT, label: t('labs') },
    { value: OUTREACH_POSTS, label: t('outreach') },
  ]

  return (
    <section aria-labelledby="stats-title" className="bg-red relative overflow-hidden text-white">
      <h2 id="stats-title" className="sr-only">
        {t('title')}
      </h2>
      {/* faint diagonal hatching gives the band texture without an image */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_14px)]"
      />
      <Container className="relative grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="border-white/25 px-2 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
            <NumberTicker
              value={s.value}
              delay={0.1 * i}
              className="font-display text-5xl leading-none sm:text-6xl"
            />
            <p className="mt-2 text-[15px] text-white/85">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  )
}
