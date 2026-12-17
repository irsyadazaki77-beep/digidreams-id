import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function ClosingSection() {
  return (
    <section id="lokasi" className="bg-[#0F172A] text-white">
      <div className="mx-auto max-w-[1140px] px-5 py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm text-slate-300">Datang kapan saja</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Siap Nugas atau Nongkrong Hari Ini?</h2>
          <p className="mt-6 text-base leading-7 text-slate-300">Jl. Jend. Sudirman No. 199, Sukoharjo — Depan Menara Wijaya</p>
          <p className="mt-2 text-sm text-slate-300">Setiap Hari, 09:00 – 02:00 WIB <span className="mx-2 text-slate-500">·</span> Parkir gratis</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="button-primary" href={SITE_CONFIG.links.waReserveTable} target="_blank" rel="noreferrer">Reservasi Meja via WhatsApp <ArrowRight size={16} /></a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10" href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> Petunjuk Arah Google Maps</a>
          </div>
        </div>
      </div>
    </section>
  );
}