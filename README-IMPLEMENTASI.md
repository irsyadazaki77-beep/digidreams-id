# Digidreams Cafe & Space — Fusion 2 v6 (Benchmark UX Edition)

Paket lengkap **Fusion 2 v6** yang menggabungkan seluruh perbaikan QA + user testing awam (v1–v5.2) dengan 4 upgrade UX berbasis benchmark industri (**Fore Coffee**, **Blue Bottle**, **Baymard Institute**, **GoWork**, **WeWork**):

1. **Kustomisasi Minuman Lengkap (`MenuSection.tsx` + `CartOverlay.tsx`):** Mengaktifkan data `BREW_TEMPS`, `BREW_SIZES`, `BREW_ICE_LEVELS`, `BREW_SUGAR_LEVELS`, `BREW_ADDONS`, dan `flavorTag` dari `src/data/menu.ts` agar pelanggan bisa pilih Iced/Hot, ukuran, level es/gula, serta add-on sebelum masuk keranjang WA.
2. **Dual Split-Photo Paket Kombo (`MenuSection.tsx`):** Setiap kartu Kombo Hemat menampilkan 2 foto asli isi paket sekaligus (mis. Kopi + Mix Platter, Katsu + Salted Caramel, Ruang Kerja + Kopi Susu Aren) dengan badge `+`.
3. **Pintasan Interaktif Kartu Opsi A (`SpaceSection.tsx`):** 3 kartu segmen (*Nugas & Skripsi*, *Kerja Remote & Meeting*, *Nongkrong & Komunitas*) kini langsung mengarahkan ke tab *Paket Meja Kerja*, *17 Meja*, atau *Kombo Hemat*.
4. **Hierarki Member-First (`EcosystemSection.tsx`):** *Member Gratis Digizens (Diskon 10%)* menjadi fokus utama Section 04, sementara *Jasa Website* & *LulusKerja.id* tampil lebih ringkas sebagai *Layanan Mitra & Komunitas* di bawahnya.
5. **Live Meja 3D Akurat & Anti-WSOD (`LiveTable3D.tsx` + `SeatingSection.tsx`):** Tetap siap disambungkan ke data kasir lewat prop `liveStatusMap` atau komponen 3D native via `render3DView`.

## Cara Pasang di VS Code
1. Pastikan `three` dan `@types/three` sudah terpasang:
   ```bash
   npm install three @types/three
   ```
2. Ekstrak zip ini lalu timpa (`replace`) folder `src/` dan file `index.html` di root repo `digidreams-id` kamu.
3. Build & push ke GitHub:
   ```bash
   npm run build
   git add . && git commit -m "feat: fusion 2 v6 drink customizer, dual combo photo, opsi A shortcuts & member-first UX" && git push
   ```
