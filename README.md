# Digidreams Cafe & Space

Website promosi dan katalog interaktif untuk Digidreams Cafe and Space, dibangun dengan React 19, TypeScript, dan Vite. Fitur utama meliputi halaman informasi cafe, denah ilustratif meja 2D/3D, katalog dan peracik menu, keranjang permintaan pesanan via WhatsApp, membership, FAQ, dan tema siang/malam.

## Persyaratan

- Node.js yang mendukung Vite 8 (Node.js 20.19+ atau 22.12+ direkomendasikan).
- npm.

## Menjalankan secara lokal

```bash
npm ci
npm run dev
```

Buka URL lokal yang dicetak Vite. Perintah pemeriksaan:

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` menjalankan pemeriksaan TypeScript (`tsc -b`) lalu membuat output produksi ke `dist/`. `npm run preview` menyajikan hasil build lokal.

## Route

Navigasi internal memakai History API dan implementasi route ringan di `src/utils/hubNavigation.ts` serta `src/hooks/useRoute.ts`.

| URL | Isi |
| --- | --- |
| `/` | Beranda, hero, jalur eksplorasi |
| `/meja` | Hub ruang: denah demo meja, suasana, dan fasilitas |
| `/menu` | Katalog, customizer, keranjang permintaan WhatsApp |
| `/ekosistem` | Membership dan layanan digital |
| `/info` | Testimoni dan FAQ |

Alias lama seperti `/live-tables`, `/ruang`, `/ecosystem`, `/membership`, `/ulasan`, dan `/faq` dinormalisasi ke route di atas. `vercel.json` mengarahkan request halaman ke `index.html` agar direct-load/refresh route SPA bekerja di Vercel. Saat memindahkan hosting, siapkan rewrite/fallback setara.

## Struktur kode

- `src/components/layout/` — navigasi, status operasional, footer.
- `src/components/sections/` — halaman/fitur besar; `LiveSeatingBlueprint.tsx` berisi tampilan 2D dan `IsometricTableScene.tsx` scene Three.js.
- `src/components/ui/` — komponen UI bersama.
- `src/context/`, `src/hooks/` — state tema, data meja demo, dan hooks.
- `src/data/` — konfigurasi situs dan konten statis (menu, meja, fasilitas, FAQ, testimoni).
- `src/utils/` — navigasi route dan utilitas pemilihan meja.
- `public/images/` — logo, foto suasana, foto menu, dan logo partner. Referensikan aset dengan path absolut seperti `/images/menu/cafe-latte.webp`.
- `index.html` — metadata SEO, Open Graph, JSON-LD, font, dan bootstrap tema.

## Data, pemesanan, dan environment

- **Status meja bukan live.** `src/data/tables.ts` berisi data statis; `LiveTablesContext` menerapkan simulasi okupansi lokal. Tombol pada denah hanya memperbarui waktu demo, bukan menyinkronkan ke server. Angka/status meja tidak boleh dipakai sebagai konfirmasi ketersediaan atau reservasi.
- **Pemesanan bukan integrasi POS.** Keranjang dihitung di browser, lalu tombol membuat ringkasan pesan dan membuka WhatsApp (`wa.me`). Pengunjung perlu mengirim pesannya dan menunggu konfirmasi staf. Tidak ada pemrosesan pembayaran, API order, validasi stok, atau pengiriman otomatis ke kasir.
- Konfigurasi nomor kontak, jam buka, alamat, dan tautan berada di `src/data/siteConfig.ts`. Konten menu dan meja berada di `src/data/menu.ts` dan `src/data/tables.ts`.
- Tidak ada variabel environment `VITE_*` yang dibaca oleh aplikasi saat ini. Jangan menaruh rahasia di variabel `VITE_*` jika kelak ditambahkan; nilainya diekspos ke browser. `.env*` diabaikan oleh Git.

## Build dan kinerja

Vite memecah output vendor/Three.js/motion di `vite.config.ts`. Komponen scene 3D dan customizer dimuat secara lazy. Render WebGL dijeda ketika tab browser tersembunyi atau scene di luar viewport; denah 2D tetap tersedia sebagai alternatif. Periksa performa di perangkat nyata dan jalankan Lighthouse pada URL deployment untuk metrik LCP/INP/CLS serta penggunaan CPU/GPU. Hasil build atau ukuran bundle saja bukan pengganti pengukuran tersebut.

## Deployment

Deployment saat ini disiapkan untuk Vercel: hubungkan repository, gunakan perintah build `npm run build`, output directory `dist`, dan pertahankan rewrite SPA dari `vercel.json`. Domain canonical dan metadata produksi berada di `index.html`; perbarui jika domain berubah. Aset `public/` disalin Vite ke output build.

## Catatan pengembangan

- `npm run lint` menjalankan Oxlint.
- `npm run build` memvalidasi tipe TypeScript dan membangun aplikasi produksi.
- Tidak ada backend/API atau suite test otomatis yang dikonfigurasi saat ini.