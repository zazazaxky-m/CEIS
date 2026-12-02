/**
 * Imports the starter content from the old CEIS site (src/content/legacy.ts)
 * into the CMS for one site. Idempotent and non-destructive: it only creates
 * what is missing and only fills settings that are still empty, so running it
 * again never overwrites edits made in the CMS.
 */
import { copyFileSync, existsSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import type { Payload } from 'payload'

import { LEGACY_GROUPS, LEGACY_HOME, LEGACY_LECTURERS, LEGACY_NEWS } from '../../src/content/legacy'

const context = { skipRevalidate: true }
type ID = number
type Bilingual = { id: string; en: string }

export async function importLegacy(payload: Payload, siteId: ID) {
  const log = (msg: string) => payload.logger.info(`[import] ${msg}`)
  const legacyDir = path.resolve(process.cwd(), 'public')
  const tmp = mkdtempSync(path.join(tmpdir(), 'ceis-import-'))
  const counts = { media: 0, units: 0, labs: 0, lecturers: 0, posts: 0 }

  /** Upload a public/legacy file once (dedup by a stable, prefixed filename). */
  async function media(publicPath: string, alt: Bilingual, focal?: readonly [number, number]): Promise<ID | null> {
    const src = path.join(legacyDir, publicPath)
    if (!existsSync(src)) {
      payload.logger.warn(`[import] missing ${publicPath} (run node scripts/fetch-legacy-assets.mjs) - skipped`)
      return null
    }
    const filename = `ceis-${publicPath.replace(/^\/legacy\//, '').replace(/[/\\]/g, '-')}`
    const found = await payload.find({
      collection: 'media',
      where: { and: [{ filename: { equals: filename } }, { tenant: { equals: siteId } }] },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) return found.docs[0].id
    const copy = path.join(tmp, filename)
    copyFileSync(src, copy)
    const doc = await payload.create({
      collection: 'media',
      locale: 'id',
      data: { alt: alt.id, tenant: siteId, ...(focal ? { focalX: focal[0], focalY: focal[1] } : {}) },
      filePath: copy,
      context,
    })
    await payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: alt.en }, context })
    counts.media++
    return doc.id
  }

  // ---------- research groups and labs ----------
  const unitIds = new Map<string, ID>()
  for (const [i, g] of LEGACY_GROUPS.entries()) {
    const found = await payload.find({
      collection: 'units',
      where: { and: [{ code: { equals: g.code } }, { tenant: { equals: siteId } }] },
      limit: 1,
      depth: 0,
    })
    let id = found.docs[0]?.id
    if (!id) {
      const doc = await payload.create({
        collection: 'units',
        locale: 'id',
        data: { code: g.code, slug: g.slug, order: i, color: g.color, name: g.name.id, description: g.description.id, tenant: siteId },
        context,
      })
      await payload.update({ collection: 'units', id: doc.id, locale: 'en', data: { name: g.name.en, description: g.description.en }, context })
      id = doc.id
      counts.units++
    }
    unitIds.set(g.code, id)

    for (const [j, lab] of g.labs.entries()) {
      const exists = await payload.find({
        collection: 'labs',
        where: { and: [{ name: { equals: lab } }, { unit: { equals: id } }] },
        limit: 1,
        depth: 0,
      })
      if (exists.docs[0]) continue
      await payload.create({ collection: 'labs', data: { name: lab, unit: id, order: j, tenant: siteId }, context })
      counts.labs++
    }
  }

  // ---------- lecturers ----------
  const lecturerIds = new Map<string, ID>()
  for (const [i, l] of LEGACY_LECTURERS.entries()) {
    const found = await payload.find({
      collection: 'lecturers',
      where: { and: [{ code: { equals: l.code } }, { tenant: { equals: siteId } }] },
      limit: 1,
      depth: 0,
    })
    if (found.docs[0]) {
      lecturerIds.set(l.code, found.docs[0].id)
      continue
    }
    const photo = await media(l.photo, { id: `Foto ${l.name}`, en: `Photo of ${l.name}` }, [50, 30])
    const doc = await payload.create({
      collection: 'lecturers',
      locale: 'id',
      data: {
        name: l.name,
        code: l.code,
        unit: unitIds.get(l.group),
        status: 'active',
        order: i,
        photo,
        expertise: l.expertise ?? undefined,
        tenant: siteId,
      },
      context,
    })
    lecturerIds.set(l.code, doc.id)
    counts.lecturers++
  }

  // heads of groups (only where still empty)
  for (const g of LEGACY_GROUPS) {
    const unitId = unitIds.get(g.code)
    const headId = lecturerIds.get(g.headCode)
    if (!unitId || !headId) continue
    const unit = await payload.findByID({ collection: 'units', id: unitId, depth: 0 })
    if (!unit.head) await payload.update({ collection: 'units', id: unitId, data: { head: headId }, context })
  }

  // ---------- news ----------
  for (const n of LEGACY_NEWS) {
    const found = await payload.find({
      collection: 'posts',
      where: { and: [{ externalUrl: { equals: n.url } }, { tenant: { equals: siteId } }] },
      limit: 1,
      depth: 0,
      draft: true,
    })
    if (found.docs[0]) continue
    const cover = await media(n.image, { id: n.title, en: n.title })
    const doc = await payload.create({
      collection: 'posts',
      locale: 'id',
      data: {
        title: n.title,
        excerpt: n.excerpt,
        publishedAt: new Date(`${n.date}T09:00:00+07:00`).toISOString(),
        category: 'community-service',
        articleLanguage: n.lang,
        cover,
        externalUrl: n.url,
        _status: 'published',
        tenant: siteId,
      },
      context,
    })
    if (n.lang === 'en') {
      await payload.update({ collection: 'posts', id: doc.id, locale: 'en', data: { title: n.title, excerpt: n.excerpt }, context })
    }
    counts.posts++
  }

  // ---------- site settings: fill only what is still empty ----------
  const settingsRes = await payload.find({
    collection: 'site-settings',
    where: { tenant: { equals: siteId } },
    locale: 'id',
    fallbackLocale: false,
    limit: 1,
    depth: 0,
  })
  const settings = settingsRes.docs[0]
  if (settings) {
    const H = LEGACY_HOME
    const filled: string[] = []
    const idData: Record<string, unknown> = {}

    if (!settings.home?.slides?.length) {
      const slides = []
      for (const s of H.slides) {
        const image = await media(s.image, s.alt, s.focal)
        if (image) slides.push({ image, caption: s.caption.id })
      }
      idData.home = { ...settings.home, slides, suggestions: settings.home?.suggestions }
      filled.push('slides')
    }
    if (!settings.home?.suggestions?.length) {
      idData.home = { ...(idData.home as object ?? settings.home), suggestions: H.suggestions.id.map((text) => ({ text })) }
      filled.push('suggestions')
    }
    if (!settings.stats?.length) {
      idData.stats = H.stats.map((s) => ({ source: s.source, value: 'value' in s ? s.value : undefined, label: s.label.id }))
      filled.push('stats')
    }
    const sections = settings.sections ?? {}
    if (!Object.values(sections).some(Boolean)) {
      idData.sections = Object.fromEntries(Object.entries(H.sections).map(([k, v]) => [k, v.id]))
      filled.push('sections')
    }
    if (!settings.cta?.title) {
      const image = await media(H.cta.image, H.cta.imageAlt)
      idData.cta = { title: H.cta.title.id, body: H.cta.body.id, primaryLabel: H.cta.primaryLabel.id, secondaryLabel: H.cta.secondaryLabel.id, image }
      filled.push('cta')
    }
    if (!settings.theme?.brandColor && !settings.theme?.accentColor) {
      idData.theme = { brandColor: '#9f1521', accentColor: '#c9a24a' }
      filled.push('theme')
    }

    if (filled.length) {
      const updated = await payload.update({ collection: 'site-settings', id: settings.id, locale: 'id', data: idData, context, depth: 0 })
      // English versions of the localized parts (array rows keep their ids)
      const enData: Record<string, unknown> = {}
      if (filled.includes('slides')) {
        enData.home = {
          ...(enData.home as object),
          slides: (updated.home?.slides ?? []).map((row, i) => ({ ...row, caption: H.slides[i]?.caption.en })),
        }
      }
      if (filled.includes('suggestions')) {
        enData.home = { ...(enData.home as object), suggestions: H.suggestions.en.map((text) => ({ text })) }
      }
      if (filled.includes('stats')) {
        enData.stats = (updated.stats ?? []).map((row, i) => ({ ...row, label: H.stats[i]?.label.en }))
      }
      if (filled.includes('sections')) {
        enData.sections = Object.fromEntries(Object.entries(H.sections).map(([k, v]) => [k, v.en]))
      }
      if (filled.includes('cta')) {
        enData.cta = { ...updated.cta, title: H.cta.title.en, body: H.cta.body.en, primaryLabel: H.cta.primaryLabel.en, secondaryLabel: H.cta.secondaryLabel.en }
      }
      if (Object.keys(enData).length) {
        if (enData.home) {
          const enDoc = await payload.findByID({ collection: 'site-settings', id: settings.id, locale: 'en', depth: 0 })
          enData.home = { ...enDoc.home, ...(enData.home as object) }
        }
        await payload.update({ collection: 'site-settings', id: settings.id, locale: 'en', data: enData, context })
      }
      log(`site settings filled: ${filled.join(', ')}`)
    }
  }

  log(
    `created ${counts.units} research groups, ${counts.labs} labs, ${counts.lecturers} lecturers, ` +
      `${counts.posts} news items, ${counts.media} media files`,
  )
}
