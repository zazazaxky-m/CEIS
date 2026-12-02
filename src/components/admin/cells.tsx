'use client'

/**
 * List-view cells for the CMS: photo + name, coloured chips and status
 * badges instead of bare text and "<No …>" placeholders. Registered per
 * field with `admin.components.Cell` (styles in app/(payload)/custom.scss).
 */
import Link from 'next/link'
import type { DefaultCellComponentProps } from 'payload'
import { useEffect, useState, type ReactNode } from 'react'

type ID = number | string
type Doc = Record<string, unknown> & { id: ID }
type Media = { url?: string | null; sizes?: { thumb?: { url?: string | null } } } | ID | null | undefined
type Row = Doc

const src = (m: Media) => (m && typeof m === 'object' ? m.sizes?.thumb?.url || m.url || null : null)

/*
 * The list view only hands cells the IDs of related documents. Cells ask for
 * them here; all requests made while a table renders are merged into one REST
 * call per collection (`where[id][in]=…`), and kept for a short while.
 */
const TTL = 20_000
const cache = new Map<string, { at: number; doc: Promise<Doc | null> }>()
const queue = new Map<string, Map<ID, (d: Doc | null) => void>>()
let scheduled = false

function flush() {
  scheduled = false
  for (const [collection, waiting] of queue) {
    queue.delete(collection)
    const ids = [...waiting.keys()]
    fetch(`/api/${collection}?depth=0&draft=true&limit=${ids.length}&where[id][in]=${ids.map(encodeURIComponent).join(',')}`, {
      credentials: 'include',
    })
      .then((r) => (r.ok ? r.json() : { docs: [] }))
      .then((res: { docs?: Doc[] }) => {
        const byId = new Map((res.docs ?? []).map((d) => [String(d.id), d]))
        for (const [id, done] of waiting) done(byId.get(String(id)) ?? null)
      })
      .catch(() => waiting.forEach((done) => done(null)))
  }
}

function load(collection: string, id: ID): Promise<Doc | null> {
  const key = `${collection}:${id}`
  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < TTL) return hit.doc
  const doc = new Promise<Doc | null>((resolve) => {
    if (!queue.has(collection)) queue.set(collection, new Map())
    queue.get(collection)!.set(id, resolve)
    if (!scheduled) {
      scheduled = true
      setTimeout(flush, 0)
    }
  })
  cache.set(key, { at: Date.now(), doc })
  return doc
}

/** A related document: as given when already populated, otherwise fetched by ID. */
function useRelated(collection: string, value: unknown): Doc | null {
  const populated = value && typeof value === 'object' ? (value as Doc) : null
  const id = typeof value === 'number' || typeof value === 'string' ? value : null
  const [doc, setDoc] = useState<Doc | null>(null)
  useEffect(() => {
    if (populated || id === null) return
    let live = true
    load(collection, id).then((d) => live && setDoc(d))
    return () => {
      live = false
    }
  }, [collection, id, populated])
  return populated ?? doc
}

/** An upload field of the row (e.g. `photo`), even when the list did not select it. */
function useRowMedia(row: Row, collection: string, field: string): string | null {
  const own = row[field]
  const self = useRelated(collection, own === undefined ? row.id : null)
  const media = useRelated('media', own === undefined ? self?.[field] : own)
  return src(media as Media)
}

/** Payload only links the first column; custom cells must do it themselves. */
function Linked({ props, children }: { props: DefaultCellComponentProps; children: ReactNode }) {
  if (!props.link) return <>{children}</>
  const href = props.linkURL || `/admin/collections/${props.collectionSlug}/${(props.rowData as Row).id}`
  return (
    <Link href={href} className="ceis-cell-link">
      {children}
    </Link>
  )
}

const Empty = () => <span className="ceis-cell-empty">—</span>

/** Initials from a name with academic titles ("Dr. Ir. Budi Santoso, S.T., M.T." → "BS"). */
function initials(name: string) {
  const words = name
    .split(',')[0]
    .split(/\s+/)
    .filter((w) => w && !w.includes('.'))
  return (words[0]?.[0] ?? '') + (words.length > 1 ? (words[words.length - 1][0] ?? '') : '')
}

