import { motion } from 'framer-motion';
import {
  Wifi,
  Plug,
  Car,
  Moon,
  Wind,
  Droplet,
  Gamepad2,
  Trees,
  Sparkles,
} from 'lucide-react';
import { FACILITIES, type FacilityItem } from '../../data/facilities';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const ICON_MAP: Record<FacilityItem['iconKey'], typeof Wifi> = {
  wifi: Wifi,
  plug: Plug,
  parking: Car,
  moon: Moon,
  wind: Wind,
  droplet: Droplet,
  gamepad: Gamepad2,
  trees: Trees,
  sparkles: Sparkles,
};

export function FacilitiesLedger() {
  const wifi = FACILITIES[0];
  const nightOwls = FACILITIES[3];
  const middleItems = [FACILITIES[1], FACILITIES[2], FACILITIES[4], FACILITIES[5]];
  const bottomItems = [FACILITIES[6], FACILITIES[7], FACILITIES[8]];

  return (
    <section
      id="facilities"
      className="bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-16 md:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            kicker="FASILITAS KAFE & COWORKING"
            title={
              <>
                Segala Kebutuhan Nugas &amp; Kerjamu,{' '}
                <em className="text-[var(--accent-primary)]">Siap Pakai.</em>
              </>
            }
            description="Setiap sudut didesain agar kamu bisa fokus berkarya tanpa distraksi teknis. Datang, colok, langsung produktif."
          />
        </Reveal>

        {/* Asymmetric Dynamic Bento Showcase */}
        <div className="grid lg:grid-cols-12 gap-4 mb-4">
          {/* Featured Bento 1: WiFi 100 Mbps Dark Navy Card (7 cols) */}
          <Reveal className="lg:col-span-7">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative h-full overflow-hidden rounded-[2rem] bg-[#0B172E] text-[#F4F7FB] p-7 sm:p-8 border border-white/15 flex flex-col justify-between shadow-xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-35 bg-[#1664FE]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 font-mono text-[10.5px] uppercase tracking-wider text-[#34D399]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                  {wifi.tag}
                </span>
                <Wifi className="w-6 h-6 text-[#3B82FF]" />
              </div>

              <div className="relative z-10">
                <h3 className="font-serif text-3xl sm:text-4xl text-white mb-2">
                  {wifi.title}
                </h3>
                <p className="text-sm text-[#C5D3EB] leading-relaxed max-w-xl mb-6">
                  {wifi.description}
                </p>

                {/* Visual Animated Signal Bars */}
                <div className="flex items-end justify-between gap-4 pt-4 border-t border-white/10">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4]">
                      DEDICATED FIBER
                    </div>
                    <div className="font-mono text-2xl font-bold text-[#3B82FF]">100+ Mbps</div>
                  </div>
                  <div className="flex items-end gap-1.5 h-8" aria-hidden="true">
                    {[40, 58, 72, 88, 100].map((h, i) => (
                      <motion.span
                        key={h}
                        animate={{ scaleY: [0.82, 1, 0.85] }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          delay: i * 0.15,
                          ease: 'easeInOut',
                        }}
                        style={{ height: `${h}%`, originY: 1 }}
                        className="w-2 rounded-full bg-[#34D399]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Featured Bento 2: Buka s/d 02:00 Subuh Cobalt Card (5 cols) */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative h-full overflow-hidden rounded-[2rem] bg-[#1664FE] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-[#0B172E]/30 border border-white/20 font-mono text-[10.5px] uppercase tracking-wider">
                  {nightOwls.tag}
                </span>
                <Moon className="w-6 h-6 text-white" />
              </div>

              <div>
                <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                  09:00 — 02:00
                </div>
                <h3 className="text-xl font-bold mb-2">{nightOwls.title}</h3>
                <p className="text-sm text-white/90 leading-relaxed">{nightOwls.description}</p>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* Middle Row: 4 Compact Interactive Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {middleItems.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <Reveal key={item.number} delay={idx * 0.04}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="group h-full p-5 sm:p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--bg-surface)] flex items-center justify-center text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-bold text-[var(--ink-primary)] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Row: 3 Lifestyle & Comfort Strip Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {bottomItems.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <Reveal key={item.number} delay={idx * 0.04}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="h-full p-5 sm:p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-start gap-4 hover:border-[var(--accent-primary)]/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold mb-0.5">
                      {item.tag}
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[var(--ink-primary)] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
