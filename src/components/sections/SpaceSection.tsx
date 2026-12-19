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
    accentBar: 'bg-brand',
    iconBox: 'bg-brand text-white',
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
    accentBar: 'bg-obsidian',
    iconBox: 'bg-obsidian text-volt',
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
    accentBar: 'bg-volt',
    iconBox: 'bg-volt text-obsidian border border-obsidian/20',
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
            <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-brand-light px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand">
              02 — Ruang &amp; Fasilitas
            </span>
            <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              Suasana Nyata Buat Fokus, Jeda &amp; Ketemu Teman
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowAllPhotos((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 bg-cream px-4 py-2 text-xs font-bold text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-white"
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
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {visiblePhotos.map((photo, index) => (
            <figure
              key={photo.src}
              className="card-tactile group overflow-hidden rounded-2xl bg-cream"
            >
              <div className="relative overflow-hidden border-b border-obsidian/10 bg-sand">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 rounded-md border border-white/25 bg-obsidian/85 px-2 py-0.5 font-mono text-[10px] font-bold text-volt backdrop-blur-xs">
                  0{index + 1}
                </span>
              </div>
              <figcaption className="px-3.5 py-3">
                <p className="text-sm font-bold text-obsidian">{photo.caption}</p>
                <p className="text-xs text-slate-600">{photo.sub}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Dark Obsidian Blueprint 9-Facility Showcase */}
        <div className="obsidian-grid mt-14 rounded-[28px] border-2 border-obsidian p-7 text-white shadow-[8px_8px_0_rgba(22,100,254,0.22)] sm:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-volt px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-obsidian">
                Sudah Siap Pakai
              </span>
              <h3 className="font-display mt-3 text-3xl font-extrabold uppercase sm:text-4xl">
                9 Fasilitas Lengkap Tanpa Biaya Tambahan
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-300">Tinggal bawa laptop, sisanya sudah beres.</p>
          </div>

          <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map(({ icon: Icon, label }, idx) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 transition-colors hover:border-volt/50 hover:bg-white/[0.08]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/30 text-volt">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-volt/85">0{idx + 1}</p>
                  <p className="text-sm font-semibold text-white">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Opsi A: Kenapa Harus Pilih Digidreams? — Color-Coded Tactile Segment Cards */}
        <div className="mt-16">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-obsidian/20 bg-volt px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-obsidian">
              Kenapa Harus Pilih Digidreams?
            </span>
            <h3 className="font-display mt-3 text-3xl font-extrabold uppercase text-obsidian sm:text-4xl">
              Satu Tempat Untuk Semua Aktivitasmu
            </h3>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {WHY_DIGIDREAMS.map(({ code, icon: Icon, accentBar, iconBox, title, description, highlights, ctaLabel, action }) => (
              <article
                key={code}
                className="card-tactile flex flex-col justify-between overflow-hidden rounded-3xl bg-cream"
              >
                <div className={`h-2 w-full ${accentBar}`} />
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconBox}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                        {code}
                      </span>
                    </div>
                    <h4 className="font-display mt-5 text-2xl font-extrabold uppercase text-obsidian">
                      {title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-6 text-slate-700">{description}</p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-obsidian/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-obsidian/15 bg-white px-2.5 py-1 text-[11px] font-bold text-obsidian"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSegmentJump(action.targetId, action.menuTab)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand transition-colors hover:text-obsidian"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
