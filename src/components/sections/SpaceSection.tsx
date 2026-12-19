import { useState } from 'react';
import {
  ArrowUpRight,
  Car,
  Clock,
  Droplets,
  Gamepad2,
  Plug,
  Snowflake,
  Sparkles,
  Trees,
  Wifi,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const PHOTOS = [
  { src: '/images/spot-night.jpg', alt: 'Suasana ruang kerja Digidreams di malam hari', caption: 'Malam Produktif', sub: 'Indoor tenang sampai 02:00' },
  { src: '/images/spot-coffee.jpg', alt: 'Kopi yang disajikan di Digidreams', caption: 'Ngopi & Kuliner', sub: 'Racikan kopi & makanan hangat' },
  { src: '/images/spot-camping.jpg', alt: 'Area duduk santai Digidreams', caption: 'Area Santai & Outdoor', sub: 'Angin sore & smoking area' },
  { src: '/images/spot-community.jpg', alt: 'Komunitas berkegiatan di Digidreams', caption: 'Komunitas & Belajar', sub: 'Diskusi bareng & kerja kelompok' },
  { src: '/images/spot-glow.jpg', alt: 'Suasana hangat Digidreams pada malam hari', caption: 'Suasana Malam', sub: 'Lampu hangat anti bikin silau' },
  { src: '/images/spot-afternoon.jpg', alt: 'Interior Digidreams di siang hari', caption: 'Fokus Siang Hari', sub: 'Full AC & cahaya natural' },
] as const;

const FACILITIES = [
  { icon: Wifi, label: 'WiFi Fiber 100 Mbps' },
  { icon: Plug, label: 'Colokan di Setiap Meja' },
  { icon: Car, label: 'Parkir Luas & 100% Gratis' },
  { icon: Clock, label: 'Buka Setiap Hari s/d 02:00 Subuh' },
  { icon: Snowflake, label: 'Full AC & Kursi Ergonomis' },
  { icon: Droplets, label: 'Free Refill Air Mineral' },
  { icon: Gamepad2, label: 'Board Game & Kartu Gratis' },
  { icon: Trees, label: 'Outdoor Smoking Area Luas' },
  { icon: Sparkles, label: 'Musholla & Toilet Bersih' },
] as const;

const COMPARISON = [
  [
    'Fokus & Suasana',
    'Gampang ketiduran & banyak distraksi',
    'Ramai, kurang nyaman buat duduk lama',
    'Indoor tenang Full AC & outdoor luas — auto masuk mode fokus',
  ],
  [
    'Internet & Colokan',
    'WiFi sering lemot atau rebutan',
    'Colokan terbatas, WiFi putus-nyambung',
    'WiFi Fiber 100+ Mbps stabil & colokan pribadi di setiap meja',
  ],
  [
    'Jam Operasional',
    'Bebas tapi rawan mager',
    'Rata-rata tutup jam 21:00–22:00',
    'Buka tiap hari 09:00 – 02:00 subuh — aman buat kebut deadline',
  ],
  [
    'Parkir & Biaya',
    'Gratis tapi cepat bosan sendirian',
    'Menu mahal + bayar parkir terus',
    'Parkir 100% gratis, paket mulai Rp 8.000 & free refill air mineral',
  ],
] as const;

export function SpaceSection() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const visiblePhotos = showAllPhotos ? PHOTOS : PHOTOS.slice(0, 4);

  return (
    <section id="ruang" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">02 — Ruang &amp; Fasilitas</p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-[0.95] text-slate-900 sm:text-5xl">
              Suasana Nyata Buat Fokus, Jeda &amp; Ketemu Teman
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowAllPhotos((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-brand hover:text-brand"
            >
              {showAllPhotos ? 'Tampilkan 4 Foto Utama' : 'Lihat Semua 6 Foto'}
            </button>
            <a
              href={SITE_CONFIG.links.gallery}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
            >
              <span>Galeri 20+ Foto</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Portrait 4:5 Photo Grid */}
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {visiblePhotos.map((photo) => (
            <figure key={photo.src} className="group">
              <div className="overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5">
                <p className="text-sm font-bold text-slate-900">{photo.caption}</p>
                <p className="text-xs text-slate-500">{photo.sub}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Dark Obsidian 9-Facility Bar */}
        <div className="mt-14 rounded-[28px] bg-obsidian p-7 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-volt">Sudah Siap Pakai</p>
              <h3 className="font-display mt-1.5 text-3xl font-extrabold uppercase sm:text-4xl">
                9 Fasilitas Lengkap Tanpa Biaya Tambahan
              </h3>
            </div>
            <p className="text-xs text-slate-400">Tinggal bawa laptop, sisanya sudah beres.</p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map(({ icon: Icon, label }, idx) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/25 text-sky-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-400">0{idx + 1}</p>
                  <p className="text-sm font-semibold text-white">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table (Desktop) + Stacked Cards (Mobile) */}
        <div className="mt-16">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Kenapa Digidreams?</p>
            <h3 className="font-display mt-2 text-3xl font-extrabold uppercase text-slate-900 sm:text-4xl">
              Bandingkan Sendiri Sebelum Berangkat
            </h3>
          </div>

          <div className="mt-7 hidden overflow-hidden rounded-2xl border border-slate-200 md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-[0.06em] text-slate-500">
                  <th scope="col" className="w-[20%] px-5 py-4">Aspek</th>
                  <th scope="col" className="w-[22%] px-5 py-4">Kamar Kos</th>
                  <th scope="col" className="w-[22%] px-5 py-4">Kafe Biasa</th>
                  <th scope="col" className="w-[36%] bg-brand px-5 py-4 text-white">Digidreams Cafe &amp; Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON.map(([aspect, home, cafe, digi]) => (
                  <tr key={aspect}>
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">{aspect}</th>
                    <td className="px-5 py-4 text-slate-600">{home}</td>
                    <td className="px-5 py-4 text-slate-600">{cafe}</td>
                    <td className="bg-brand-light/55 px-5 py-4 font-semibold text-slate-900">{digi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-3 md:hidden">
            {COMPARISON.map(([aspect, home, cafe, digi]) => (
              <div key={aspect} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{aspect}</p>
                <p className="mt-2 text-sm font-semibold text-brand">Digidreams: {digi}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Kamar Kos: {home} · Kafe Biasa: {cafe}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
