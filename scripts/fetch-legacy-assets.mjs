// Downloads the photos used by the interim home page into public/legacy/
// (gitignored). Temporary: in M1 these are imported into the Payload `media`
// collection and this folder goes away.
//   node scripts/fetch-legacy-assets.mjs
//
// Each photo is tried from its original URL on the old CEIS WordPress site
// first, then from a mirror of the same files (default: the deployed ceis2
// site). Inside the Telkom University network the old site's domain resolves
// to an internal address that drops HTTPS connections, so the mirror matters.
// A photo that cannot be downloaded only prints a warning: it never fails the
// build (the page then shows that image as missing).
//
// Env: LEGACY_MIRROR (base URL, default https://ceis2.zacky.cloud),
//      LEGACY_STRICT=1 to exit with an error when a photo is missing.
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

const MIRROR = (process.env.LEGACY_MIRROR || 'https://ceis2.zacky.cloud').replace(/\/+$/, '')
const TIMEOUT_MS = 20_000

const manifest = JSON.parse(await readFile('data/legacy-assets.json', 'utf8'))
const outDir = path.resolve('public/legacy')

async function download(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'ceis-web-asset-fetch/1.1' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const type = res.headers.get('content-type') || ''
  if (!type.startsWith('image/')) throw new Error(`not an image (${type || 'no content-type'})`)
  return Buffer.from(await res.arrayBuffer())
}

const exists = (p) =>
  stat(p).then(
    () => true,
    () => false,
  )

let fromOrigin = 0
let fromMirror = 0
let skipped = 0
const missing = []
// after a few failures the origin is clearly unreachable from this network:
// stop waiting on it and go straight to the mirror
let originFailures = 0
const ORIGIN_GIVE_UP = 3

for (const { url, file } of manifest.assets) {
  const dest = path.join(outDir, file)
  if (!dest.startsWith(outDir + path.sep)) throw new Error(`Refusing to write outside public/legacy: ${file}`)
  if (await exists(dest)) {
    skipped++
    continue
  }

  const sources = [
    ...(originFailures < ORIGIN_GIVE_UP ? [{ url, label: 'origin' }] : []),
    { url: `${MIRROR}/legacy/${file.split('/').map(encodeURIComponent).join('/')}`, label: 'mirror' },
  ]
  let data = null
  const errors = []
  for (const s of sources) {
    try {
      data = await download(s.url)
      if (s.label === 'origin') fromOrigin++
      else fromMirror++
      break
    } catch (err) {
      if (s.label === 'origin' && ++originFailures === ORIGIN_GIVE_UP) {
        console.warn(`! old CEIS site unreachable (${err.cause?.code || err.message}); using ${MIRROR} for the rest`)
      }
      errors.push(`${s.label}: ${err.cause?.code || err.cause?.message || err.message}`)
    }
  }

  if (!data) {
    missing.push(file)
    console.warn(`! ${file} not downloaded (${errors.join('; ')})`)
    continue
  }
  await mkdir(path.dirname(dest), { recursive: true })
  await writeFile(dest, data)
}

console.log(
  `legacy assets: ${fromOrigin} from the old site, ${fromMirror} from ${MIRROR}, ` +
    `${skipped} already present, ${missing.length} missing`,
)
if (missing.length) {
  console.warn('Some photos are missing; the site still builds, those images will be empty.')
  if (process.env.LEGACY_STRICT === '1') process.exit(1)
}
