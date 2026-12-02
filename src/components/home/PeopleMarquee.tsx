import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { RESEARCH_GROUPS } from '@/components/layout/nav'
import { MoreLink, SectionHeading } from '@/components/layout/SectionHeading'
import { Marquee } from '@/components/ui/Marquee'
import { LEGACY_LECTURERS, type LegacyLecturer } from '@/content/legacy'
import { Link } from '@/i18n/navigation'

const groupColor = Object.fromEntries(RESEARCH_GROUPS.map((g) => [g.code, g.color]))

function Person({ p }: { p: LegacyLecturer }) {
  return (
    <figure className="group/person w-[11.5rem] shrink-0 sm:w-[13rem]">
      <div className="bg-paper relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image
          src={p.photo}
          alt={p.name}
          fill
          sizes="208px"
          className="object-cover object-top grayscale-[35%] transition duration-500 group-hover/person:scale-[1.04] group-hover/person:grayscale-0"
        />
        <span
          className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#17171a] backdrop-blur"
        >
          <span aria-hidden className="mr-1.5 inline-block size-2 rounded-full align-middle" style={{ background: groupColor[p.group] }} />
          {p.group}
        </span>
      </div>
      <figcaption className="mt-3 px-0.5">
        <p className="line-clamp-2 text-[14.5px] leading-snug font-semibold">{p.name}</p>
        {p.expertise ? <p className="text-slate mt-1 line-clamp-2 text-[13px] leading-snug">{p.expertise}</p> : null}
      </figcaption>
    </figure>
  )
}

export async function PeopleMarquee() {
  const t = await getTranslations('home.people')
  // Interleave the three groups so each row mixes ASIC / REAEE / EDES, then
  // split into two rows that move in opposite directions.
  const byGroup = RESEARCH_GROUPS.map((g) => LEGACY_LECTURERS.filter((p) => p.group === g.code))
  const mixed: LegacyLecturer[] = []
  for (let i = 0; mixed.length < LEGACY_LECTURERS.length; i++) {
    for (const list of byGroup) if (list[i]) mixed.push(list[i])
  }
  const rowA = mixed.filter((_, i) => i % 2 === 0)
  const rowB = mixed.filter((_, i) => i % 2 === 1)

  return (
    <section aria-labelledby="people-title" className="bg-mist overflow-hidden py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="people-title"
          title={t('title')}
          subtitle={t('subtitle', { count: LEGACY_LECTURERS.length })}
          action={
            <Link href="/researchers">
              <MoreLink>{t('cta')}</MoreLink>
            </Link>
          }
        />
      </Container>

      <div className="mt-12 space-y-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <Marquee pauseOnHover className="[--duration:90s] [--gap:1.25rem]">
          {rowA.map((p) => (
            <Person key={p.code} p={p} />
          ))}
        </Marquee>
        <Marquee pauseOnHover reverse className="[--duration:100s] [--gap:1.25rem]">
          {rowB.map((p) => (
            <Person key={p.code} p={p} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
