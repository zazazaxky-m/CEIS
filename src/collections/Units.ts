import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const UNIT_COLORS = [
  { value: 'maroon', label: { id: 'Maroon', en: 'Maroon' } },
  { value: 'gold', label: { id: 'Emas', en: 'Gold' } },
  { value: 'slate', label: { id: 'Biru batu', en: 'Slate blue' } },
  { value: 'teal', label: { id: 'Hijau toska', en: 'Teal' } },
  { value: 'navy', label: { id: 'Biru tua', en: 'Navy' } },
]

/** Research groups (Kelompok riset) of a KK, e.g. ASIC, REAEE, EDES. */
export const Units: CollectionConfig = {
  slug: 'units',
  labels: {
    singular: { id: 'Kelompok riset', en: 'Research group' },
    plural: { id: 'Kelompok riset', en: 'Research groups' },
  },
  admin: {
    useAsTitle: 'code',
    defaultColumns: ['code', 'name', 'head', 'order'],
    group: { id: 'Riset', en: 'Research' },
    description: {
      id: 'Kelompok riset yang tampil di beranda dan footer. Urutan tampil diatur lewat kolom Urutan (kecil tampil dulu).',
      en: 'Research groups shown on the home page and footer. Lower Order values are shown first.',
    },
  },
  defaultSort: 'order',
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'code', label: { id: 'Kode', en: 'Code' }, type: 'text', required: true, admin: { width: '30%', description: 'ASIC' } },
        { name: 'slug', type: 'text', required: true, index: true, admin: { width: '30%', description: { id: 'Untuk URL, mis. asic', en: 'For URLs, e.g. asic' } } },
        { name: 'order', label: { id: 'Urutan', en: 'Order' }, type: 'number', defaultValue: 0, admin: { width: '20%' } },
        {
          name: 'color',
          label: { id: 'Warna penanda', en: 'Accent colour' },
          type: 'select',
          defaultValue: 'maroon',
          options: UNIT_COLORS,
          admin: { width: '20%' },
        },
      ],
    },
    { name: 'name', label: { id: 'Nama lengkap', en: 'Full name' }, type: 'text', required: true, localized: true },
    { name: 'description', label: { id: 'Deskripsi singkat', en: 'Short description' }, type: 'textarea', localized: true },
    {
      name: 'head',
      label: { id: 'Ketua', en: 'Head' },
      type: 'relationship',
      relationTo: 'lecturers',
      admin: { description: { id: 'Pilih dari daftar dosen.', en: 'Pick from the lecturer list.' } },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['units', 'home'])],
    afterDelete: [revalidateAfterDelete(() => ['units', 'home'])],
  },
}