/** Lecturers: photo (or initials), name and lecturer code. */
export function PersonCell(props: DefaultCellComponentProps) {
  const row = props.rowData as Row
  const name = String(props.cellData ?? '')
  const photo = useRowMedia(row, props.collectionSlug, 'photo')
  return (
    <Linked props={props}>
      <span className="ceis-person">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="ceis-person__photo" src={photo} alt="" loading="lazy" />
        ) : (
          <span className="ceis-person__photo ceis-person__photo--empty" aria-hidden>
            {initials(name)}
          </span>
        )}
        <span className="ceis-person__text">
          <strong>{name}</strong>
          {row.code ? <span>{String(row.code)}</span> : null}
        </span>
      </span>
    </Linked>
  )
}

/** News: cover thumbnail and title. */
export function PostCell(props: DefaultCellComponentProps) {
  const row = props.rowData as Row
  const cover = useRowMedia(row, props.collectionSlug, 'cover')
  return (
    <Linked props={props}>
      <span className="ceis-post">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="ceis-post__thumb" src={cover} alt="" loading="lazy" />
        ) : (
          <span className="ceis-post__thumb ceis-post__thumb--empty" aria-hidden />
        )}
        <strong className="ceis-post__title">{String(props.cellData ?? '')}</strong>
      </span>
    </Linked>
  )
}

const UNIT_COLOR: Record<string, string> = {
  maroon: '#9f1521',
  gold: '#c9a24a',
  slate: '#5b6b8c',
  teal: '#1f7a74',
  navy: '#1e3a6e',
}

/** Research group as a chip with its colour (relationship cell). */
export function UnitCell(props: DefaultCellComponentProps) {
  const u = useRelated('units', props.cellData) as { code?: string; color?: string } | null
  if (!u) return <Empty />
  return (
    <Linked props={props}>
      <span className="ceis-chip" style={{ ['--chip' as string]: UNIT_COLOR[u.color ?? ''] ?? UNIT_COLOR.maroon }}>
        {u.code}
      </span>
    </Linked>
  )
}

/** Research group list: colour swatch, code and full name. */
export function UnitCodeCell(props: DefaultCellComponentProps) {
  const row = props.rowData as Row
  return (
    <Linked props={props}>
      <span className="ceis-unit">
        <span className="ceis-unit__swatch" style={{ background: UNIT_COLOR[String(row.color ?? '')] ?? UNIT_COLOR.maroon }} aria-hidden />
        <strong>{String(props.cellData ?? '')}</strong>
      </span>
    </Linked>
  )
}

/** Lecturer status: shown on the site or hidden. */
export function StatusCell(props: DefaultCellComponentProps) {
  const active = props.cellData === 'active'
  return <span className={`ceis-badge ${active ? 'ceis-badge--live' : 'ceis-badge--muted'}`}>{active ? 'Tampil' : 'Disembunyikan'}</span>
}

const CATEGORY: Record<string, string> = {
  'community-service': 'Pengabdian Masyarakat',
  news: 'Berita',
  research: 'Riset',
  award: 'Prestasi',
}

export function CategoryCell(props: DefaultCellComponentProps) {
  const v = String(props.cellData ?? '')
  return v ? <span className={`ceis-tag ceis-tag--${v}`}>{CATEGORY[v] ?? v}</span> : <Empty />
}

/** Plain text, with a quiet dash instead of Payload's "<No …>" placeholder. */
export function TextCell(props: DefaultCellComponentProps) {
  const v = props.cellData
  if (v === null || v === undefined || v === '') return <Empty />
  return (
    <Linked props={props}>
      <span className="ceis-cell-text">{String(v)}</span>
    </Linked>
  )
}

/** Related document by its title (e.g. a group's head), dash when empty. */
export function RelationCell(props: DefaultCellComponentProps) {
  const relationTo = (props.field as { relationTo?: string }).relationTo ?? 'lecturers'
  const v = useRelated(relationTo, props.cellData) as { name?: string; code?: string } | null
  if (!v) return <Empty />
  return <span className="ceis-cell-text">{v.name ?? v.code}</span>
}
