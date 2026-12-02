import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import type { SiteSetting } from '@/payload-types'

import { Container } from './Container'
import { PRIMARY_NAV, RESEARCH_GROUPS, SECONDARY_NAV } from './nav'

export async function SiteFooter({ settings }: { settings: SiteSetting | null }) {
  const t = await getTranslations()
  const year = new Date().getFullYear()
  const contact = settings?.contact
  const link = 'text-on-dark-muted hover:text-white transition-colors'

  return (
    <footer className="bg-maroon text-on-dark relative mt-auto">
      <div aria-hidden className="via-gold absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent to-transparent" />
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr] lg:gap-14">
        <div>
          <p className="font-display text-3xl leading-none text-white">{settings?.shortName ?? t('meta.siteName')}</p>
          <p className="text-on-dark-muted mt-4 max-w-[32ch] leading-relaxed">{settings?.siteName}</p>
          <p className="text-on-dark-muted/80 mt-1 text-sm">{settings?.tagline}</p>
        </div>

        <nav aria-label={t('footer.explore')}>
          <h2 className="text-gold-light text-sm font-bold">{t('footer.explore')}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-1">
            {[...PRIMARY_NAV, ...SECONDARY_NAV].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-gold-light text-sm font-bold">{t('footer.research')}</h2>
          <ul className="mt-4 space-y-4 text-[15px]">
            {RESEARCH_GROUPS.map((g) => (
              <li key={g.code} className="flex gap-3">
                <span aria-hidden className="bg-gold mt-1.5 size-2.5 shrink-0 rotate-45 rounded-[2px]" />
                <Link href={{ pathname: '/groups/[slug]', params: { slug: g.slug } }} className="group">
                  <span className="font-semibold text-white">{g.code}</span>
                  <span className="text-on-dark-muted block leading-snug transition-colors group-hover:text-white">
                    {t(`groups.${g.code}.name`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-gold-light text-sm font-bold">{t('footer.contact')}</h2>
          <address className="text-on-dark-muted mt-4 text-[15px] leading-relaxed not-italic">
            {contact?.address ? <p className="whitespace-pre-line">{contact.address}</p> : null}
            {contact?.email ? (
              <p className="mt-3">
                <a href={`mailto:${contact.email}`} className={link}>
                  {contact.email}
                </a>
              </p>
            ) : null}
            {contact?.phone ? <p className="mt-1">{contact.phone}</p> : null}
          </address>
        </div>
      </Container>

      <div className="border-maroon-line border-t">
        <Container className="text-on-dark-muted flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.rights', { year })}</p>
          {settings?.dataNotice ? <p>{settings.dataNotice}</p> : null}
          <a href="#top" className={link}>
            {t('footer.backToTop')}
          </a>
        </Container>
      </div>
    </footer>
  )
}
