# Digidreams Cafe & Space — Fusion 2 v4 (Production React/Vite Drop-In)

Paket ini berisi implementasi lengkap **Fusion 2 (v4)** sesuai struktur repo `digidreams-id` (`React 19 + TypeScript + Tailwind CSS v4 + lucide-react`), memakai seluruh data asli dari `src/data/*` dan 36 gambar asli dari `public/images/*`.

## Ringkasan Pembaruan yang Sudah Tercakup (v1 → v4)
- **Fusion 2 Core**: Hero Electric Blue (`#1664FE`) + blueprint grid, tipografi `Barlow Condensed` + `Inter`, maskot interaktif Stickman WFC, marquee obsidian, dan copy bahasa Indonesia natural.
- **Revisi Divisi Software Engineer (v2)**:
  - Live Google Maps embed (`ClosingSection.tsx`) + ringkasan patokan & parkir.
  - Dukungan status live meja (`available` / `occupied` / `reserved`) via prop `liveStatusMap` di `SeatingSection.tsx`.
  - Ukuran kartu meja seragam di seluruh filter tab (`min-h-[84px]`, `content-start`).
  - Heading FAQ dipindah ke luar kartu + grid 2×5 seimbang dengan panel jawaban Stickman (`ReviewsAndFaqSection.tsx`).
  - Perbaikan overlap toast keranjang (`CartOverlay.tsx`) dan `loading="eager"` gambar tab Combo/Coworking (`MenuSection.tsx`).
- **Revisi Kak Hellen & Tim (v3 → v4)**:
  - Tabel perbandingan diganti **Opsi A** (*Kenapa Harus Pilih Digidreams? — Satu Tempat Untuk Semua Aktivitasmu*: Nugas & Skripsi, Kerja Remote & Meeting, Nongkrong & Komunitas) di `SpaceSection.tsx`.
  - Tombol **`Cek Live Meja (POS) ↗`** di header bagian 17 Meja + toggle **`3D Live` | `Grid 2D`** dengan *lazy-load* iframe `digidreams.id/live-tables` serta prop `render3DView` bila tim SE ingin menyambungkan komponen 3D native langsung.

## Cara Pasang di VS Code (3 Langkah)
1. Ekstrak zip ini lalu timpa (`replace`) folder `src/` dan file `index.html` di root repo `digidreams-id` kamu.  
   *(Folder `src/data/` dan `public/images/` tidak tersentuh — semua data & foto lama tetap utuh).*
2. Jalankan preview lokal:
   ```bash
   npm run dev
   ```
3. Cek build produksi lalu push ke GitHub untuk auto-deploy Vercel:
   ```bash
   npm run build
   git add . && git commit -m "feat: fusion 2 v4 opsi A + toggle live meja 3d lazy-load" && git push
   ```
