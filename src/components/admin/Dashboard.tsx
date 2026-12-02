import { getTenantFromCookie } from '@payloadcms/plugin-multi-tenant/utilities'
import { Gutter } from '@payloadcms/ui'
import {
  ArrowRight,
  BookOpenText,
  CircleCheck,
  ExternalLink,
  FlaskConical,
  ImageIcon,
  LayoutTemplate,
  Megaphone,
  Palette,
  PenLine,
  Plus,
  Sigma,
  UserRoundPlus,
  UsersRound,
  Waypoints,
} from 'lucide-react'
import type { AdminViewServerProps, CollectionSlug, Where } from 'payload'

const A = '/admin/collections'
const SITE_SLUG = process.env.SITE_SLUG || 'ceis'

/** `where[or][0][and][0][field][operator]=value`, the format of Payload's own filter bar. */
const filtered = (slug: string, field: string, operator: string, value: string) =>
  `${A}/${slug}?where[or][0][and][0][${field}][${operator}]=${encodeURIComponent(value)}`

function greeting(now: Date) {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Jakarta' }).format(now))
  if (h < 11) return 'Selamat pagi'
  if (h < 15) return 'Selamat siang'
  if (h < 18) return 'Selamat sore'
  return 'Selamat malam'
}

const fmtDate = (d?: string | null) =>
  d ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(new Date(d)) : ''

type Thumb = { url?: string | null; sizes?: { thumb?: { url?: string | null } } } | number | null | undefined
const thumbSrc = (m: Thumb) => (m && typeof m === 'object' ? m.sizes?.thumb?.url || m.url || null : null)

/**
 * CMS home (replaces Payload's dashboard): what is on the site right now,
 * the common tasks in plain words, the latest news and what is still missing.
 * Counts follow the KK site chosen in the tenant selector.
 */
