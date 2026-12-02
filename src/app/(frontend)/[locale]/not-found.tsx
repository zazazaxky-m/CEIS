import { getTranslations } from 'next-intl/server'

import { Container } from '@/components/layout/Container'
import { Link } from '@/i18n/navigation'

export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <Container className="py-24 sm:py-32">
      <p className="font-display text-brand text-[6rem] leading-none sm:text-[8rem]">{t('label')}</p>
      <h1 className="font-display mt-4 text-4xl leading-[1.05] sm:text-5xl">{t('title')}</h1>
      <p className="text-slate mt-4 max-w-[46ch] text-lg">{t('body')}</p>
      <Link
        href="/"
        className="bg-brand hover:bg-brand-deep mt-8 inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-white transition-colors"
      >
        {t('home')}
      </Link>
    </Container>
  )
}
