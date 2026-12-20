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
  { src: '/images/spot-night.jpg', alt: 'Suasana ruang kerja Digidreams di malam hari', caption: 'Malam Produktif', sub: 'Indoor tenang sampai 02:00', pos: 'object-center' },
  { src: '/images/spot-coffee.jpg', alt: 'Kopi yang disajikan di Digidreams', caption: 'Ngopi & Kuliner', sub: 'Racikan kopi & makanan hangat', pos: 'object-center' },
  { src: '/images/spot-camping.jpg', alt: 'Area duduk santai Digidreams', caption: 'Area Santai & Outdoor', sub: 'Angin sore & smoking area', pos: 'object-top' },
  { src: '/images/spot-community.jpg', alt: 'Komunitas berkegiatan di Digidreams', caption: 'Komunitas & Belajar', sub: 'Diskusi bareng & kerja kelompok', pos: 'object-center' },
  { src: '/images/spot-glow.jpg', alt: 'Suasana hangat Digidreams pada malam hari', caption: 'Suasana Malam', sub: 'Lampu hangat anti bikin silau', pos: 'object-center' },
  { src: '/images/spot-afternoon.jpg', alt: 'Interior Digidreams di siang hari', caption: 'Fokus Siang Hari', sub: 'Full AC & cahaya natural', pos: 'object-center' },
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

const QUICK_PROFILES = [
  {
    icon: BookOpen,
    label: 'Nugas & Skripsi',
    cta: 'Paket Pelajar Rp 8rb',
    targetId: 'menu',
    menuTab: 'coworking' as const,
  },
  {
    icon: Laptop,
    label: 'Kerja Remote & Meeting',
    cta: 'Pilih Meja Indoor AC',
    targetId: 'meja',
    menuTab: null,
  },
  {
    icon: Coffee,
    label: 'Nongkrong & Komunitas',
    cta: 'Lihat Kombo Hemat',
    targetId: 'menu',
    menuTab: 'combos' as const,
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
    <section id="ruang" className="bg-white py-11 sm:py-14">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center rounded-full border border-brand/15 bg-brand-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
              02 — Ruang &amp; Fasilitas
            </span>
            <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              Suasana Nyata Buat Fokus, Jeda &amp; Ketemu Teman
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setShowAllPhotos((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-cream px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              {showAllPhotos ? 'Tampilkan 4 Foto Utama' : 'Lihat Semua 6 Foto'}
            </button>
            <a
              href={SITE_CONFIG.links.gallery}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline"
            >
              <span>Galeri 20+ Foto</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Framed Editorial 4:5 Photo Grid */}
        <div className={`mt-6 grid grid-cols-2 gap-3.5 sm:gap-4 ${showAllPhotos ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {visiblePhotos.map((photo, index) => (
            <figure
              key={photo.src}
              className="card-clean group overflow-hidden rounded-2xl bg-cream"
            >
              <div className="relative overflow-hidden border-b border-obsidian/8 bg-sand">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`aspect-[4/5] w-full object-cover ${photo.pos} transition-transform duration-300 group-hover:scale-105`}
                />
                <span className="absolute left-2.5 top-2.5 rounded-md bg-obsidian/80 px-2 py-0.5 font-mono text-[10px] font-bold text-volt backdrop-blur-xs">
                  0{index + 1}
                </span>
              </div>
              <figcaption className="px-3.5 py-2.5">
                <p className="text-sm font-bold text-obsidian">{photo.caption}</p>
                <p className="text-xs text-slate-600">{photo.sub}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Compact Warm-Cream 9-Facility Panel + Quick Activity Shortcuts (eliminates repetitive 3rd block) */}
        <div className="panel-clean mt-8 rounded-3xl bg-white p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 border-b border-obsidian/10 pb-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-obsidian/10 bg-cream px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-obsidian">
                Sudah Siap Pakai
              </span>
              <h3 className="font-display mt-2 text-3xl font-extrabold uppercase text-obsidian sm:text-4xl">
                9 Fasilitas Lengkap Tanpa Biaya Tambahan
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-600">Tinggal bawa laptop, sisanya sudah beres.</p>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-obsidian/10 bg-cream/65 px-4 py-3 transition-colors hover:border-brand/40 hover:bg-cream"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-sm font-semibold text-obsidian">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-2.5 border-t border-obsidian/10 pt-5 md:grid-cols-3">
            {QUICK_PROFILES.map(({ icon: Icon, label, cta, targetId, menuTab }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSegmentJump(targetId, menuTab)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-obsidian/10 bg-cream/65 px-4 py-3 text-left transition-colors hover:border-brand hover:bg-brand-light/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian text-volt">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-obsidian">{label}</p>
                    <p className="text-[11px] font-semibold text-brand">{cta}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
