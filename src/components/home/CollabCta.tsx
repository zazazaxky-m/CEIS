import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { BlurFade } from '@/components/ui/BlurFade'
import { Link } from '@/i18n/navigation'
import { mediaPosition, mediaSrc } from '@/lib/media'
import type { SiteSetting } from '@/payload-types'

/** Texts and background photo come from CMS → Site settings → Home sections. */
export async function CollabCta({ cta }: { cta: SiteSetting['cta'] | undefined }) {
  const t = await getTranslations('home.cta')
  const image = mediaSrc(cta?.image)

  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <BlurFade>
          <div className="bg-brand-deep relative isolate overflow-hidden rounded-3xl px-7 py-12 text-white sm:px-12 sm:py-16">
            {image ? (
              <Image
                src={image}
                alt=""
                fill
                sizes="1200px"
                className="-z-20 object-cover opacity-35 mix-blend-luminosity"
                style={{ objectPosition: mediaPosition(cta?.image) ?? '50% 45%' }}
              />
            ) : null}
            <div aria-hidden className="from-brand-deep via-brand-deep/90 absolute inset-0 -z-10 bg-gradient-to-r to-transparent" />
            <div className="max-w-xl">
              <span aria-hidden className="bg-gold mb-5 block h-[3px] w-10 rounded-full" />
              <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">{cta?.title || t('title')}</h2>
              <p className="mt-4 text-lg text-white/85">{cta?.body || t('body')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="text-brand-deep inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
                >
                  {cta?.primaryLabel || t('button')}
                </Link>
                <Link
                  href="/researchers"
                  className="border-gold-light/70 text-gold-light hover:bg-gold-light inline-flex h-12 items-center rounded-full border px-6 text-[15px] font-semibold transition-colors hover:text-[#2a0a0f]"
                >
                  {cta?.secondaryLabel || t('secondary')}
                </Link>
              </div>
            </div>
          </div>
        </BlurFade>
      </Container>
    </section>
  )
}
