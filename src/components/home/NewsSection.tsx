import Image from 'next/image'
import { getFormatter, getTranslations } from 'next-intl/server'

import { POST_CATEGORIES } from '@/collections/Posts'
import { Container } from '@/components/layout/Container'
import { MoreLink, SectionHeading } from '@/components/layout/SectionHeading'
import { BlurFade } from '@/components/ui/BlurFade'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { mediaPosition, mediaSrc } from '@/lib/media'
import type { Post } from '@/payload-types'

type Props = { locale: Locale; posts: Post[]; title?: string | null; subtitle?: string | null }

/**
 * The five latest published items from CMS → News. Until news pages exist,
 * a card opens the item's "full article link" (e.g. the old CEIS site).
 */
export async function NewsSection({ locale, posts, title, subtitle }: Props) {
  if (!posts.length) return null
  const t = await getTranslations('home.news')
  const format = await getFormatter()
  const [featured, ...rest] = posts
  const date = (p: Post) => format.dateTime(new Date(p.publishedAt), { day: 'numeric', month: 'long', year: 'numeric' })
  const category = (p: Post) => POST_CATEGORIES.find((c) => c.value === p.category)?.label[locale] ?? ''
  const lang = (p: Post) => (p.articleLanguage && p.articleLanguage !== locale ? p.articleLanguage : undefined)
  const href = (p: Post) => p.externalUrl || undefined
  const showLanguageNote = posts.some((p) => lang(p))

  return (
    <section aria-labelledby="news-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="news-title"
          title={title || t('title')}
          subtitle={subtitle || t('subtitle')}
          action={
            <Link href="/news">
              <MoreLink>{t('all')}</MoreLink>
            </Link>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <BlurFade className="lg:col-span-7">
            <a href={href(featured)} className="group block" lang={lang(featured)}>
              <div className="bg-mist relative aspect-[16/10] overflow-hidden rounded-2xl">
                {mediaSrc(featured.cover) ? (
                  <Image
                    src={mediaSrc(featured.cover)!}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={{ objectPosition: mediaPosition(featured.cover) }}
                  />
                ) : null}
                <span className="bg-brand absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-white">
                  {category(featured)}
                </span>
              </div>
              <p className="text-slate mt-5 text-sm">{date(featured)}</p>
              <h3 className="font-display group-hover:text-brand mt-2 text-[1.9rem] leading-[1.12] text-balance transition-colors sm:text-[2.2rem]">
                {featured.title}
              </h3>
              {featured.excerpt ? (
                <p className="text-slate mt-3 line-clamp-3 max-w-[60ch] leading-relaxed">{featured.excerpt}</p>
              ) : null}
            </a>
          </BlurFade>

          <ul className="divide-line flex flex-col divide-y lg:col-span-5">
            {rest.map((p, i) => (
              <li key={p.id}>
                <BlurFade delay={0.08 * (i + 1)}>
                  <a
                    href={href(p)}
                    className="group grid grid-cols-[7.5rem_1fr] gap-4 py-5 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-5"
                    lang={lang(p)}
                  >
                    <div className="bg-mist relative aspect-[4/3] overflow-hidden rounded-xl">
                      {mediaSrc(p.cover) ? (
                        <Image
                          src={mediaSrc(p.cover)!}
                          alt=""
                          fill
                          sizes="160px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          style={{ objectPosition: mediaPosition(p.cover) }}
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <p className="text-slate text-[13px]">{date(p)}</p>
                      <h3 className="group-hover:text-brand mt-1 line-clamp-3 font-semibold leading-snug transition-colors">
                        {p.title}
                      </h3>
                    </div>
                  </a>
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>
        {showLanguageNote ? <p className="text-slate mt-8 text-sm">{t('languageNote')}</p> : null}
      </Container>
    </section>
  )
}
