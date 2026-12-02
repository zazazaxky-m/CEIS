import path from 'path'
import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

const webp = { format: 'webp' as const, options: { quality: 80 } }

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: { id: 'Media', en: 'Media' },
    plural: { id: 'Media', en: 'Media' },
  },
  admin: {
    group: { id: 'Konten', en: 'Content' },
    hideAPIURL: true,
    defaultColumns: ['filename', 'alt', 'updatedAt'],
    description: {
      id: 'Foto dan gambar untuk situs. Selalu isi teks alternatif (deskripsi gambar) dalam dua bahasa.',
      en: 'Photos and images for the site. Always fill in the alt text in both languages.',
    },
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'alt',
      label: { id: 'Teks alternatif', en: 'Alt text' },
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'caption',
      label: { id: 'Keterangan', en: 'Caption' },
      type: 'text',
      localized: true,
    },
    {
      name: 'credit',
      label: { id: 'Kredit foto', en: 'Photo credit' },
      type: 'text',
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['home'])],
    afterDelete: [revalidateAfterDelete(() => ['home'])],
  },
  upload: {
    // <cwd>/media: ./media in development, /app/media (a volume) in Docker
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/*'],
    focalPoint: true,
    formatOptions: webp,
    imageSizes: [
      { name: 'thumb', width: 400, formatOptions: webp },
      { name: 'card', width: 800, formatOptions: webp },
      { name: 'hero', width: 1600, formatOptions: webp },
      { name: 'og', width: 1200, height: 630, position: 'centre', formatOptions: webp },
    ],
  },
}
