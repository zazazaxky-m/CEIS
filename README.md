# Web KK CEIS + Portal Peneliti

Website baru Kelompok Keahlian **Control, Electronics and Intelligent Systems (CEIS)**, Fakultas Teknik Elektro, Telkom University. Isinya web KK lengkap dan portal peneliti dengan fitur sejenis ITB Scholar, dalam dua bahasa (ID/EN) dan dengan CMS.

- **Stack:** Next.js 16 (App Router) + Payload CMS 3 (embedded) + PostgreSQL, Tailwind CSS v4, next-intl
- **Dua bahasa:** URL `/id/...` dan `/en/...`, dengan path yang ikut diterjemahkan (`/id/peneliti` ↔ `/en/researchers`)
- **Multi-KK:** satu codebase untuk banyak KK (tenant = koleksi `sites`). Container app memilih KK lewat `SITE_SLUG`.

## Menjalankan di lokal (development)

Cara ini untuk mengubah kode. Kalau hanya ingin mencoba situsnya, pakai Docker (lihat [Deploy](#deploy-produksi)).

Prasyarat: Node.js 24 LTS (26.13+ juga bisa) dan Docker.

1. Salin `.env.example` menjadi `.env` (Windows cmd: `copy .env.example .env`). Isi `PAYLOAD_SECRET` dan `SEED_ADMIN_PASSWORD`, lalu ubah `NEXT_PUBLIC_SITE_URL` menjadi `http://localhost:3000`.
2. Jalankan perintah berikut, satu per satu:
   - `npm install`: memasang dependensi.
   - `npm run db:up`: menyalakan Postgres dev di `localhost:5432` (`compose.dev.yaml`).
   - `npm run migrate`: menerapkan migrasi database.
   - `node scripts/fetch-legacy-assets.mjs`: mengunduh foto dari web CEIS lama ke `public/legacy/`.
   - `npm run seed`: membuat situs CEIS dan kk-demo, akun admin dari `.env`, lalu memasukkan isi awal (berita, dosen, kelompok riset, lab, foto beranda) ke CMS.
   - `npm run dev`: menyalakan dev server.

- Situs: http://localhost:3000/id
- CMS: http://localhost:3000/admin (login pakai `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`)

## Skrip

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Build produksi (standalone), lalu jalankan seperti di Docker |
| `npm run lint`, `npm run typecheck` | ESLint dan TypeScript |
| `npm run test:unit` | Vitest (`tests/unit`) |
| `npm run test:e2e` | Playwright (`tests/e2e`) di desktop dan mobile |
| `npm run migrate:create -- <nama>` | Buat migrasi baru setelah skema berubah |
| `npm run migrate` | Terapkan migrasi |
| `npm run generate:types` | Perbarui `src/payload-types.ts` |
| `npm run generate:importmap` | Perbarui import map admin (setelah menambah plugin/komponen admin) |
| `npm run seed` | Isi data dev (idempoten) |

Seed aman dijalankan berulang: data yang sudah ada di CMS tidak ditimpa, hanya yang belum ada yang dibuat. Pengecualiannya password akun admin, yang selalu disamakan dengan `.env`.

Untuk Playwright lokal, isi `PW_CHROMIUM_PATH` di `.env` dengan Chromium yang sudah terpasang. Dengan begitu browser tidak perlu diunduh lagi. Di CI, browser dipasang otomatis.

## Yang bisa diubah lewat CMS

Semua isi beranda diambil dari CMS, jadi tidak perlu mengubah kode:

| Menu CMS | Isi |
|---|---|
| **Pengaturan situs** | Nama situs, judul dan teks hero, foto slideshow (maks. 8), kata kunci populer, angka di band merah, judul tiap seksi, banner kolaborasi, warna tema (maroon dan emas), kontak, media sosial |
| **Berita** | Judul, ringkasan, foto, kategori, tanggal, link artikel. Bisa disimpan sebagai draf dulu |
| **Dosen** | Nama dan gelar, kode, foto, keahlian, kelompok riset, urutan, status tampil/sembunyi |
| **Kelompok riset** | Kode, nama, deskripsi, ketua, warna, urutan |
| **Laboratorium** | Nama, kelompok riset, deskripsi, urutan |
| **Media** | Semua foto. Titik fokus foto bisa diatur supaya potongan gambar pas |

Angka di band merah bisa diisi manual atau dihitung otomatis (jumlah dosen aktif, kelompok riset, lab, atau berita). Perubahan tampil di situs begitu disimpan. Teks UI kecil (menu, tombol) tetap ada di `messages/`.

## Aturan penting

1. **Skema database hanya berubah lewat migrasi.** `push: false` sengaja dipasang. Setiap kali koleksi diubah, jalankan `migrate:create`, `migrate`, `generate:types`, dan, kalau perlu, `generate:importmap`. CI akan gagal kalau file hasil generate tidak diperbarui.
2. **`next build` tidak boleh butuh database.** Halaman dirender saat request pertama, lalu di-cache dengan tag. Tag-nya dihapus saat ada perubahan di CMS (`src/hooks/revalidate.ts`).
3. **Teks UI ada di `messages/id.json` dan `messages/en.json`.** Key keduanya harus sama, dan ini dicek oleh test.
4. **CSS situs (`src/styles/globals.css`) hanya di-import di layout frontend**, jangan di admin.
5. **NIP/NIDN dan data pribadi lain tidak pernah ditampilkan ke publik.**

## Struktur

```
src/
  app/(frontend)/[locale]/   halaman publik (root layout, beranda, 404)
  app/(payload)/             admin dan REST API Payload (hasil generate)
  collections/               koleksi Payload (Sites, SiteSettings, Posts, Lecturers, Units, Labs, Media, Users)
  access/  hooks/            aturan akses dan revalidation
  i18n/  proxy.ts            routing dua bahasa (next-intl)
  components/                layout (header/footer) dan seksi beranda
  lib/                       data loader (site, settings, content), SEO
  content/legacy.ts          isi awal dari web lama, dipakai seed
  migrations/                migrasi database
messages/                    teks UI id/en
scripts/                     seed (+ impor isi awal), start standalone
tests/unit  tests/e2e        Vitest dan Playwright
```

## Deploy (produksi)

`compose.yaml` menjalankan PostgreSQL dan aplikasi. Aplikasi hanya mendengarkan di `127.0.0.1:${APP_PORT}`, dan reverse proxy (Caddy) menangani HTTPS di depannya. Untuk development, tetap pakai `compose.dev.yaml` dan `npm run dev`. Cara ini juga bisa dipakai untuk mencoba situs di komputer sendiri (Windows: Docker Desktop dengan WSL2).

> **Windows:** ketik atau tempel perintah **satu per satu**. Di Command Prompt (cmd), tanda `#` tidak dianggap komentar, sehingga perintah yang diberi komentar di ujungnya akan rusak. Untuk menyalin file, cmd memakai `copy`, bukan `cp`.

1. Salin `.env.example` menjadi `.env`. Linux/Mac: `cp .env.example .env`. Windows cmd: `copy .env.example .env`.
2. Isi `.env`:
   - `POSTGRES_PASSWORD`: password database, cukup huruf dan angka saja. `DATABASE_URL` dibuat otomatis oleh `compose.yaml` dan selalu mengarah ke container `db`, jadi baris `DATABASE_URL` di `.env` tidak perlu diubah.
   - `PAYLOAD_SECRET`: teks acak yang panjang.
   - `NEXT_PUBLIC_SITE_URL`: `http://localhost:3410` untuk dicoba di komputer sendiri, atau domain HTTPS di server.
   - `SEED_ADMIN_EMAIL` dan `SEED_ADMIN_PASSWORD`: akun admin CMS. Password-nya jangan dibiarkan `change-me`.
3. Jalankan perintah berikut, satu per satu:

```bash
docker compose build
```

```bash
docker compose up -d db
```

Migrasi database:

```bash
docker compose run --rm migrate
```

Isi data awal: situs, akun admin, dan isi awal dari web lama. Aman diulang, isi yang sudah diubah di CMS tidak ditimpa:

```bash
docker compose run --rm migrate npm run seed
```

```bash
docker compose up -d app
```

4. Buka `http://localhost:3410/id`. CMS ada di `http://localhost:3410/admin`.

Saat update kode, jalankan `docker compose build`, lalu `docker compose run --rm migrate`, lalu `docker compose up -d app`. Kalau `NEXT_PUBLIC_SITE_URL` berubah, image wajib dibangun ulang, karena nilainya ditanam saat build.

Foto yang diunggah lewat CMS disimpan di volume Docker `media`. Volume ini (dan `pgdata`) yang perlu dibackup.

Di jaringan kampus Tel-U, web CEIS lama tidak bisa diakses dari dalam. Saat build, foto awal otomatis diambil dari salinannya di `https://ceis2.zacky.cloud`, dan pesan "old CEIS site unreachable" itu normal.

Contoh blok Caddy:

```
ceis2.zacky.cloud {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3410
}
```

## Catatan

- **Postgres dev memakai 17.10.** Image ini sudah ada di mesin pengembang, jadi tidak perlu mengunduh 18. Versi produksi diputuskan saat deploy (M4).
- **Warna maroon dan emas bisa diganti di CMS** (Pengaturan situs → Tema). Nilai bawaan ada di `globals.css`, dan sebaiknya disesuaikan setelah brand guide resmi Tel-U diterima.
- **Rencana lengkap dan milestone M0–M4:** lihat dokumen rencana proyek.
