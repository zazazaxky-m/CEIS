import type { CollectionConfig } from 'payload'

import { anyone, isAdmin } from '@/access/roles'
import { revalidateAfterChange } from '@/hooks/revalidate'

/**
 * Tenant collection. One document per KK website (CEIS first). The app
 * container picks its site through the SITE_SLUG environment variable.
 */
export const Sites: CollectionConfig = {
  slug: 'sites',
  labels: {
    singular: { id: 'Situs KK', en: 'KK site' },
    plural: { id: 'Situs KK', en: 'KK sites' },
  },
  admin: {
    useAsTitle: 'name',
    hideAPIURL: true,
    defaultColumns: ['name', 'slug', 'domains'],
    group: { id: 'Sistem', en: 'System' },
    description: {
      id: 'Daftar situs KK yang dilayani CMS ini. Hanya admin yang perlu mengubahnya.',
      en: 'The KK websites served by this CMS. Only admins need to change this.',
    },
  },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'name',
      label: { id: 'Nama', en: 'Name' },
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: { id: 'Dipakai di env SITE_SLUG, mis. "ceis".', en: 'Used by the SITE_SLUG env var, e.g. "ceis".' } },
    },
    {
      name: 'domains',
      label: { id: 'Domain', en: 'Domains' },
      type: 'text',
      hasMany: true,
    },
    {
      type: 'collapsible',
      label: { id: 'Sumber data riset', en: 'Research data sources' },
      fields: [
        {
          name: 'openalexInstitutionIds',
          label: { id: 'ID institusi OpenAlex', en: 'OpenAlex institution IDs' },
          type: 'text',
          hasMany: true,
          admin: { description: 'Telkom University = I862893732' },
        },
        {
          name: 'rorIds',
          label: 'ROR IDs',
          type: 'text',
          hasMany: true,
        },
      ],
    },
    {
      name: 'brand',
      type: 'group',
      fields: [
        {
          name: 'accentColor',
          label: { id: 'Warna aksen (hex)', en: 'Accent colour (hex)' },
          type: 'text',
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange((doc) => [`site:${String(doc.slug)}`])],
  },
}
