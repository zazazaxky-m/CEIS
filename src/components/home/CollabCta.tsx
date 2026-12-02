import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { BlurFade } from '@/components/ui/BlurFade'
import { Link } from '@/i18n/navigation'

export async function CollabCta() {
  const t = await getTranslations('home.cta')

  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <BlurFade>
          <div className="bg-red-deep relative isolate overflow-hidden rounded-3xl px-7 py-12 text-white sm:px-12 sm:py-16">
            <Image
              src="/legacy/extra-robotkit-2.jpg"
              alt=""
              fill
              sizes="1200px"
              className="-z-20 object-cover opacity-35 mix-blend-luminosity"
              style={{ objectPosition: '50% 45%' }}
            />
            <div aria-hidden className="from-red-deep via-red-deep/90 absolute inset-0 -z-10 bg-gradient-to-r to-transparent" />
            <div className="max-w-xl">
              <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">{t('title')}</h2>
              <p className="mt-4 text-lg text-white/85">{t('body')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="text-red-deep inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
                >
                  {t('button')}
                </Link>
                <Link
                  href="/researchers"
                  className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-[15px] font-semibold transition-colors hover:bg-white/10"
                >
                  {t('secondary')}
                </Link>
              </div>
            </div>
          </div>
        </BlurFade>
      </Container>
    </section>
  )
}
