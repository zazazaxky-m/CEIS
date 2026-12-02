import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '@/access/roles'
import { revalidateAfterChange } from '@/hooks/revalidate'

/**
 * Per-site settings. Payload globals are not tenant-aware, so this is a
 * collection marked `isGlobal` in the multi-tenant plugin (one doc per site).
 */
export const SiteSettings: CollectionConfig = {
  slug: 'site-settings',
  labels: {
    singular: { id: 'Pengaturan situs', en: 'Site settings' },
    plural: { id: 'Pengaturan situs', en: 'Site settings' },
  },
  admin: {
    useAsTitle: 'siteName',
    group: { id: 'Konten', en: 'Content' },
    description: {
      id: 'Teks beranda (judul hero), identitas situs, kontak, dan media sosial. Satu dokumen per situs KK.',
      en: 'Home page text (hero headline), site identity, contact and social media. One document per KK site.',
    },
  },
  access: {
    read: anyone,
    create: isAdmin,
    update: isStaff,
    delete: isAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { id: 'Identitas', en: 'Identity' },
          fields: [
            {
              name: 'siteName',
              label: { id: 'Nama situs', en: 'Site name' },
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'shortName',
              label: { id: 'Nama pendek', en: 'Short name' },
              type: 'text',
              required: true,
              admin: { description: { id: 'Mis. "KK CEIS"', en: 'E.g. "KK CEIS"' } },
            },
            {
              name: 'tagline',
              type: 'text',
              localized: true,
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
        {
          label: { id: 'Beranda', en: 'Home' },
          fields: [
            {
              name: 'home',
              type: 'group',
              fields: [
                { name: 'heroEyebrow', label: { id: 'Label kecil hero', en: 'Hero eyebrow' }, type: 'text', localized: true },
                { name: 'heroHeadline', label: { id: 'Judul hero', en: 'Hero headline' }, type: 'text', localized: true },
                { name: 'heroSubheadline', label: { id: 'Subjudul hero', en: 'Hero subheadline' }, type: 'textarea', localized: true },
              ],
            },
          ],
        },
        {
          label: { id: 'Kontak', en: 'Contact' },
          fields: [
            {
              name: 'contact',
              type: 'group',
              fields: [
                { name: 'address', label: { id: 'Alamat', en: 'Address' }, type: 'textarea', localized: true },
                { name: 'email', type: 'email' },
                { name: 'phone', label: { id: 'Telepon', en: 'Phone' }, type: 'text' },
                { name: 'mapsUrl', label: 'Google Maps URL', type: 'text' },
              ],
            },
            {
              name: 'socials',
              label: { id: 'Media sosial', en: 'Social media' },
              type: 'array',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  required: true,
                  options: ['instagram', 'youtube', 'linkedin', 'facebook', 'x', 'tiktok'].map((v) => ({
                    label: v,
                    value: v,
                  })),
                },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: { id: 'Lainnya', en: 'Other' },
          fields: [
            {
              name: 'dataNotice',
              label: { id: 'Catatan sumber data', en: 'Data source notice' },
              type: 'text',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['site-settings'])],
  },
}
