import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { MoreLink, SectionHeading } from '@/components/layout/SectionHeading'
import { Marquee } from '@/components/ui/Marquee'
import { Link } from '@/i18n/navigation'
import { unitColor } from '@/lib/content'
import { mediaPosition, mediaSrc } from '@/lib/media'
import type { Lecturer, Unit } from '@/payload-types'

function Person({ p }: { p: Lecturer }) {
  const unit = p.unit && typeof p.unit === 'object' ? (p.unit as Unit) : null
  const src = mediaSrc(p.photo)
  return (
    <figure className="group/person w-[11.5rem] shrink-0 sm:w-[13rem]">
      <div className="bg-paper relative aspect-[4/5] overflow-hidden rounded-2xl">
        {src ? (
          <Image
            src={src}
            alt={p.name}
            fill
            sizes="208px"
            className="object-cover grayscale-[35%] transition duration-500 group-hover/person:scale-[1.04] group-hover/person:grayscale-0"
            style={{ objectPosition: mediaPosition(p.photo) ?? '50% 20%' }}
          />
        ) : (
          <span className="font-display text-brand/30 grid h-full place-items-center text-5xl">
            {p.name.replace(/^(Dr\.|Ir\.|Prof\.)\s*/g, '').charAt(0)}
          </span>
        )}
        {unit ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#17171a] backdrop-blur">
            <span aria-hidden className="mr-1.5 inline-block size-2 rounded-full align-middle" style={{ background: unitColor(unit) }} />
            {unit.code}
          </span>
        ) : null}
      </div>
      <figcaption className="mt-3 px-0.5">
        <p className="line-clamp-2 text-[14.5px] leading-snug font-semibold">{p.name}</p>
        {p.expertise ? <p className="text-slate mt-1 line-clamp-2 text-[13px] leading-snug">{p.expertise}</p> : null}
      </figcaption>
    </figure>
  )
}

type Props = { lecturers: Lecturer[]; units: Unit[]; title?: string | null; subtitle?: string | null }

/** Active lecturers from CMS → Lecturers, in two rows moving in opposite directions. */
export async function PeopleMarquee({ lecturers, units, title, subtitle }: Props) {
  if (!lecturers.length) return null
  const t = await getTranslations('home.people')

  // interleave the research groups so each row mixes them
  const byUnit = new Map<string, Lecturer[]>()
  for (const l of lecturers) {
    const key = l.unit && typeof l.unit === 'object' ? String(l.unit.id) : 'none'
    byUnit.set(key, [...(byUnit.get(key) ?? []), l])
  }
  const order = [...units.map((u) => String(u.id)), 'none']
  const lists = order.map((k) => byUnit.get(k) ?? [])
  const mixed: Lecturer[] = []
  for (let i = 0; mixed.length < lecturers.length; i++) for (const list of lists) if (list[i]) mixed.push(list[i])
  const rowA = mixed.filter((_, i) => i % 2 === 0)
  const rowB = mixed.filter((_, i) => i % 2 === 1)
  const count = lecturers.length

  return (
    <section aria-labelledby="people-title" className="bg-mist overflow-hidden py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="people-title"
          title={title || t('title')}
          subtitle={(subtitle || t('subtitle', { count })).replace('{count}', String(count))}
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
            <Person key={p.id} p={p} />
          ))}
        </Marquee>
        {rowB.length ? (
          <Marquee pauseOnHover reverse className="[--duration:100s] [--gap:1.25rem]">
            {rowB.map((p) => (
              <Person key={p.id} p={p} />
            ))}
          </Marquee>
        ) : null}
      </div>
    </section>
  )
}
