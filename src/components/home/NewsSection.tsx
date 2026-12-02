import Image from 'next/image'
import { getFormatter, getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { MoreLink, SectionHeading } from '@/components/layout/SectionHeading'
import { BlurFade } from '@/components/ui/BlurFade'
import { LEGACY_NEWS, type LegacyNews } from '@/content/legacy'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

/** Until news pages exist (M1), cards open the article on the old CEIS site. */
export async function NewsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home.news')
  const format = await getFormatter()
  const [featured, ...rest] = LEGACY_NEWS
  const list = rest.slice(0, 4)
  const date = (n: LegacyNews) => format.dateTime(new Date(n.date), { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <section aria-labelledby="news-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="news-title"
          title={t('title')}
          subtitle={t('subtitle')}
          action={
            <Link href="/news">
              <MoreLink>{t('all')}</MoreLink>
            </Link>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <BlurFade className="lg:col-span-7">
            <a href={featured.url} className="group block" lang={featured.lang === locale ? undefined : featured.lang}>
              <div className="bg-mist relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={featured.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 680px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="bg-brand absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-white">
                  {t('category')}
                </span>
              </div>
              <p className="text-slate mt-5 text-sm">{date(featured)}</p>
              <h3 className="font-display group-hover:text-brand mt-2 text-[1.9rem] leading-[1.12] text-balance transition-colors sm:text-[2.2rem]">
                {featured.title}
              </h3>
              <p className="text-slate mt-3 line-clamp-3 max-w-[60ch] leading-relaxed">{featured.excerpt}</p>
            </a>
          </BlurFade>

          <ul className="divide-line flex flex-col divide-y lg:col-span-5">
            {list.map((n, i) => (
              <li key={n.id}>
                <BlurFade delay={0.08 * (i + 1)}>
                  <a
                    href={n.url}
                    className="group grid grid-cols-[7.5rem_1fr] gap-4 py-5 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-5"
                    lang={n.lang === locale ? undefined : n.lang}
                  >
                    <div className="bg-mist relative aspect-[4/3] overflow-hidden rounded-xl">
                      <Image
                        src={n.image}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-slate text-[13px]">{date(n)}</p>
                      <h3 className="group-hover:text-brand mt-1 line-clamp-3 font-semibold leading-snug transition-colors">
                        {n.title}
                      </h3>
                    </div>
                  </a>
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-slate mt-8 text-sm">{t('languageNote')}</p>
      </Container>
    </section>
  )
}
