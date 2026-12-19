# Digidreams Cafe & Space — Fusion 2 (Production React/Vite Drop-In)

Paket ini berisi implementasi **Fusion 2** yang sudah dirapikan 100% sesuai struktur repo `digidreams-id` (`React 19 + TypeScript + Tailwind CSS v4 + lucide-react`), memakai seluruh data asli dari `src/data/*` dan 36 gambar asli dari `public/images/*`.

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
   git add . && git commit -m "feat: redesign fusion 2 bold electric blue + stickman wfc" && git push
   ```
