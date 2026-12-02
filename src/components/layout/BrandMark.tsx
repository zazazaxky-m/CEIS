import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'

/**
 * Wordmark until the official Tel-U / KK CEIS logo files arrive (then the
 * uploaded logo from site-settings replaces it).
 */
export async function BrandMark({ shortName }: { shortName: string }) {
  const t = await getTranslations()
  const code = shortName.replace(/^KK\s+/i, '')
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={t('a11y.home')}>
      <span
        aria-hidden
        className="bg-red grid size-9 place-items-center rounded-lg text-[10.5px] font-extrabold tracking-wide text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)]"
      >
        {code.slice(0, 4)}
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight">KK {code}</span>
        <span className="block text-xs opacity-70">{t('header.university')}</span>
      </span>
    </Link>
  )
}
