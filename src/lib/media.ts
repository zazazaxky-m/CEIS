import type { Media } from '@/payload-types'

type MaybeMedia = number | Media | null | undefined

/**
 * Site-relative URL of an uploaded file. Payload prefixes media URLs with
 * serverURL; stripping the origin keeps next/image on its local-patterns path.
 */
export function mediaSrc(m: MaybeMedia): string | null {
  if (!m || typeof m === 'number' || !m.url) return null
  return m.url.replace(/^https?:\/\/[^/]+/, '')
}

/** CSS object-position from the focal point set in the CMS. */
export function mediaPosition(m: MaybeMedia): string | undefined {
  if (!m || typeof m === 'number' || m.focalX == null || m.focalY == null) return undefined
  return `${m.focalX}% ${m.focalY}%`
}

export function mediaAlt(m: MaybeMedia): string {
  return m && typeof m !== 'number' ? (m.alt ?? '') : ''
}
