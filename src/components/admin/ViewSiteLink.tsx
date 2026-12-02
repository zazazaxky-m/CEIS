import type { ServerProps } from 'payload'

/** "View website" link at the bottom of the CMS navigation. */
export function ViewSiteLink({ i18n }: ServerProps) {
  const id = i18n?.language !== 'en'
  return (
    <a className="ceis-viewsite" href={id ? '/id' : '/en'} target="_blank" rel="noreferrer">
      <span aria-hidden>↗</span> {id ? 'Lihat situs' : 'View website'}
    </a>
  )
}
