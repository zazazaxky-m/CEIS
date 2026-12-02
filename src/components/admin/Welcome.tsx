import type { ServerProps } from 'payload'

type Action = { href: string; title: string; desc: string; external?: boolean; adminOnly?: boolean }

const COPY = {
  id: {
    hello: (name: string) => `Selamat datang, ${name}`,
    intro:
      'Ini panel pengelola website KK CEIS. Perubahan yang disimpan langsung tampil di situs. Isian berlabel "— id" dan "— en" punya versi Bahasa Indonesia dan Inggris; ganti bahasa isian lewat menu Lokal di kanan atas.',
    actions: [
      { href: '/id', title: 'Lihat situs', desc: 'Buka halaman depan di tab baru.', external: true },
      { href: '/admin/collections/site-settings', title: 'Beranda & tema', desc: 'Judul hero, foto slideshow, angka, banner, warna, dan kontak.' },
      { href: '/admin/collections/posts/create', title: 'Tulis berita', desc: 'Tambah berita atau kegiatan; simpan draf dulu kalau belum siap.' },
      { href: '/admin/collections/lecturers', title: 'Dosen & kelompok riset', desc: 'Foto, keahlian, status dosen, serta ketua dan lab tiap kelompok.' },
      { href: '/admin/collections/media/create', title: 'Unggah foto', desc: 'Tambahkan gambar ke pustaka media (isi teks alternatif).' },
      { href: '/admin/collections/users', title: 'Akun pengelola', desc: 'Tambah editor atau dosen, atur peran.', adminOnly: true },
    ] satisfies Action[],
    soon: 'Semua isi beranda diatur dari sini. Halaman berita lengkap, profil dosen, dan publikasi (OpenAlex) menyusul pada tahap berikutnya.',
  },
  en: {
    hello: (name: string) => `Welcome, ${name}`,
    intro:
      'This is the content manager for the KK CEIS website. Saved changes appear on the site right away. Fields marked "— id" and "— en" have an Indonesian and an English version; switch with the Locale menu at the top right.',
    actions: [
      { href: '/en', title: 'View website', desc: 'Open the home page in a new tab.', external: true },
      { href: '/admin/collections/site-settings', title: 'Home & theme', desc: 'Hero text, slideshow photos, figures, banner, colours and contact.' },
      { href: '/admin/collections/posts/create', title: 'Write news', desc: 'Add a news item or activity; save a draft while it is not ready.' },
      { href: '/admin/collections/lecturers', title: 'Lecturers & groups', desc: 'Photos, expertise and status, plus each group’s head and labs.' },
      { href: '/admin/collections/media/create', title: 'Upload a photo', desc: 'Add an image to the media library (with alt text).' },
      { href: '/admin/collections/users', title: 'Accounts', desc: 'Add editors or lecturers and set their roles.', adminOnly: true },
    ] satisfies Action[],
    soon: 'Everything on the home page is managed here. Full news pages, lecturer profiles and publications (OpenAlex) come in the next phase.',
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
