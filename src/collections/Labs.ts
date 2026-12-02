import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

/** Laboratories, each belonging to one research group. */
export const Labs: CollectionConfig = {
  slug: 'labs',
  labels: {
    singular: { id: 'Laboratorium', en: 'Laboratory' },
    plural: { id: 'Laboratorium', en: 'Laboratories' },
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'unit', 'order'],
    hideAPIURL: true,
    group: { id: 'Riset', en: 'Research' },
    description: {
      id: 'Laboratorium tampil di kartu kelompok risetnya masing-masing.',
      en: 'Laboratories are listed on the card of their research group.',
    },
  },
  defaultSort: 'order',
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', label: { id: 'Nama', en: 'Name' }, type: 'text', required: true, admin: { width: '60%' } },
        {
          name: 'unit',
          label: { id: 'Kelompok riset', en: 'Research group' },
          type: 'relationship',
          relationTo: 'units',
          required: true,
          admin: { width: '40%', components: { Cell: '/components/admin/cells#UnitCell' } },
        },
      ],
    },
    {
      name: 'order',
      label: { id: 'Urutan', en: 'Order' },
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: { id: 'Angka kecil tampil lebih dulu.', en: 'Lower numbers come first.' } },
    },
    { name: 'description', label: { id: 'Deskripsi', en: 'Description' }, type: 'textarea', localized: true },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['labs', 'home'])],
    afterDelete: [revalidateAfterDelete(() => ['labs', 'home'])],
  },
}
