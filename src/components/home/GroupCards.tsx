import { ArrowUpRight, UserRound } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { BlurFade } from '@/components/ui/BlurFade'
import { Link } from '@/i18n/navigation'
import type { Lab, Lecturer, Unit } from '@/payload-types'

type Props = { units: Unit[]; labs: Lab[]; lecturers: Lecturer[]; title?: string | null; subtitle?: string | null }

const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : (v as number | null | undefined))

/**
 * Typographic cards (no photos) built from CMS → Research groups and
 * Laboratories: code, name, head, number of active lecturers and labs.
 */
export async function GroupCards({ units, labs, lecturers, title, subtitle }: Props) {
  if (!units.length) return null
  const t = await getTranslations()
  const cols = units.length >= 3 ? 'md:grid-cols-3' : units.length === 2 ? 'md:grid-cols-2' : ''

  return (
    <section aria-labelledby="groups-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="groups-title" title={title || t('home.groups.title')} subtitle={subtitle || t('home.groups.subtitle')} />

        <ul className={`mt-12 grid gap-5 ${cols}`}>
          {units.map((u, i) => {
            const count = lecturers.filter((l) => idOf(l.unit) === u.id).length
            const unitLabs = labs.filter((l) => idOf(l.unit) === u.id)
            const head = u.head && typeof u.head === 'object' ? (u.head as Lecturer).name : null
            return (
              <li key={u.id}>
                <BlurFade delay={0.1 * i} className="h-full">
                  <Link
                    href={{ pathname: '/groups/[slug]', params: { slug: u.slug } }}
                    className="group border-line bg-paper hover:border-brand/40 relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(122,15,25,0.35)] sm:p-8"
                  >
                    {/* maroon → gold bar that widens on hover */}
                    <span
                      aria-hidden
                      className="from-brand to-gold absolute top-0 left-0 h-1.5 w-1/3 bg-gradient-to-r transition-[width] duration-500 ease-out group-hover:w-full"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <p className="font-display text-brand text-5xl leading-none">{u.code}</p>
                      <span
                        aria-hidden
                        className="border-line group-hover:bg-brand group-hover:border-brand grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300 group-hover:rotate-45 group-hover:text-white"
                      >
                        <ArrowUpRight className="size-5" />
                      </span>
                    </div>
                    <p className="mt-4 text-lg leading-snug font-semibold text-balance">{u.name}</p>
                    {u.description ? <p className="text-slate mt-2 leading-relaxed">{u.description}</p> : null}

                    <dl className="border-line mt-6 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 border-t pt-5 text-sm">
                      {head ? (
                        <>
                          <dt className="text-gold-text flex items-center gap-1.5 font-semibold">
                            <UserRound className="size-4" aria-hidden />
                            {t('home.groups.head')}
                          </dt>
                          <dd>{head}</dd>
                        </>
                      ) : null}
                      <dt className="text-gold-text font-semibold">{t('home.groups.members')}</dt>
                      <dd>{t('home.groups.memberCount', { count })}</dd>
                    </dl>

                    {unitLabs.length ? (
                      <div className="relative mt-auto pt-6">
                        <p className="text-slate text-xs font-semibold">{t('home.groups.labs')}</p>
                        <ul className="mt-2.5 space-y-1.5 text-[15px]">
                          {unitLabs.map((lab) => (
                            <li key={lab.id} className="flex items-center gap-2.5">
                              <span aria-hidden className="bg-gold size-1.5 shrink-0 rotate-45 rounded-[1px]" />
                              {lab.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </Link>
                </BlurFade>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
