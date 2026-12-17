import { Check, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../data/siteConfig';
import { EditorialButton } from '../ui/EditorialButton';
import { Reveal } from '../ui/Reveal';

const TRUST_POINTS = [
  'Tanpa Biaya Booking Tersembunyi',
  'Buka Setiap Hari 09:00 – 02:00 WIB',
  'WiFi 100 Mbps & Colokan Standby',
  'Free Refill Air Mineral & Menu Lengkap',
];

export function ClosingCta() {
  return (
    <section className="relative bg-[#1664FE] text-white overflow-hidden">
      {/* Subtle Ambient Floating Light Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], scale: [1, 1.07, 1] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 8.5, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#0B172E]/25 blur-3xl"
      />
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24 text-center">
        <Reveal>
          <div className="inline-block px-3.5 py-1 rounded-full bg-white/15 border border-white/35 font-mono text-[11px] uppercase tracking-[0.12em] text-white mb-5">
            KUNJUNGI DIGIDREAMS SUKOHARJO
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] leading-[1.1] tracking-[-0.025em] font-extrabold max-w-3xl mx-auto mb-5">
            Deadline Numpuk? Bikin Kelar <em>Malam Ini</em> di Digidreams.
          </h2>

          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed mb-8">
            Gak perlu bingung cari tempat kerja yang nyaman dan buka sampai larut. Datang langsung
            tanpa ribet atau amankan spot favoritmu via WhatsApp sekarang.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <EditorialButton
              variant="primary"
              href={SITE_CONFIG.links.waReserveTable}
              target="_blank"
              rel="noopener noreferrer"
              className="!bg-[#0B172E] !text-white !border-[#0B172E] hover:!bg-[#060E1E] !px-6 !py-3"
            >
              <MessageCircle className="w-4 h-4" /> Reservasi via WhatsApp
            </EditorialButton>
            <EditorialButton
              variant="outline"
              href={SITE_CONFIG.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="!bg-[#0B172E]/25 !border-white/75 !text-white hover:!bg-[#0B172E]/45 !px-6 !py-3"
            >
              <MapPin className="w-4 h-4" /> Petunjuk Arah Google Maps
            </EditorialButton>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto pt-8 border-t border-white/30 text-left sm:text-center">
            {TRUST_POINTS.map((point) => (
              <div
                key={point}
                className="inline-flex items-center sm:justify-center gap-2 font-mono text-[11px] text-white/95"
              >
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
