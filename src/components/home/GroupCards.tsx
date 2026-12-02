import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { RESEARCH_GROUPS } from '@/components/layout/nav'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { BlurFade } from '@/components/ui/BlurFade'
import { Link } from '@/i18n/navigation'

/** Static for M0; driven by the `units` and `labs` collections from M1. */
export async function GroupCards() {
  const t = await getTranslations()

  return (
    <section aria-labelledby="groups-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="groups-title" title={t('home.groups.title')} subtitle={t('home.groups.subtitle')} />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {RESEARCH_GROUPS.map((g, i) => (
            <li key={g.code}>
              <BlurFade delay={0.1 * i} className="h-full">
                <Link
                  href={{ pathname: '/groups/[slug]', params: { slug: g.slug } }}
                  className="group relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:p-7"
                >
                  <Image
                    src={g.photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    style={{ objectPosition: g.photoPosition }}
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ background: g.color }} />
                  <span
                    aria-hidden
                    className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#17171a]"
                  >
                    <ArrowUpRight className="size-5" />
                  </span>

                  <p className="font-display text-5xl leading-none">{g.code}</p>
                  <p className="mt-2 text-lg leading-snug font-semibold text-balance">{t(`groups.${g.code}.name`)}</p>
                  <p className="mt-2 text-sm text-white/75">
                    {t('home.groups.head')}: {g.head}
                  </p>

                  {/* labs: always visible on touch screens, revealed on hover with a pointer */}
                  <div className="grid transition-[grid-template-rows] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-4 text-xs font-semibold text-white/70">{t('home.groups.labs')}</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {g.labs.map((lab) => (
                          <li key={lab} className="rounded-full bg-white/15 px-2.5 py-1 text-xs backdrop-blur">
                            {lab}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>
              </BlurFade>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