export async function Dashboard({ initPageResult }: AdminViewServerProps) {
  const { req } = initPageResult
  const { payload, user } = req
  const isAdmin = (user as { role?: string } | null)?.role === 'admin'

  // the KK site picked in the sidebar selector, else this deployment's own site
  let tenant = getTenantFromCookie(req.headers, 'number')
  if (!tenant) {
    const site = await payload.find({ collection: 'sites', where: { slug: { equals: SITE_SLUG } }, limit: 1, depth: 0 })
    tenant = site.docs[0]?.id ?? null
  }
  const scope = (w: Where = {}): Where => (tenant ? { and: [{ tenant: { equals: tenant } }, w] } : w)
  const count = (collection: CollectionSlug, where?: Where) =>
    payload.count({ collection, where: scope(where), user, overrideAccess: false }).then((r) => r.totalDocs)

  const [published, drafts, active, noPhoto, noUnit, noExpertise, units, labs, media, noCover, recent] = await Promise.all([
    count('posts', { _status: { equals: 'published' } }),
    count('posts', { _status: { equals: 'draft' } }),
    count('lecturers', { status: { equals: 'active' } }),
    count('lecturers', { and: [{ status: { equals: 'active' } }, { photo: { exists: false } }] }),
    count('lecturers', { and: [{ status: { equals: 'active' } }, { unit: { exists: false } }] }),
    count('lecturers', { and: [{ status: { equals: 'active' } }, { expertise: { exists: false } }] }),
    count('units'),
    count('labs'),
    count('media'),
    count('posts', { cover: { exists: false } }),
    payload.find({
      collection: 'posts',
      where: scope(),
      sort: '-updatedAt',
      limit: 5,
      depth: 1,
      draft: true,
      locale: 'id',
      user,
      overrideAccess: false,
    }),
  ])

  const name = (user as { name?: string } | null)?.name || user?.email || 'Admin'

  const stats = [
    { href: `${A}/posts`, icon: Megaphone, value: published, label: 'Berita terbit', note: drafts ? `${drafts} masih draf` : 'Tidak ada draf' },
    { href: `${A}/lecturers`, icon: UsersRound, value: active, label: 'Dosen tampil', note: noPhoto ? `${noPhoto} belum ada foto` : 'Semua sudah berfoto' },
    { href: `${A}/units`, icon: Waypoints, value: units, label: 'Kelompok riset', note: 'Tampil di beranda & footer' },
    { href: `${A}/labs`, icon: FlaskConical, value: labs, label: 'Laboratorium', note: 'Di kartu kelompok riset' },
    { href: `${A}/media`, icon: ImageIcon, value: media, label: 'Foto', note: 'Pustaka media' },
  ]

  const tasks = [
    { href: `${A}/site-settings`, icon: LayoutTemplate, title: 'Ubah tampilan beranda', desc: 'Judul besar, foto slideshow, kata kunci populer, dan banner kolaborasi.' },
    { href: `${A}/posts/create`, icon: PenLine, title: 'Tulis berita atau kegiatan', desc: 'Simpan sebagai draf dulu, terbitkan kalau sudah siap.' },
    { href: `${A}/lecturers/create`, icon: UserRoundPlus, title: 'Tambah dosen', desc: 'Nama, foto, keahlian, dan kelompok risetnya.' },
    { href: `${A}/site-settings`, icon: Sigma, title: 'Ganti angka di band merah', desc: 'Buka tab Angka. Bisa manual atau dihitung otomatis.' },
    { href: `${A}/site-settings`, icon: Palette, title: 'Ubah warna situs', desc: 'Tab Tema: warna maroon dan emas.' },
    { href: `${A}/media/create`, icon: ImageIcon, title: 'Unggah foto', desc: 'Isi teks alternatif supaya ramah pembaca layar.' },
  ]

  const todo = [
    { n: noPhoto, text: 'dosen belum punya foto', href: filtered('lecturers', 'photo', 'exists', 'false') },
    { n: noUnit, text: 'dosen belum masuk kelompok riset', href: filtered('lecturers', 'unit', 'exists', 'false') },
    { n: noExpertise, text: 'dosen belum diisi keahliannya', href: filtered('lecturers', 'expertise', 'exists', 'false') },
    { n: noCover, text: 'berita tanpa foto sampul', href: filtered('posts', 'cover', 'exists', 'false') },
    { n: drafts, text: 'berita masih draf (belum tampil di situs)', href: filtered('posts', '_status', 'equals', 'draft') },
  ].filter((t) => t.n > 0)

  return (
    <Gutter className="ceis-dash">
      <header className="ceis-dash__hero">
        <div>
          <p className="ceis-dash__eyebrow">CMS KK CEIS · Telkom University</p>
          <h1 className="ceis-dash__title">
            {greeting(new Date())}, {name}
          </h1>
          <p className="ceis-dash__lead">Semua yang Anda simpan di sini langsung tampil di situs. Mau mengubah apa hari ini?</p>
        </div>
        <div className="ceis-dash__hero-actions">
          <a className="ceis-btn ceis-btn--gold" href={`${A}/posts/create`}>
            <Plus size={16} aria-hidden /> Tulis berita
          </a>
          <a className="ceis-btn ceis-btn--ghost" href="/id" target="_blank" rel="noreferrer">
            Lihat situs <ExternalLink size={15} aria-hidden />
          </a>
        </div>
      </header>

      <ul className="ceis-dash__stats" aria-label="Ringkasan isi situs">
        {stats.map((s) => (
          <li key={s.label}>
            <a className="ceis-stat" href={s.href}>
              <span className="ceis-stat__icon" aria-hidden>
                <s.icon size={18} />
              </span>
              <strong className="ceis-stat__value">{s.value}</strong>
              <span className="ceis-stat__label">{s.label}</span>
              <span className="ceis-stat__note">{s.note}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="ceis-dash__cols">
        <section className="ceis-panel" aria-labelledby="ceis-tasks">
          <h2 id="ceis-tasks" className="ceis-panel__title">
            Mau mengubah apa?
          </h2>
          <ul className="ceis-tasks">
            {tasks.map((t) => (
              <li key={t.title}>
                <a className="ceis-task" href={t.href}>
                  <span className="ceis-task__icon" aria-hidden>
                    <t.icon size={18} />
                  </span>
                  <span className="ceis-task__text">
                    <strong>{t.title}</strong>
                    <span>{t.desc}</span>
                  </span>
                  <ArrowRight className="ceis-task__arrow" size={16} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="ceis-dash__side">
          <section className="ceis-panel" aria-labelledby="ceis-recent">
            <div className="ceis-panel__head">
              <h2 id="ceis-recent" className="ceis-panel__title">
                Berita terakhir diubah
              </h2>
              <a className="ceis-panel__more" href={`${A}/posts`}>
                Semua berita <ArrowRight size={14} aria-hidden />
              </a>
            </div>
            {recent.docs.length ? (
              <ul className="ceis-recent">
                {recent.docs.map((p) => {
                  const src = thumbSrc(p.cover as Thumb)
                  const draft = p._status !== 'published'
                  return (
                    <li key={p.id}>
                      <a className="ceis-recent__item" href={`${A}/posts/${p.id}`}>
                        {src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img className="ceis-recent__thumb" src={src} alt="" loading="lazy" />
                        ) : (
                          <span className="ceis-recent__thumb ceis-recent__thumb--empty" aria-hidden>
                            <BookOpenText size={16} />
                          </span>
                        )}
                        <span className="ceis-recent__text">
                          <strong>{p.title}</strong>
                          <span>
                            <span className={`ceis-badge ${draft ? 'ceis-badge--draft' : 'ceis-badge--live'}`}>{draft ? 'Draf' : 'Terbit'}</span>
                            {fmtDate(p.publishedAt)}
                          </span>
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="ceis-panel__empty">Belum ada berita. Mulai dengan tombol Tulis berita di atas.</p>
            )}
          </section>

          <section className="ceis-panel" aria-labelledby="ceis-todo">
            <h2 id="ceis-todo" className="ceis-panel__title">
              Perlu dilengkapi
            </h2>
            {todo.length ? (
              <ul className="ceis-todo">
                {todo.map((t) => (
                  <li key={t.text}>
                    <a href={t.href}>
                      <span className="ceis-todo__n">{t.n}</span>
                      <span>{t.text}</span>
                      <ArrowRight size={14} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ceis-panel__done">
                <CircleCheck size={18} aria-hidden /> Semua data sudah lengkap.
              </p>
            )}
          </section>
        </div>
      </div>

      <p className="ceis-dash__tip">
        Isian bertanda <b>id</b> / <b>en</b> punya versi Bahasa Indonesia dan Inggris. Ganti bahasa isian lewat menu <b>Lokal</b> di kanan
        atas, lalu simpan lagi.
        {isAdmin ? (
          <>
            {' '}
            Akun pengelola diatur di <a href={`${A}/users`}>Pengguna</a>.
          </>
        ) : null}
      </p>
    </Gutter>
  )
}
