import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function ClosingSection() {
  return (
    <section id="lokasi" className="bg-[#111111] text-[#FAF9F6]">
<div className="mx-auto grid max-w-[1160px] gap-10 px-5 py-16 md:py-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.08em] text-white/60">Lokasi &amp; kontak</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Deadline Numpuk? Bikin Kelar Malam Ini di Digidreams.</h2>
          <p className="mt-6 text-base leading-7 text-white/75">{SITE_CONFIG.contact.address} — Depan Menara Wijaya</p>
          <p className="mt-3 text-sm leading-6 text-white/65">{SITE_CONFIG.contact.travelTimes.join(' · ')}</p>
          <p className="mt-2 text-sm text-white/75">09:00 – 02:00 WIB · Parkir Gratis · QRIS &amp; Cash</p>
          <div className="mt-9 flex flex-wrap gap-3">
<a className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FAF9F6] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-stone-200" href={SITE_CONFIG.links.waReserveTable} target="_blank" rel="noopener noreferrer">Reservasi via WhatsApp <ArrowRight size={16} /></a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-[#FAF9F6] transition-colors hover:border-white hover:bg-white/10" href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} /> Buka Google Maps</a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <iframe
            src={`https://maps.google.com/maps?q=${SITE_CONFIG.contact.coordinates.lat},${SITE_CONFIG.contact.coordinates.lng}&z=16&output=embed`}
            className="h-[280px] w-full rounded-2xl border border-white/15 sm:h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Digidreams Cafe and Space Sukoharjo"
          />
        </div>
      </div>
    </section>
  );
}