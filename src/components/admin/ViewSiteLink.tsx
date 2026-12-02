import { ExternalLink } from 'lucide-react'

/** "Lihat situs" link at the bottom of the CMS navigation. */
export function ViewSiteLink() {
  return (
    <a className="ceis-viewsite" href="/id" target="_blank" rel="noreferrer">
      <ExternalLink size={15} aria-hidden /> Lihat situs
    </a>
  )
}
