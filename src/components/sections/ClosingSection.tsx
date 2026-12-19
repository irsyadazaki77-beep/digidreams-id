import { MapPin, MessageCircle, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const GMAPS_EMBED_URL = `https://maps.google.com/maps?q=Digidreams+Cafe+and+Space+Sukoharjo&ll=${SITE_CONFIG.contact.coordinates.lat},${SITE_CONFIG.contact.coordinates.lng}&z=16&output=embed`;

export function ClosingSection() {
  return (
    <section id="lokasi" className="hero-blue-grid py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-obsidian bg-volt px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-obsidian shadow-[3px_3px_0_#0A0F1E]">
              Buka Setiap Hari · {SITE_CONFIG.operational.hours}
            </span>
            <h2 className="font-display mt-4 text-5xl font-extrabold uppercase leading-[0.92] text-white sm:text-6xl">
              Gas Produktif Hari Ini di Digidreams!
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/95 sm:text-base">
              {SITE_CONFIG.contact.address} ({SITE_CONFIG.contact.landmark}).
            </p>
            <div className="mt-4 flex flex-col gap-2 text-xs font-medium text-white/95">
              {SITE_CONFIG.contact.travelTimes.map((time) => (
                <span key={time} className="inline-flex items-center gap-2">
                  <Navigation className="h-3.5 w-3.5 shrink-0 text-volt" />
                  <span>{time}</span>
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-obsidian bg-white px-6 py-3.5 text-sm font-bold text-obsidian shadow-[4px_4px_0_#0A0F1E] transition-transform hover:-translate-y-0.5 hover:bg-volt"
              >
                <MapPin className="h-4 w-4 text-brand" />
                <span>Buka di Google Maps</span>
              </a>
              <a
                href={SITE_CONFIG.links.waGeneral}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Live Google Maps Embed + Compact Landmark Strip */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-2 border-obsidian bg-white shadow-[8px_8px_0_#0A0F1E]">
              <div className="relative aspect-[16/11] w-full bg-sand">
                <iframe
                  title="Peta Lokasi Digidreams Cafe and Space Sukoharjo"
                  src={GMAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-obsidian px-5 py-3.5 text-xs text-white">
                <span className="font-bold text-volt">Depan Menara Wijaya Sukoharjo</span>
                <span className="text-slate-300">Parkir 100% Gratis · QRIS · VA · Debit · Cash</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
