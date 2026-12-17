import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function HeroSection() {
  return (
    <section id="top" className="bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div>
          <p className="mb-6 text-sm text-stone-500">Sukoharjo <span aria-hidden="true">•</span> Buka 09:00 – 02:00 WIB</p>
          <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[58px]">
            Ngopi &amp; Nugas Nyaman Sampai Subuh.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-stone-600">
            Digidreams Cafe &amp; Space, di depan Menara Wijaya Sukoharjo. Nikmati WiFi fiber 100 Mbps dan colokan di setiap meja.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a className="button-primary" href="#menu">Lihat Menu <ArrowRight size={16} /></a>
            <a className="text-sm font-medium text-stone-600 underline-offset-4 hover:text-[#1664FE] hover:underline" href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noreferrer">
              Buka Google Maps
            </a>
          </div>
        </div>
        <img
          src="/images/spot-afternoon.jpg"
          alt="Suasana ruang indoor Digidreams Cafe & Space pada sore hari"
          fetchPriority="high"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  );
}