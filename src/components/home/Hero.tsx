import { Search } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { BlurFade } from '@/components/ui/BlurFade'
import { getPathname, Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import type { SiteSetting } from '@/payload-types'

import { HeroSlideshow, type Slide } from './HeroSlideshow'

type Props = { locale: Locale; home: SiteSetting['home'] | undefined }

export async function Hero({ locale, home }: Props) {
  const t = await getTranslations('home.hero')
  const suggestions = t.raw('suggestionItems') as string[]

  // Interim photos from the old CEIS site; replaced by CMS media in M1.
  const slides: Slide[] = [
    { src: '/legacy/hero-lab-elitia.jpg', caption: t('slides.lab'), position: '50% 35%' },
    { src: '/legacy/hero-iot-workshop.jpg', caption: t('slides.iot'), position: '50% 40%' },
    { src: '/legacy/hero-campus.jpg', caption: t('slides.campus'), position: '60% 50%' },
  ]

  return (
    <HeroSlideshow
      slides={slides}
      labels={{ pause: t('pause'), play: t('play'), goTo: slides.map((_, i) => t('goTo', { n: i + 1 })) }}
    >
      <Container className="pt-32 pb-24 sm:pb-28">
        <div className="max-w-3xl">
          {home?.heroEyebrow ? (
            <BlurFade inView={false} delay={0.05}>
              <p className="flex items-center gap-3 text-[15px] text-white/85">
                <span aria-hidden className="bg-gold h-[3px] w-8 rounded-full" />
                {home.heroEyebrow}
              </p>
            </BlurFade>
          ) : null}
          <BlurFade inView={false} delay={0.15}>
            <h1 className="font-display mt-5 text-[2.9rem] leading-[1.02] text-balance sm:text-6xl lg:text-[5.25rem]">
              {home?.heroHeadline}
            </h1>
          </BlurFade>
          {home?.heroSubheadline ? (
            <BlurFade inView={false} delay={0.28}>
              <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-white/85 sm:text-xl">{home.heroSubheadline}</p>
            </BlurFade>
          ) : null}

          <BlurFade inView={false} delay={0.4}>
            <form
              role="search"
              action={getPathname({ href: '/search', locale })}
              method="get"
              className="mt-9 flex max-w-[40rem] items-center gap-2 rounded-2xl bg-white p-2 text-[#17171a] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
            >
              <label htmlFor="hero-search" className="sr-only">
                {t('searchLabel')}
              </label>
              <Search className="ml-3 size-5 shrink-0 text-[#5b5f68]" aria-hidden />
              <input
                id="hero-search"
                name="q"
                type="search"
                autoComplete="off"
                placeholder={t('searchPlaceholder')}
                className="h-12 min-w-0 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-[#5b5f68]"
              />
              <button
                type="submit"
                className="bg-brand hover:bg-brand-deep h-12 shrink-0 rounded-xl px-6 text-[15px] font-semibold text-white transition-colors"
              >
                {t('searchButton')}
              </button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/80">
              <span>{t('suggestions')}:</span>
              {suggestions.map((s) => (
                <Link
                  key={s}
                  href={{ pathname: '/search', query: { q: s } }}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-sm transition-colors hover:border-gold-light hover:bg-white/20"
                >
                  {s}
                </Link>
              ))}
            </div>
          </BlurFade>
        </div>
      </Container>
    </HeroSlideshow>
  )
}
