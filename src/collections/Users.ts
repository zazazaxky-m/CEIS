import type { CollectionConfig } from 'payload'

import { hasRole, isAdmin, isAdminOrSelf } from '@/access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: { id: 'Pengguna', en: 'User' },
    plural: { id: 'Pengguna', en: 'Users' },
  },
  admin: {
    useAsTitle: 'name',
    hideAPIURL: true,
    defaultColumns: ['name', 'email', 'role'],
    group: { id: 'Sistem', en: 'System' },
    description: {
      id: 'Akun pengelola. Admin: semua akses. Editor: konten. Dosen: profilnya sendiri (mulai tahap berikutnya).',
      en: 'Manager accounts. Admin: full access. Editor: content. Lecturer: own profile (from the next phase).',
    },
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
  },
  access: {
    admin: ({ req }) => hasRole(req.user, 'admin', 'editor', 'lecturer'),
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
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
      name: 'role',
      label: { id: 'Peran', en: 'Role' },
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: { id: 'Admin', en: 'Admin' }, value: 'admin' },
        { label: { id: 'Editor', en: 'Editor' }, value: 'editor' },
        { label: { id: 'Dosen', en: 'Lecturer' }, value: 'lecturer' },
      ],
      access: {
        // Anonymous create only happens through Payload's first-user registration.
        create: ({ req }) => !req.user || hasRole(req.user, 'admin'),
        update: ({ req }) => hasRole(req.user, 'admin'),
      },
    },
  ],
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        // The very first account created through the admin UI becomes admin.
        if (operation === 'create' && !req.user && data) {
          const { totalDocs } = await req.payload.count({ collection: 'users' })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
}
