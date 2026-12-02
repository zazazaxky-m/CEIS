/**
 * Development seed. Idempotent: safe to run repeatedly.
 *   npm run seed
 *
 * Creates the CEIS site, a second demo site (proves multi-tenant isolation),
 * bilingual site settings for both, an admin account taken from
 * SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD in .env, and imports the starter
 * content from the old CEIS site into the CMS (scripts/lib/importLegacy.ts).
 *
 * Content that already exists is left alone, so running it again never
 * overwrites what editors changed in the CMS.
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { importLegacy } from './lib/importLegacy'

const context = { skipRevalidate: true }

type SiteSeed = {
  slug: string
  name: string
  domains: string[]
  settings: {
    shortName: string
    id: { siteName: string; tagline: string; heroEyebrow: string; heroHeadline: string; heroSubheadline: string; address: string; dataNotice: string }
    en: { siteName: string; tagline: string; heroEyebrow: string; heroHeadline: string; heroSubheadline: string; address: string; dataNotice: string }
    email?: string
  }
}

const SITES: SiteSeed[] = [
  {
    slug: 'ceis',
    name: 'KK CEIS — Control, Electronics and Intelligent Systems',
    domains: ['ceis.rg.telkomuniversity.ac.id', 'localhost:3000'],
    settings: {
      shortName: 'KK CEIS',
      id: {
        siteName: 'Kelompok Keahlian Control, Electronics and Intelligent Systems',
        tagline: 'Fakultas Teknik Elektro, Telkom University',
        heroEyebrow: 'Kelompok Keahlian di Fakultas Teknik Elektro, Telkom University',
        heroHeadline: 'Kendali, elektronika, dan sistem cerdas',
        heroSubheadline:
          'Cari dosen berdasarkan keahliannya, telusuri publikasi mereka, dan kenali laboratorium tempat riset ini dikerjakan.',
        address: 'Fakultas Teknik Elektro, Telkom University\nJl. Telekomunikasi No. 1, Bandung 40257',
        dataNotice: 'Data publikasi: OpenAlex (CC0), diperbarui mingguan.',
      },
      en: {
        siteName: 'Control, Electronics and Intelligent Systems Research Group',
        tagline: 'School of Electrical Engineering, Telkom University',
        heroEyebrow: 'A research group at the School of Electrical Engineering, Telkom University',
        heroHeadline: 'Control, electronics and intelligent systems',
        heroSubheadline:
          'Find lecturers by expertise, browse their publications and get to know the laboratories where the research happens.',
        address: 'School of Electrical Engineering, Telkom University\nJl. Telekomunikasi No. 1, Bandung 40257, Indonesia',
        dataNotice: 'Publication data: OpenAlex (CC0), updated weekly.',
      },
    },
  },
  {
    slug: 'kk-demo',
    name: 'KK Demo (multi-tenant test)',
    domains: ['localhost:3001'],
    settings: {
      shortName: 'KK Demo',
      id: {
        siteName: 'KK Demo',
        tagline: 'Situs uji multi-KK',
        heroEyebrow: 'KK Demo',
        heroHeadline: 'Situs demo untuk menguji isolasi antar-KK',
        heroSubheadline: 'Konten CEIS tidak boleh muncul di sini.',
        address: '-',
        dataNotice: '-',
      },
      en: {
        siteName: 'KK Demo',
        tagline: 'Multi-KK test site',
        heroEyebrow: 'KK Demo',
        heroHeadline: 'Demo site for testing isolation between KKs',
        heroSubheadline: 'CEIS content must never appear here.',
        address: '-',
        dataNotice: '-',
      },
    },
  },
]

async function upsertSite(payload: Payload, s: SiteSeed) {
  const existing = await payload.find({
    collection: 'sites',
    where: { slug: { equals: s.slug } },
    limit: 1,
    depth: 0,
  })
  const data = {
    name: s.name,
    slug: s.slug,
    domains: s.domains,
    openalexInstitutionIds: ['I862893732'],
    rorIds: ['0004wsx81'],
  }
  const site = existing.docs[0]
    ? await payload.update({ collection: 'sites', id: existing.docs[0].id, data, context })
    : await payload.create({ collection: 'sites', data, context })

  const settingsFor = (l: 'id' | 'en') => ({
    siteName: s.settings[l].siteName,
    shortName: s.settings.shortName,
    tagline: s.settings[l].tagline,
    home: {
      heroEyebrow: s.settings[l].heroEyebrow,
      heroHeadline: s.settings[l].heroHeadline,
      heroSubheadline: s.settings[l].heroSubheadline,
    },
    contact: { address: s.settings[l].address, email: s.settings.email },
    dataNotice: s.settings[l].dataNotice,
  })

  const existingSettings = await payload.find({
    collection: 'site-settings',
    where: { tenant: { equals: site.id } },
    limit: 1,
    depth: 0,
  })
  if (existingSettings.docs[0]) {
    payload.logger.info(`Site "${s.slug}" (#${site.id}) ready; its settings already exist and were kept`)
    return site
  }
  const settings = await payload.create({
    collection: 'site-settings',
    locale: 'id',
    data: { ...settingsFor('id'), tenant: site.id },
    context,
  })
  await payload.update({
    collection: 'site-settings',
    id: settings.id,
    locale: 'en',
    data: settingsFor('en'),
    context,
  })
  payload.logger.info(`Seeded site "${s.slug}" (#${site.id}) and its settings`)
  return site
}

async function upsertAdmin(payload: Payload) {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password || password === 'change-me') {
    throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env before seeding.')
  }
  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    await payload.update({
      collection: 'users',
      id: existing.docs[0].id,
      data: { password, role: 'admin' },
      context,
    })
  } else {
    await payload.create({
      collection: 'users',
      data: { email, password, name: 'Admin KK CEIS', role: 'admin' },
      context,
    })
  }
  payload.logger.info(`Admin account ready: ${email}`)
}

const payload = await getPayload({ config })
const created = new Map<string, Awaited<ReturnType<typeof upsertSite>>>()
for (const s of SITES) created.set(s.slug, await upsertSite(payload, s))
await upsertAdmin(payload)
// starter content (news, lecturers, groups, labs, home settings) for the main site
const main = created.get(process.env.SITE_SLUG || 'ceis')
if (main) await importLegacy(payload, main.id)
payload.logger.info('Seed finished.')
process.exit(0)
