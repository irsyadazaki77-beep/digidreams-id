# Digidreams Cafe & Space — Fusion 2 v5 (Final QA Verified Drop-In)

Paket ini berisi versi lengkap **Fusion 2 v5** yang sudah diverifikasi menyeluruh lewat QA Ronde 1–3, mencakup **Live Meja 3D (`LiveTable3D.tsx`)** yang dirancang 1:1 mengikuti tata letak asli Digidreams (`Meja Utama 4`, `Area Lesehan 3`, `Sofa L Electric Blue 3`, `Partisi Kaca Geser`, `Semi-Outdoor 2`, `Outdoor Depan 2`, `Trotoar 3`), serta seluruh perbaikan UI & konsistensi data.

## Semua Pembaruan di v5
1. **Live Meja 3D Akurat & Anti-WSOD (`LiveTable3D.tsx` + `SeatingSection.tsx`):**
   - Proporsi 4 zona & 17 meja mengikuti denah asli `digidreams.id/live-tables` (dinding cutaway dark navy, 3 poster dinding belakang, pilar tengah, Sofa L Electric Blue, partisi kaca berbingkai hitam + pintu geser animasi `E`, tanaman pot semi-outdoor, dek kayu, dan trotoar kanstin hitam-putih).
   - Pin HTML 3D-to-2D yang klik-sinkron ke kartu detail meja di kanan, plus kontrol `Mode Tamu` (WASD + Space + Shift), `Pintu Masuk`, `Siang Terang` / `Sore Hangat`, `Reset 3D`, dan zoom `+`/`-`.
   - Dimuat *lazy-load* (`React.lazy`) dan dibungkus `Live3DErrorBoundary` + cek WebGL `try/catch` sehingga tidak pernah crash layar putih.
2. **Perbaikan QA Lengkap:**
   - Logo navbar pakai `/images/logo-light.png` (kontras tajam di latar putih dari `scroll = 0`).
   - Ikon `Wind` untuk zona `Outdoor Smoking` (bukan salju AC).
   - Tombol `Kosongkan` & `Kirim Pesanan via WhatsApp` otomatis `disabled` saat keranjang kosong.
   - Baris kedua logo partner rata tengah (`flex-wrap justify-center`).
   - Konsistensi nilai 100%: `4.7/5 (85+ ulasan)` sinkron dengan Google Maps embed & `100+ Mbps` seragam di semua section (termasuk badge & marquee Hero).

## Cara Pasang di VS Code
1. Pastikan `three` dan `@types/three` sudah terpasang (skip jika sebelumnya sudah di-install):
   ```bash
   npm install three @types/three
   ```
2. Ekstrak zip ini lalu timpa (`replace`) folder `src/` dan file `index.html` di root repo `digidreams-id` kamu.  
   *(File `src/data/menu.ts`, `src/data/testimonialsFaq.ts`, dan `public/images/*` tetap aman tidak terhapus).*
3. Cek preview & build lalu push ke GitHub:
   ```bash
   npm run build
   git add . && git commit -m "feat: fusion 2 v5 live meja 3d akurat + full qa fixes" && git push
   ```
