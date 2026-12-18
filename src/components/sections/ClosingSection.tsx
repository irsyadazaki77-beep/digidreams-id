import { MapPin, MessageCircle, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function ClosingSection() {
  return (
    <section id="lokasi" className="hero-blue-grid py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-volt">
              Buka Setiap Hari · {SITE_CONFIG.operational.hours}
            </p>
            <h2 className="font-display mt-2 text-5xl font-extrabold uppercase leading-[0.92] text-white sm:text-6xl">
              Gas Produktif Hari Ini di Digidreams!
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
              {SITE_CONFIG.contact.address} ({SITE_CONFIG.contact.landmark}).
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-white/85">
              {SITE_CONFIG.contact.travelTimes.map((time) => (
                <span key={time} className="inline-flex items-center gap-1.5">
                  <Navigation className="h-3.5 w-3.5 text-volt" />
                  {time}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-cream"
              >
                <MapPin className="h-4 w-4 text-brand" />
                <span>Buka di Google Maps</span>
              </a>
              <a
                href={SITE_CONFIG.links.waGeneral}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-volt">Patokan Utama</p>
                  <p className="mt-1 text-base font-bold text-white">Depan Menara Wijaya Sukoharjo</p>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] text-white">
                  -7.6817, 110.8351
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm text-white/90">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/75">Jam Buka</dt>
                  <dd className="font-semibold">{SITE_CONFIG.operational.hours}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/75">WhatsApp</dt>
                  <dd className="font-semibold">{SITE_CONFIG.contact.whatsappDisplay}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/75">Pembayaran</dt>
                  <dd className="font-semibold">QRIS · VA · Debit · Cash</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/75">Parkir</dt>
                  <dd className="font-semibold text-volt">100% Gratis (Motor &amp; Mobil)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
