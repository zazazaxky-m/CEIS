/**
 * Imports the starter content from the old CEIS site into the CMS.
 *   npm run import:legacy
 * `npm run seed` already does this; run it on its own to fill an existing
 * installation. Safe to repeat: existing content and CMS edits are kept.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { importLegacy } from './lib/importLegacy'

const payload = await getPayload({ config })
const slug = process.env.SITE_SLUG || 'ceis'
const site = await payload.find({ collection: 'sites', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
if (!site.docs[0]) {
  payload.logger.error(`Site "${slug}" not found. Run npm run seed first.`)
  process.exit(1)
}
await importLegacy(payload, site.docs[0].id)
process.exit(0)
