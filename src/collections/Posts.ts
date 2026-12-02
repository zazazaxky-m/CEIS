import type { CollectionConfig } from 'payload'

import { hasRole, isStaff } from '@/access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const POST_CATEGORIES = [
  { value: 'community-service', label: { id: 'Pengabdian Masyarakat', en: 'Community Service' } },
  { value: 'news', label: { id: 'Berita', en: 'News' } },
  { value: 'research', label: { id: 'Riset', en: 'Research' } },
  { value: 'award', label: { id: 'Prestasi', en: 'Award' } },
]

/** News (Berita). Drafts are not shown on the site until published. */
export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: { id: 'Berita', en: 'News item' },
    plural: { id: 'Berita', en: 'News' },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', 'category', '_status'],
    hideAPIURL: true,
    group: { id: 'Konten', en: 'Content' },
    description: {
      id: 'Lima berita terbaru yang sudah diterbitkan tampil di beranda. Simpan sebagai draf dulu kalau belum siap.',
      en: 'The five latest published items appear on the home page. Save as a draft while not ready.',
    },
  },
  defaultSort: '-publishedAt',
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    // the public only sees published items; staff also see drafts
    read: ({ req }) => (hasRole(req.user, 'admin', 'editor') ? true : { _status: { equals: 'published' } }),
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'title',
      label: { id: 'Judul', en: 'Title' },
      type: 'text',
      required: true,
      localized: true,
      admin: { components: { Cell: '/components/admin/cells#PostCell' } },
    },
    { name: 'cover', label: { id: 'Foto sampul', en: 'Cover photo' }, type: 'upload', relationTo: 'media' },
    {
      name: 'excerpt',
      label: { id: 'Ringkasan', en: 'Summary' },
      type: 'textarea',
      localized: true,
      admin: { description: { id: 'Dua sampai tiga kalimat. Tampil di kartu berita.', en: 'Two or three sentences, shown on the news card.' } },
    },
    // sidebar: when and how the item is listed
    {
      name: 'publishedAt',
      label: { id: 'Tanggal', en: 'Date' },
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
    },
    {
      name: 'category',
      label: { id: 'Kategori', en: 'Category' },
      type: 'select',
      required: true,
      defaultValue: 'news',
      options: POST_CATEGORIES,
      admin: { position: 'sidebar', components: { Cell: '/components/admin/cells#CategoryCell' } },
    },
    {
      name: 'articleLanguage',
      label: { id: 'Bahasa artikel', en: 'Article language' },
      type: 'select',
      defaultValue: 'id',
      options: [
        { value: 'id', label: 'Bahasa Indonesia' },
        { value: 'en', label: 'English' },
      ],
      admin: { position: 'sidebar', description: { id: 'Bahasa teks aslinya.', en: 'Language of the original text.' } },
    },
    {
      name: 'externalUrl',
      label: { id: 'Tautan artikel lengkap', en: 'Full article link' },
      type: 'text',
      admin: {
        description: {
          id: 'Sementara, kartu berita membuka tautan ini (mis. artikel di web CEIS lama). Halaman berita lengkap menyusul.',
          en: 'For now the news card opens this link (e.g. the article on the old CEIS site). Full news pages come later.',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange(() => ['posts', 'home'])],
    afterDelete: [revalidateAfterDelete(() => ['posts', 'home'])],
  },
}
