import { motion } from 'framer-motion';
import { COMMUNITY_INSTITUTIONS } from '../../data/stories';

export function CommunityTicker() {
  const rowOne = [...COMMUNITY_INSTITUTIONS.slice(0, 7), ...COMMUNITY_INSTITUTIONS.slice(0, 7)];
  const rowTwo = [...COMMUNITY_INSTITUTIONS.slice(6), ...COMMUNITY_INSTITUTIONS.slice(6)];

  return (
    <section className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] py-10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-6 items-center">
        {/* Left Title & Copy */}
        <div className="lg:col-span-4 lg:pr-6 lg:border-r lg:border-[var(--border-hairline)]">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--accent-primary)] font-semibold mb-1.5">
            KOMUNITAS &amp; PELANGGAN
          </div>
          <h2 className="font-serif text-3xl leading-[1.05] text-[var(--ink-primary)] mb-2">
            Satu Tempat, <em className="text-[var(--accent-primary)]">Beragam Ambisi.</em>
          </h2>
          <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]">
            Mulai dari mahasiswa kampus ternama, freelancer kreatif, wirausaha, hingga aparatur
            pemerintahan menjadikan Digidreams basecamp andalan.
          </p>
        </div>

        {/* Right Dual-Row Infinite Velocity Marquee with Real Logos */}
        <div className="lg:col-span-8 overflow-hidden relative space-y-3">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--bg-surface)] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[var(--bg-surface)] to-transparent z-10" />

          {/* Row 1 (Scroll Left) */}
          <div className="animate-marquee flex items-center gap-3 py-0.5">
            {rowOne.map((inst, idx) => (
              <motion.div
                key={`r1-${inst.id}-${idx}`}
                whileHover={{ y: -3, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="group shrink-0 px-4 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 backdrop-blur-sm rounded-2xl flex items-center gap-3 min-w-[180px] hover:border-[var(--accent-primary)] shadow-sm transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-black/5">
                  <img
                    src={inst.logoUrl}
                    alt={inst.name}
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)]">
                    {inst.code}
                  </div>
                  <div className="text-[10.5px] text-[var(--ink-muted)] whitespace-nowrap">
                    {inst.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 2 (Scroll Right / Reverse) */}
          <div className="animate-marquee-reverse flex items-center gap-3 py-0.5">
            {rowTwo.map((inst, idx) => (
              <motion.div
                key={`r2-${inst.id}-${idx}`}
                whileHover={{ y: -3, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="group shrink-0 px-4 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 backdrop-blur-sm rounded-2xl flex items-center gap-3 min-w-[180px] hover:border-[var(--accent-primary)] shadow-sm transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-black/5">
                  <img
                    src={inst.logoUrl}
                    alt={inst.name}
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)]">
                    {inst.code}
                  </div>
                  <div className="text-[10.5px] text-[var(--ink-muted)] whitespace-nowrap">
                    {inst.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
