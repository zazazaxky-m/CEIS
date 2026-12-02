import { postgresAdapter } from '@payloadcms/db-postgres'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { id } from '@payloadcms/translations/languages/id'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { hasRole } from './access/roles'
import { Labs } from './collections/Labs'
import { Lecturers } from './collections/Lecturers'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Sites } from './collections/Sites'
import { SiteSettings } from './collections/SiteSettings'
import { Units } from './collections/Units'
import { Users } from './collections/Users'
import type { Config } from './payload-types'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · CMS KK CEIS',
      description: 'Pengelola konten website KK CEIS, Telkom University',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/admin-icon.svg' }],
    },
    // KK CEIS branding and a welcome panel (styles in app/(payload)/custom.scss)
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Icon#Icon',
      },
      beforeDashboard: ['/components/admin/Welcome#Welcome'],
      afterNavLinks: ['/components/admin/ViewSiteLink#ViewSiteLink'],
    },
  },
  // Dashboard order: content, research, then system
  collections: [SiteSettings, Posts, Media, Lecturers, Units, Labs, Users, Sites],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  graphQL: {
    disable: true,
  },
  // Admin panel UI language
  i18n: {
    supportedLanguages: { id, en },
    fallbackLanguage: 'id',
  },
  // Content localization
  localization: {
    locales: [
      { code: 'id', label: { id: 'Bahasa Indonesia', en: 'Indonesian' }, fallbackLocale: 'en' },
      { code: 'en', label: { id: 'Bahasa Inggris', en: 'English' }, fallbackLocale: 'id' },
    ],
    defaultLocale: 'id',
    fallback: true,
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Never let drizzle push: it would drop the hand-written `research` schema.
    // Schema changes always go through `npm run migrate:create` + `npm run migrate`.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    multiTenantPlugin<Config>({
      tenantsSlug: 'sites',
      collections: {
        media: {},
        posts: {},
        lecturers: {},
        units: {},
        labs: {},
        'site-settings': { isGlobal: true },
      },
      userHasAccessToAllTenants: (user) => hasRole(user, 'admin'),
      i18n: {
        translations: {
          id: {
            'nav-tenantSelector-label': 'Pilih situs KK',
            'assign-tenant-button-label': 'Pindahkan ke situs lain',
            'field-assignedTenant-label': 'Situs KK',
          },
          en: {
            'nav-tenantSelector-label': 'Select KK site',
          },
        },
      },
    }),
  ],
})
