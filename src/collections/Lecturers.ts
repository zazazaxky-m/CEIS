import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

/**
 * Lecturers (dosen). Basic profile for the home page; research identifiers
 * (ORCID, OpenAlex, Scopus, SINTA) and self-editing by lecturers come in M2.
 */
export const Lecturers: CollectionConfig = {
  slug: 'lecturers',
  labels: {
    singular: { id: 'Dosen', en: 'Lecturer' },
    plural: { id: 'Dosen', en: 'Lecturers' },
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'unit', 'expertise', 'status'],
    hideAPIURL: true,
    group: { id: 'Riset', en: 'Research' },
    listSearchableFields: ['name', 'code'],
    description: {
      id: 'Dosen yang Tampil muncul di barisan wajah di beranda dan dihitung di angka "Dosen peneliti". Pilih Disembunyikan untuk menghilangkannya dari situs tanpa menghapus datanya.',
      en: 'Active lecturers appear on the home page and in the lecturer count. Set the status to Hidden to remove one from the site.',
    },
  },
  defaultSort: 'order',
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      name: 'name',
      label: { id: 'Nama lengkap dengan gelar', en: 'Full name with titles' },
      type: 'text',
      required: true,
      admin: { placeholder: 'Dr. Budi Santoso, S.T., M.T.', components: { Cell: '/components/admin/cells#PersonCell' } },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'unit',
          label: { id: 'Kelompok riset', en: 'Research group' },
          type: 'relationship',
          relationTo: 'units',
          admin: { width: '50%', components: { Cell: '/components/admin/cells#UnitCell' } },
        },
        {
          name: 'expertise',
          label: { id: 'Bidang keahlian', en: 'Expertise' },
          type: 'text',
          localized: true,
          admin: { width: '50%', placeholder: 'Sistem kendali, robotika', components: { Cell: '/components/admin/cells#TextCell' } },
        },
      ],
    },
    {
      name: 'photo',
      label: { id: 'Foto', en: 'Photo' },
      type: 'upload',
      relationTo: 'media',
      admin: { description: { id: 'Foto wajah, sebaiknya tegak (potret). Tampil bulat di beranda.', en: 'Head-and-shoulders photo, portrait orientation. Shown as a circle on the home page.' } },
    },
    // sidebar: how the lecturer appears on the site
    {
      name: 'status',
      label: { id: 'Tampil di situs', en: 'Shown on the site' },
      type: 'select',
      defaultValue: 'active',
      required: true,
      options: [
        { value: 'active', label: { id: 'Tampil', en: 'Shown' } },
        { value: 'hidden', label: { id: 'Disembunyikan', en: 'Hidden' } },
      ],
      admin: { position: 'sidebar', components: { Cell: '/components/admin/cells#StatusCell' } },
    },
    {
      name: 'code',
      label: { id: 'Kode dosen', en: 'Lecturer code' },
      type: 'text',
      index: true,
      admin: { position: 'sidebar', placeholder: 'BSO' },
    },
    {
      name: 'order',
      label: { id: 'Urutan', en: 'Order' },
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: { id: 'Angka kecil tampil lebih dulu.', en: 'Lower numbers come first.' } },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['lecturers', 'home'])],
    afterDelete: [revalidateAfterDelete(() => ['lecturers', 'home'])],
  },
}
