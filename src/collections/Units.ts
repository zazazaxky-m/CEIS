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
    hideAPIURL: true,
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
        {
          name: 'code',
          label: { id: 'Kode', en: 'Code' },
          type: 'text',
          required: true,
          admin: { width: '30%', placeholder: 'ASIC', components: { Cell: '/components/admin/cells#UnitCodeCell' } },
        },
        {
          name: 'name',
          label: { id: 'Nama lengkap', en: 'Full name' },
          type: 'text',
          required: true,
          localized: true,
          admin: { width: '70%', components: { Cell: '/components/admin/cells#TextCell' } },
        },
      ],
    },
    { name: 'description', label: { id: 'Deskripsi singkat', en: 'Short description' }, type: 'textarea', localized: true },
    {
      name: 'head',
      label: { id: 'Ketua', en: 'Head' },
      type: 'relationship',
      relationTo: 'lecturers',
      admin: {
        description: { id: 'Pilih dari daftar dosen.', en: 'Pick from the lecturer list.' },
        components: { Cell: '/components/admin/cells#RelationCell' },
      },
    },
    // sidebar
    {
      name: 'color',
      label: { id: 'Warna penanda', en: 'Accent colour' },
      type: 'select',
      defaultValue: 'maroon',
      options: UNIT_COLORS,
      admin: { position: 'sidebar' },
    },
    {
      name: 'order',
      label: { id: 'Urutan', en: 'Order' },
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: { id: 'Angka kecil tampil lebih dulu.', en: 'Lower numbers come first.' } },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      index: true,
      admin: { position: 'sidebar', description: { id: 'Untuk alamat halaman, mis. asic.', en: 'For page addresses, e.g. asic.' } },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['units', 'home'])],
    afterDelete: [revalidateAfterDelete(() => ['units', 'home'])],
  },
}
