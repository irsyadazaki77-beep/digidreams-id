# Digidreams Cafe & Space

Website single-page editorial untuk Digidreams Cafe & Space di Sukoharjo. Dibangun dengan React, TypeScript, Vite, Tailwind CSS, dan Lucide icons.

## Mulai lokal

Jalankan `npm ci`, lalu `npm run dev` untuk development server.

Perintah verifikasi: `npm run lint`, `npm run build`, dan `npm run preview`. Build produksi tersedia di `dist/`. Deployment disiapkan untuk Vercel; `vercel.json` me-rewrite request route ke entry SPA.

## Struktur halaman

Seluruh konten utama berada dalam satu halaman dan dinavigasi dengan anchor scroll biasa:

- `#ruang` — foto suasana dan fasilitas.
- `#menu` — kategori menu, harga, daftar pilihan, dan ringkasan permintaan melalui WhatsApp.
- `#ekosistem` — Digizens, layanan digital, ulasan, dan FAQ.
- `#lokasi` — alamat, jam buka, reservasi, dan petunjuk arah.

`src/App.tsx` menyusun halaman; section ada di `src/components/sections/`, navbar dan footer di `src/components/layout/`. Data menu ada di `src/data/menu.ts`, testimoni/FAQ di `src/data/testimonialsFaq.ts`, dan tautan bisnis di `src/data/siteConfig.ts`. Foto dan logo disajikan dari `public/images/`.

## Catatan pemesanan

Daftar menu di halaman menghitung perkiraan total di browser, kemudian membuat pesan dan membuka WhatsApp ke nomor pada `SITE_CONFIG.contact.whatsappNumber`. Pengunjung tetap harus mengirim pesan dan menunggu konfirmasi staf. Ini bukan checkout atau integrasi POS dan tidak memproses pembayaran maupun validasi stok.

Tidak ada variabel environment aplikasi yang dibutuhkan saat ini. Jangan simpan rahasia di variabel `VITE_*`; nilainya menjadi bagian bundle browser.