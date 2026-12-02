// Downloads the photos used by the interim home page from the old KK CEIS
// WordPress site into public/legacy/ (gitignored). Temporary: in M1 these are
// imported into the Payload `media` collection and this folder goes away.
//   node scripts/fetch-legacy-assets.mjs
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

const manifest = JSON.parse(await readFile('data/legacy-assets.json', 'utf8'))
const outDir = path.resolve('public/legacy')
let fetched = 0
let skipped = 0

for (const { url, file } of manifest.assets) {
  const dest = path.join(outDir, file)
  if (!dest.startsWith(outDir)) throw new Error(`Refusing to write outside public/legacy: ${file}`)
  try {
    await stat(dest)
    skipped++
    continue
  } catch {}
  const res = await fetch(url, { headers: { 'User-Agent': 'ceis-web-asset-fetch/1.0' } })
  if (!res.ok) {
    console.warn(`! ${res.status} ${url}`)
    continue
  }
  const type = res.headers.get('content-type') || ''
  if (!type.startsWith('image/')) {
    console.warn(`! not an image (${type}): ${url}`)
    continue
  }
  await mkdir(path.dirname(dest), { recursive: true })
  await writeFile(dest, Buffer.from(await res.arrayBuffer()))
  fetched++
}
console.log(`legacy assets: ${fetched} downloaded, ${skipped} already present`)
