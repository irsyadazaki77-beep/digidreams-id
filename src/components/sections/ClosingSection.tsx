import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const GMAPS_EMBED_URL = `https://maps.google.com/maps?q=${SITE_CONFIG.contact.coordinates.lat},${SITE_CONFIG.contact.coordinates.lng}&hl=id&z=16&output=embed`;

export function ClosingSection() {
  const [copiedAddr, setCopiedAddr] = useState(false);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.contact.address);
      } else {
        const input = document.createElement('textarea');
        input.value = SITE_CONFIG.contact.address;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 2200);
    } catch {
      setCopiedAddr(false);
    }
  };

  return (
    <section id="lokasi" className="hero-blue-grid py-11 text-white sm:py-14">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="grid items-center gap-7 lg:grid-cols-12">
          <div data-reveal="" className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xs">
              <span className={`h-2 w-2 rounded-full ${SITE_CONFIG.operational.banner.mode === 'renovation' ? 'bg-amber-300' : 'bg-volt'}`} />
              {SITE_CONFIG.operational.banner.mode === 'renovation'
                ? 'Tutup Sementara · Estimasi Buka 21 Des 2026'
                : `Buka Setiap Hari · ${SITE_CONFIG.operational.hours}`}
            </span>
            <h2 className="font-display mt-3 text-5xl font-extrabold uppercase leading-[0.92] text-white sm:text-6xl">
              {SITE_CONFIG.operational.banner.mode === 'renovation'
                ? 'Sampai Jumpa Setelah Renovasi'
                : 'Gas Produktif Hari Ini di Digidreams!'}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/95 sm:text-base">
              {SITE_CONFIG.contact.address} ({SITE_CONFIG.contact.landmark}).
            </p>
            <div className="mt-3.5 flex flex-col gap-1.5 text-xs font-medium text-white/95">
              {SITE_CONFIG.contact.travelTimes.map((time) => (
                <span key={time} className="inline-flex items-center gap-2">
                  <Navigation className="h-3.5 w-3.5 shrink-0 text-volt" />
                  <span>{time}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-obsidian shadow-lg shadow-obsidian/20 hover:-translate-y-0.5 hover:bg-volt"
              >
                <MapPin className="h-4 w-4 text-brand" />
                <span>{SITE_CONFIG.operational.banner.mode === 'renovation' ? 'Lihat Lokasi Digidreams' : 'Buka di Google Maps'}</span>
              </a>
              <a
                href={SITE_CONFIG.links.waGeneral}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="btn-press inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                {copiedAddr ? <Check className="h-3.5 w-3.5 text-volt" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedAddr ? 'Alamat Tersalin' : 'Salin Alamat'}</span>
              </button>
            </div>
          </div>

          {/* Live Google Maps Embed + Compact Landmark Strip */}
          <div data-reveal="" data-delay="1" className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/25 bg-white shadow-2xl">
              <div className="relative aspect-[16/10] w-full bg-sand">
                <iframe
                  title="Peta Lokasi Digidreams Cafe and Space Sukoharjo"
                  src={GMAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-obsidian px-5 py-3 text-xs text-white">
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
