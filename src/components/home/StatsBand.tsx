import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'

import { StatCell } from './StatCell'
import { StatsSpotlight } from './StatsSpotlight'

/** Figures are edited in CMS → Site settings → Figures (manual or counted automatically). */
export async function StatsBand({ stats }: { stats: { value: number; label: string }[] }) {
  if (!stats.length) return null
  const t = await getTranslations('home.stats')
  const cols = stats.length === 4 ? 'lg:grid-cols-4' : stats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'

  return (
    <StatsSpotlight aria-labelledby="stats-title" className="bg-brand dark:bg-brand-deep relative overflow-hidden text-white">
      <h2 id="stats-title" className="sr-only">
        {t('title')}
      </h2>
      {/* gold hairlines frame the band; faint hatching gives it texture without an image */}
      <div aria-hidden className="via-gold absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent" />
      <div aria-hidden className="via-gold absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent to-transparent" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_14px)]"
      />
      <Container className={`stats-cells relative grid grid-cols-2 gap-y-6 py-8 sm:py-10 ${cols}`}>
        {stats.map((s, i) => (
          <StatCell key={`${s.label}-${i}`} value={s.value} label={s.label} delay={0.1 * i} divider={i > 0} />
        ))}
      </Container>
    </StatsSpotlight>
  )
}
