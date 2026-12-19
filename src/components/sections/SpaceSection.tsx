import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Car,
  Clock,
  Coffee,
  Droplets,
  Gamepad2,
  Laptop,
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
  { icon: Wifi, label: 'WiFi Fiber 100+ Mbps' },
  { icon: Plug, label: 'Colokan di Setiap Meja' },
  { icon: Car, label: 'Parkir Luas & 100% Gratis' },
  { icon: Clock, label: 'Buka Setiap Hari s/d 02:00 Subuh' },
  { icon: Snowflake, label: 'Full AC & Kursi Ergonomis' },
  { icon: Droplets, label: 'Free Refill Air Mineral' },
  { icon: Gamepad2, label: 'Board Game & Kartu Gratis' },
  { icon: Trees, label: 'Outdoor Smoking Area Luas' },
  { icon: Sparkles, label: 'Musholla & Toilet Bersih' },
] as const;

const WHY_DIGIDREAMS = [
  {
    code: '01 / BELAJAR',
    icon: BookOpen,
    title: 'Nugas & Skripsi',
    description:
      'Paket pelajar mulai Rp 8.000, WiFi fiber 100+ Mbps stabil, dan aman buat maraton deadline sampai 02:00 subuh.',
    highlights: ['Mulai Rp 8.000', 'WiFi 100+ Mbps', 'Buka s/d 02:00'],
    ctaLabel: 'Lihat Paket Pelajar (Rp 8rb)',
    action: { targetId: 'menu', menuTab: 'coworking' as const },
  },
  {
    code: '02 / KERJA',
    icon: Laptop,
    title: 'Kerja Remote & Meeting',
    description:
      'Ruangan indoor Full AC tenang, kursi ergonomis, serta stopkontak pribadi di tiap meja biar kerja makin fokus.',
    highlights: ['Indoor Full AC', 'Kursi Ergonomis', 'Colokan Pribadi'],
    ctaLabel: 'Pilih Meja Indoor AC',
    action: { targetId: 'meja', menuTab: null },
  },
  {
    code: '03 / KOMUNITAS',
    icon: Coffee,
    title: 'Nongkrong & Komunitas',
    description:
      'Pilihan area lesehan, sofa L, sampai outdoor smoking luas—lengkap dengan board game gratis dan kopi enak.',
    highlights: ['Area Lesehan', 'Outdoor Luas', 'Board Game Gratis'],
    ctaLabel: 'Lihat Kombo Hemat',
    action: { targetId: 'menu', menuTab: 'combos' as const },
  },
] as const;

export function SpaceSection() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const visiblePhotos = showAllPhotos ? PHOTOS : PHOTOS.slice(0, 4);

  const handleSegmentJump = (targetId: string, menuTab: 'combos' | 'coworking' | null) => {
    if (menuTab) {
      window.dispatchEvent(new CustomEvent('digidreams:switch-menu-tab', { detail: menuTab }));
    }
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

        {/* Opsi A: Kenapa Harus Pilih Digidreams? — Interactive Segment Shortcut Cards (WeWork / GoWork Standard) */}
        <div className="mt-16">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">
              Kenapa Harus Pilih Digidreams?
            </p>
            <h3 className="font-display mt-2 text-3xl font-extrabold uppercase text-slate-900 sm:text-4xl">
              Satu Tempat Untuk Semua Aktivitasmu
            </h3>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {WHY_DIGIDREAMS.map(({ code, icon: Icon, title, description, highlights, ctaLabel, action }) => (
              <article
                key={code}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:border-brand/40 hover:bg-white hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-light text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      {code}
                    </span>
                  </div>
                  <h4 className="font-display mt-5 text-2xl font-extrabold uppercase text-slate-900">
                    {title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{description}</p>
                </div>

                <div className="mt-6 space-y-4 border-t border-slate-200/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSegmentJump(action.targetId, action.menuTab)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand transition-colors hover:text-brand-dark"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
