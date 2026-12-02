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
    group: { id: 'Riset', en: 'Research' },
    listSearchableFields: ['name', 'code'],
    description: {
      id: 'Dosen aktif tampil di beranda (barisan wajah) dan dihitung di angka "Dosen peneliti". Pilih status Disembunyikan untuk menghilangkan dari situs.',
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
    },
    {
      type: 'row',
      fields: [
        { name: 'code', label: { id: 'Kode dosen', en: 'Lecturer code' }, type: 'text', index: true, admin: { width: '25%' } },
        {
          name: 'unit',
          label: { id: 'Kelompok riset', en: 'Research group' },
          type: 'relationship',
          relationTo: 'units',
          admin: { width: '35%' },
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'active',
          required: true,
          options: [
            { value: 'active', label: { id: 'Aktif', en: 'Active' } },
            { value: 'hidden', label: { id: 'Disembunyikan', en: 'Hidden' } },
          ],
          admin: { width: '20%' },
        },
        { name: 'order', label: { id: 'Urutan', en: 'Order' }, type: 'number', defaultValue: 0, admin: { width: '20%' } },
      ],
    },
    { name: 'photo', label: { id: 'Foto', en: 'Photo' }, type: 'upload', relationTo: 'media' },
    {
      name: 'expertise',
      label: { id: 'Bidang keahlian', en: 'Expertise' },
      type: 'text',
      localized: true,
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['lecturers', 'home'])],
    afterDelete: [revalidateAfterDelete(() => ['lecturers', 'home'])],
  },
}
