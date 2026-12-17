import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Star,
  Users,
  Clock,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useLiveTables } from '../../hooks/useLiveTables';
import { useOpenCountdown } from '../../hooks/useOpenCountdown';
import { navigateToHub } from '../../utils/hubNavigation';
import { EditorialButton } from '../ui/EditorialButton';
import { MonoBadge } from '../ui/MonoBadge';

const HERO_FRAMES = [
  {
    id: 'night',
    label: 'Malam Produktif Full House',
    src: '/images/spot-night.jpg',
    caption: 'Main Focus Coworking Hall • Full AC • s/d 02:00 WIB',
  },
  {
    id: 'afternoon',
    label: 'Afternoon Focus Session',
    src: '/images/spot-afternoon.jpg',
    caption: 'Indoor Ergonomis • Colokan Tiap Meja • 100 Mbps',
  },
  {
    id: 'outdoor',
    label: 'Chill Malam di Kursi Camping',
    src: '/images/spot-camping.jpg',
    caption: 'Outdoor Smoking Area Luas • Sukoharjo Night Vibes',
  },
];

const HEADLINE_WORDS = [
  { text: 'Tempat', italic: false },
  { text: 'Nyaman', italic: false },
  { text: 'Buat', italic: false },
  { text: 'Fokus', italic: false },
  { text: 'Nugas', italic: true },
  { text: '&', italic: false },
  { text: 'Nongkrong', italic: false },
  { text: 'Santai.', italic: false },
];

export function HeroSection() {
  const [frameIdx, setFrameIdx] = useState(0);
  const currentFrame = HERO_FRAMES[frameIdx];
  const liveStatus = useOpenCountdown();
  const { stats } = useLiveTables();

  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  return (
    <section
      id="hero-stage"
      ref={sectionRef}
      className="relative border-b border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 pt-8 pb-10 md:pt-14 md:pb-14">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left (7 cols): Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="mb-5"
            >
              <MonoBadge tone="brand" pulseDot>
                SUKOHARJO • {liveStatus.shortCountdown}
              </MonoBadge>
            </motion.div>

            {/* Kinetic Staggered Masked Word Reveal */}
            <h1 className="font-serif text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.08] tracking-[-0.03em] font-extrabold text-[var(--ink-primary)] mb-5 flex flex-wrap gap-x-[0.22em] gap-y-1">
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={`${word.text}-${idx}`} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.03 + idx * 0.035,
                    }}
                    className={`inline-block ${
                      word.italic ? 'text-[var(--accent-primary)]' : ''
                    }`}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.25 }}
              className="text-[15px] md:text-[17px] leading-[1.68] text-[var(--ink-secondary)] max-w-[560px] mb-8"
            >
              Coffee shop &amp; coworking space pilihan di{' '}
              <strong className="text-[var(--ink-primary)] font-semibold">
                Sukoharjo – Solo
              </strong>{' '}
              dengan WiFi fiber{' '}
              <strong className="text-[var(--ink-primary)] font-semibold">100 Mbps</strong>,
              colokan di setiap meja, dan buka sampai{' '}
              <strong className="text-[var(--ink-primary)] font-semibold">02:00 WIB subuh</strong>.
              Lihat denah meja demo, racik minuman, lalu kirim permintaan pesanan via WhatsApp.
            </motion.p>

            {/* Primary & Secondary Liquid Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 130, damping: 18, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3 mb-9"
            >
              <EditorialButton
                variant="brand"
                href="/menu"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHub({ route: '/menu' });
                }}
                className="!px-7 !py-3.5 !text-[14.5px] shadow-[0_12px_30px_rgba(22,100,254,0.28)]"
              >
                Pesan Menu &amp; Space <ArrowRight className="w-4 h-4" />
              </EditorialButton>
              <EditorialButton
                variant="outline"
                href="/meja"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHub({ route: '/meja', spaceTab: 'seating' });
                }}
                className="!px-7 !py-3.5 !text-[14.5px]"
              >
                Lihat Denah Meja Demo 2D / 3D
              </EditorialButton>
            </motion.div>

            {/* Architectural Proof Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-6 border-t border-[var(--border-hairline)] max-w-[540px]">
              <div>
                <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-[13px] sm:text-base font-bold text-[var(--ink-primary)]">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400 shrink-0" />
                  {SITE_CONFIG.operational.rating}/5
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">
                  {SITE_CONFIG.operational.reviewCount} Ulasan Google
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-[13px] sm:text-base font-bold text-[var(--ink-primary)]">
                  <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent-primary)] shrink-0" />
                  {SITE_CONFIG.operational.digizensCount}
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">Member Digizens</div>
              </div>
              <div>
                <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-[13px] sm:text-base font-bold text-[var(--ink-primary)]">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent-sage)] shrink-0" />
                  02:00 WIB
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">Buka Tiap Hari</div>
              </div>
            </div>
          </div>

          {/* Right (5 cols): Clean Editorial Architectural Photo Card */}
          <motion.div
            style={{ y: frameY, scale: frameScale }}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 105, damping: 16, delay: 0.14 }}
            className="lg:col-span-5 relative min-w-0"
          >
            {/* Ambient Breathing Radial Aura */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.05, 1], opacity: [0.42, 0.7, 0.42] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_45%,rgba(22,100,254,0.22),transparent_70%)] blur-2xl"
            />
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 backdrop-blur-xl p-2.5 rounded-[2rem] shadow-[0_24px_60px_rgba(11,23,46,0.14)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#0B172E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentFrame.id}
                    src={currentFrame.src}
                    alt={currentFrame.label}
                    initial={{
                      opacity: 0.4,
                      scale: 1.04,
                      clipPath: 'inset(6% 0% 6% 0% round 20px)',
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      clipPath: 'inset(0% 0% 0% 0% round 20px)',
                    }}
                    exit={{ opacity: 0.3, scale: 0.98 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B172E]/90 via-[#0B172E]/15 to-transparent" />

                {/* Top frame switcher */}
                <div className="absolute top-3.5 right-3.5">
                  <div className="flex gap-1 bg-[#0B172E]/75 backdrop-blur-md p-1 rounded-full border border-white/15">
                    {['Malam', 'Sore', 'Outdoor'].map((label, i) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setFrameIdx(i)}
                        className={`relative px-2.5 py-1 font-mono text-[10px] rounded-full transition-colors cursor-pointer ${
                          frameIdx === i ? 'text-white' : 'text-[#C5D3EB] hover:text-white'
                        }`}
                      >
                        {frameIdx === i && (
                          <motion.span
                            layoutId="hero-frame-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                            className="absolute inset-0 rounded-full bg-[#1664FE]"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom floating glass spec overlay */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-4 rounded-2xl bg-[#0B172E]/84 backdrop-blur-xl border border-white/15 text-[#F4F7FB]">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#34D399] mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                    {stats.available} / {stats.total} MEJA KOSONG LIVE
                  </div>
                  <div className="text-sm font-semibold">{currentFrame.label}</div>
                  <div className="text-xs text-[#C5D3EB] mt-0.5">{currentFrame.caption}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Clean Location Strip */}
        <div className="mt-8 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <a
            href={SITE_CONFIG.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            Jl. Jend. Sudirman No. 199 Sukoharjo (Depan Menara Wijaya)
          </a>
          <span className="font-mono text-[10.5px] text-[var(--ink-muted)]">
            Parkir Gratis • 09:00 – 02:00 WIB • QRIS &amp; Cash
          </span>
        </div>
      </div>
    </section>
  );
}
