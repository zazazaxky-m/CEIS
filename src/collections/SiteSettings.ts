import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '@/access/roles'
import { revalidateAfterChange } from '@/hooks/revalidate'

/** Empty, or a 6-digit hex colour such as #9f1521 (it ends up in a <style> tag). */
const hexColor = (value: unknown) =>
  value === undefined || value === null || value === '' || /^#[0-9a-fA-F]{6}$/.test(String(value))
    ? true
    : 'Gunakan kode hex 6 digit, mis. #9f1521 / Use a 6-digit hex code, e.g. #9f1521'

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
    useAsTitle: 'shortName',
    hideAPIURL: true,
    group: { id: 'Konten', en: 'Content' },
    description: {
      id: 'Semua isi beranda: judul besar, foto slideshow, angka, judul seksi, banner, warna, dan kontak. Pilih tab di bawah, ubah, lalu klik Simpan.',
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
                {
                  name: 'slides',
                  label: { id: 'Foto slideshow hero', en: 'Hero slideshow photos' },
                  labels: { singular: { id: 'Foto', en: 'Photo' }, plural: { id: 'Foto', en: 'Photos' } },
                  type: 'array',
                  maxRows: 8,
                  admin: {
                    description: {
                      id: 'Berganti otomatis tiap 7 detik. Pakai foto lanskap minimal 1600 px. Atur titik fokus foto di Media agar wajah tidak terpotong.',
                      en: 'Changes every 7 seconds. Use landscape photos of at least 1600 px; set the focal point in Media so faces are not cropped.',
                    },
                  },
                  fields: [
                    { name: 'image', label: { id: 'Foto', en: 'Photo' }, type: 'upload', relationTo: 'media', required: true },
                    { name: 'caption', label: { id: 'Keterangan', en: 'Caption' }, type: 'text', localized: true },
                  ],
                },
                {
                  name: 'suggestions',
                  label: { id: 'Kata kunci populer', en: 'Popular searches' },
                  labels: { singular: { id: 'Kata kunci', en: 'Keyword' }, plural: { id: 'Kata kunci', en: 'Keywords' } },
                  type: 'array',
                  localized: true,
                  maxRows: 6,
                  admin: { description: { id: 'Tombol di bawah kotak pencarian hero.', en: 'Buttons under the hero search box.' } },
                  fields: [{ name: 'text', label: { id: 'Teks', en: 'Text' }, type: 'text', required: true }],
                },
              ],
            },
          ],
        },
        {
          label: { id: 'Angka', en: 'Figures' },
          description: {
            id: 'Angka di band merah di bawah hero. Sumber selain "Isi manual" dihitung otomatis dari data CMS.',
            en: 'Figures in the band under the hero. Sources other than "Manual" are counted automatically from CMS data.',
          },
          fields: [
            {
              name: 'stats',
              label: { id: 'Angka', en: 'Figures' },
              labels: { singular: { id: 'Angka', en: 'Figure' }, plural: { id: 'Angka', en: 'Figures' } },
              type: 'array',
              maxRows: 4,
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'source',
                      label: { id: 'Sumber angka', en: 'Source' },
                      type: 'select',
                      required: true,
                      defaultValue: 'manual',
                      options: [
                        { value: 'manual', label: { id: 'Isi manual', en: 'Manual' } },
                        { value: 'lecturers', label: { id: 'Jumlah dosen aktif', en: 'Active lecturers' } },
                        { value: 'units', label: { id: 'Jumlah kelompok riset', en: 'Research groups' } },
                        { value: 'labs', label: { id: 'Jumlah laboratorium', en: 'Laboratories' } },
                        { value: 'posts', label: { id: 'Jumlah berita terbit', en: 'Published news' } },
                      ],
                      admin: { width: '40%' },
                    },
                    {
                      name: 'value',
                      label: { id: 'Nilai', en: 'Value' },
                      type: 'number',
                      admin: { width: '20%', condition: (_, row) => row?.source === 'manual' },
                    },
                    { name: 'label', label: { id: 'Keterangan', en: 'Label' }, type: 'text', required: true, localized: true, admin: { width: '40%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { id: 'Seksi beranda', en: 'Home sections' },
          description: {
            id: 'Judul dan subjudul tiap seksi beranda. Kosongkan untuk memakai teks bawaan.',
            en: 'Title and subtitle of each home section. Leave empty to use the default text.',
          },
          fields: [
            {
              name: 'sections',
              type: 'group',
              label: false,
              fields: [
                { type: 'row', fields: [
                  { name: 'newsTitle', label: { id: 'Judul seksi berita', en: 'News title' }, type: 'text', localized: true, admin: { width: '40%' } },
                  { name: 'newsSubtitle', label: { id: 'Subjudul seksi berita', en: 'News subtitle' }, type: 'text', localized: true, admin: { width: '60%' } },
                ] },
                { type: 'row', fields: [
                  { name: 'peopleTitle', label: { id: 'Judul seksi dosen', en: 'Lecturers title' }, type: 'text', localized: true, admin: { width: '40%' } },
                  { name: 'peopleSubtitle', label: { id: 'Subjudul seksi dosen', en: 'Lecturers subtitle' }, type: 'text', localized: true, admin: { width: '60%', description: { id: '{count} diganti jumlah dosen aktif.', en: '{count} becomes the number of active lecturers.' } } },
                ] },
                { type: 'row', fields: [
                  { name: 'groupsTitle', label: { id: 'Judul seksi kelompok riset', en: 'Research groups title' }, type: 'text', localized: true, admin: { width: '40%' } },
                  { name: 'groupsSubtitle', label: { id: 'Subjudul seksi kelompok riset', en: 'Research groups subtitle' }, type: 'text', localized: true, admin: { width: '60%' } },
                ] },
              ],
            },
            {
              name: 'cta',
              label: { id: 'Banner ajakan kolaborasi', en: 'Collaboration banner' },
              type: 'group',
              fields: [
                { name: 'title', label: { id: 'Judul', en: 'Title' }, type: 'text', localized: true },
                { name: 'body', label: { id: 'Teks', en: 'Text' }, type: 'textarea', localized: true },
                { type: 'row', fields: [
                  { name: 'primaryLabel', label: { id: 'Tombol utama (ke Kontak)', en: 'Main button (to Contact)' }, type: 'text', localized: true, admin: { width: '50%' } },
                  { name: 'secondaryLabel', label: { id: 'Tombol kedua (ke Peneliti)', en: 'Second button (to Researchers)' }, type: 'text', localized: true, admin: { width: '50%' } },
                ] },
                { name: 'image', label: { id: 'Foto latar', en: 'Background photo' }, type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
        {
          label: { id: 'Tema', en: 'Theme' },
          description: {
            id: 'Warna situs. Kode warna hex 6 digit, mis. #9f1521. Kosongkan untuk warna bawaan (maroon Tel-U dan emas).',
            en: 'Site colours as 6-digit hex codes, e.g. #9f1521. Leave empty for the defaults (Tel-U maroon and gold).',
          },
          fields: [
            {
              name: 'theme',
              type: 'group',
              label: false,
              fields: [
                { type: 'row', fields: [
                  { name: 'brandColor', label: { id: 'Warna utama', en: 'Main colour' }, type: 'text', validate: hexColor, admin: { width: '50%', placeholder: '#9f1521' } },
                  { name: 'accentColor', label: { id: 'Warna aksen (emas)', en: 'Accent colour (gold)' }, type: 'text', validate: hexColor, admin: { width: '50%', placeholder: '#c9a24a' } },
                ] },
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
    afterChange: [revalidateAfterChange(() => ['site-settings', 'home'])],
  },
}
