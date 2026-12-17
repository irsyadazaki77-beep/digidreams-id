import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function ClosingSection() {
  return (
    <section id="lokasi" className="bg-[#141210] text-white">
      <div className="mx-auto grid max-w-[1140px] gap-10 px-5 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-sm text-stone-300">Datang kapan saja</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Siap Nugas atau Nongkrong Hari Ini?</h2>
          <p className="mt-6 text-base leading-7 text-stone-300">Jl. Jend. Sudirman No. 199, Sukoharjo — Depan Menara Wijaya</p>
          <p className="mt-2 text-sm text-stone-300">Setiap Hari, 09:00 – 02:00 WIB <span className="mx-2 text-stone-500">·</span> Parkir gratis</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="button-primary" href={SITE_CONFIG.links.waReserveTable} target="_blank" rel="noreferrer">Reservasi Meja via WhatsApp <ArrowRight size={16} /></a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10" href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> Petunjuk Arah Google Maps</a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <iframe
            src={`https://maps.google.com/maps?q=${SITE_CONFIG.contact.coordinates.lat},${SITE_CONFIG.contact.coordinates.lng}&z=16&output=embed`}
            className="h-[260px] w-full rounded-2xl border border-white/15 sm:h-[300px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Digidreams Cafe and Space Sukoharjo"
          />
        </div>
      </div>
    </section>
  );
}