import type { ServerProps } from 'payload'

type Action = { href: string; title: string; desc: string; external?: boolean; adminOnly?: boolean }

const COPY = {
  id: {
    hello: (name: string) => `Selamat datang, ${name}`,
    intro:
      'Ini panel pengelola website KK CEIS. Perubahan yang disimpan langsung tampil di situs. Isian berlabel "— id" dan "— en" punya versi Bahasa Indonesia dan Inggris; ganti bahasa isian lewat menu Lokal di kanan atas.',
    actions: [
      { href: '/id', title: 'Lihat situs', desc: 'Buka halaman depan di tab baru.', external: true },
      { href: '/admin/collections/site-settings', title: 'Beranda & kontak', desc: 'Judul hero, tagline, alamat, email, dan media sosial.' },
      { href: '/admin/collections/media/create', title: 'Unggah foto', desc: 'Tambahkan gambar ke pustaka media (isi teks alternatif).' },
      { href: '/admin/collections/users', title: 'Akun pengelola', desc: 'Tambah editor atau dosen, atur peran.', adminOnly: true },
    ] satisfies Action[],
    soon: 'Berita, profil dosen, publikasi, dan laboratorium akan bisa dikelola di sini pada tahap berikutnya.',
  },
  en: {
    hello: (name: string) => `Welcome, ${name}`,
    intro:
      'This is the content manager for the KK CEIS website. Saved changes appear on the site right away. Fields marked "— id" and "— en" have an Indonesian and an English version; switch with the Locale menu at the top right.',
    actions: [
      { href: '/en', title: 'View website', desc: 'Open the home page in a new tab.', external: true },
      { href: '/admin/collections/site-settings', title: 'Home & contact', desc: 'Hero headline, tagline, address, email and social media.' },
      { href: '/admin/collections/media/create', title: 'Upload a photo', desc: 'Add an image to the media library (with alt text).' },
      { href: '/admin/collections/users', title: 'Accounts', desc: 'Add editors or lecturers and set their roles.', adminOnly: true },
    ] satisfies Action[],
    soon: 'News, lecturer profiles, publications and laboratories will be managed here in the next phase.',
  },
}

/** Shown above the collection cards on the CMS dashboard. */
export function Welcome({ i18n, user }: ServerProps) {
  const t = i18n?.language === 'en' ? COPY.en : COPY.id
  const u = user as { name?: string; email?: string; role?: string } | undefined
  const name = u?.name || u?.email || 'Admin'
  const actions = t.actions.filter((a) => !a.adminOnly || u?.role === 'admin')

  return (
    <section className="ceis-welcome">
      <div className="ceis-welcome__head">
        <span className="ceis-welcome__rule" aria-hidden />
        <h2 className="ceis-welcome__title">{t.hello(name)}</h2>
        <p className="ceis-welcome__intro">{t.intro}</p>
      </div>
      <ul className="ceis-welcome__actions">
        {actions.map((a) => (
          <li key={a.href}>
            <a
              className="ceis-welcome__action"
              href={a.href}
              {...(a.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <strong>
                {a.title}
                <span aria-hidden>{a.external ? ' ↗' : ' →'}</span>
              </strong>
              <span>{a.desc}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="ceis-welcome__soon">{t.soon}</p>
    </section>
  )
}
