import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function HeroSection() {
  return (
    <section id="top" className="bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-[1160px] items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.08em] text-stone-500">Sukoharjo – Solo · Buka 09:00 – 02:00 WIB</p>
          <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[58px]">
            Tempat Nyaman Buat Fokus Nugas &amp; Nongkrong Santai.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-[1.75] text-stone-600">
            Coffee shop &amp; coworking space di depan Menara Wijaya Sukoharjo dengan WiFi fiber 100 Mbps, colokan tiap meja, dan buka sampai 02:00 WIB. Cek area meja dan ajukan pesanan menu dengan mudah.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="button-primary" href="#menu">Pesan Menu &amp; Space <ArrowRight size={16} /></a>
            <a className="inline-flex items-center justify-center rounded-lg border border-[#E5E3DC] px-5 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]" href="#meja">Cek Denah Meja</a>
          </div>
          <dl className="mt-10 grid grid-cols-3 divide-x divide-[#E5E3DC] border-t border-[#E5E3DC] pt-6">
            <div className="pr-3"><dt className="text-xs leading-5 text-stone-500">Ulasan Google</dt><dd className="mt-1 text-sm font-semibold text-[#111111]">{SITE_CONFIG.operational.rating}/5 ({SITE_CONFIG.operational.reviewCount})</dd></div>
            <div className="px-3"><dt className="text-xs leading-5 text-stone-500">Komunitas</dt><dd className="mt-1 text-sm font-semibold text-[#111111]">{SITE_CONFIG.operational.digizensCount} Digizens</dd></div>
            <div className="pl-3"><dt className="text-xs leading-5 text-stone-500">Jam buka</dt><dd className="mt-1 text-sm font-semibold text-[#111111]">s/d 02:00 WIB</dd></div>
          </dl>
        </div>
        <img
          src="/images/spot-afternoon.jpg"
          alt="Suasana ruang indoor Digidreams Cafe & Space pada sore hari"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          width={1200}
          height={900}
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  );
}