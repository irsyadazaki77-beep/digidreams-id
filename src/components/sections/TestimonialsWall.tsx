import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Shuffle, Star } from 'lucide-react';
import {
  TESTIMONIAL_GROUPS,
  TESTIMONIALS,
  type TestimonialGroup,
} from '../../data/testimonialsFaq';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

export function TestimonialsWall() {
  const [group, setGroup] = useState<TestimonialGroup>('Semua');
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    if (group === 'Semua') return TESTIMONIALS;
    return TESTIMONIALS.filter((t) => t.group === group);
  }, [group]);

  const safeIdx = activeIdx % filtered.length;
  const activeItem = filtered[safeIdx] ?? filtered[0];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % filtered.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleShuffle = () => {
    if (filtered.length <= 1) return;
    let rand = Math.floor(Math.random() * filtered.length);
    if (rand === safeIdx) rand = (safeIdx + 1) % filtered.length;
    setActiveIdx(rand);
  };

  return (
    <section
      id="testimonial"
      className="scroll-mt-24 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] py-8 md:py-12 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            kicker="ULASAN PENGUNJUNG"
            title={
              <>
                Apa Kata Mereka Tentang{' '}
                <em className="text-[var(--accent-primary)]">Digidreams?</em>
              </>
            }
            description="Geser atau klik tumpukan kartu ulasan nyata dari mahasiswa, pelajar, pekerja remote, dan kreator di Sukoharjo & Solo Raya."
            rightSlot={
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] rounded-full font-mono text-xs font-bold hover:border-[var(--accent-primary)] transition-colors"
              >
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {SITE_CONFIG.operational.rating}/5 ({SITE_CONFIG.operational.reviewCount} Ulasan
                Google)
              </a>
            }
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left 5 cols: Filter + Controls + Quick Avatar Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap gap-2">
              {TESTIMONIAL_GROUPS.map((g) => {
                const active = group === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setGroup(g);
                      setActiveIdx(0);
                    }}
                    className={`relative px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                      active
                        ? 'text-white border-transparent'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="testimonial-filter-pill"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[#1664FE]"
                      />
                    )}
                    <span className="relative z-10">
                      {g} {g === 'Semua' ? `(${TESTIMONIALS.length})` : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Story Summary & Deck Controls */}
            <div className="p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 backdrop-blur-md">
              <div className="font-mono text-[11px] text-[var(--accent-primary)] font-semibold mb-2">
                ULASAN {String(safeIdx + 1).padStart(2, '0')} /{' '}
                {String(filtered.length).padStart(2, '0')}
              </div>
              <div className="text-lg font-bold text-[var(--ink-primary)]">
                {activeItem.name}
              </div>
              <div className="text-xs text-[var(--ink-muted)] mb-5">{activeItem.affiliation}</div>

              {/* Minimalist Pagination Progress Dots (Zero Button Clutter) */}
              <div className="flex items-center gap-1.5 mb-6" aria-label="Indikator ulasan">
                {filtered.map((item, idx) => {
                  const active = idx === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Lihat ulasan ${item.name}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-7 bg-[#1664FE]'
                          : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--accent-primary)]/50'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={handlePrev}
                  aria-label="Ulasan sebelumnya"
                  className="p-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleNext}
                  aria-label="Ulasan berikutnya"
                  className="px-5 py-3 rounded-full bg-[#1664FE] hover:bg-[#3B82FF] text-white font-mono text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  Berikutnya <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06, rotate: 12 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={handleShuffle}
                  title="Acak Ulasan"
                  className="p-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Interactive 3D Perspective Card Stack */}
          <div
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') handlePrev();
              if (e.key === 'ArrowRight') handleNext();
            }}
            className="lg:col-span-7 min-w-0 overflow-hidden sm:overflow-visible px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-3xl"
          >
            <div
              className="relative min-h-[360px] sm:h-[290px] w-full max-w-[540px] mx-auto"
              style={{ perspective: 1200 }}
            >
              {filtered.map((item, idx) => {
                const offset = (idx - safeIdx + filtered.length) % filtered.length;
                const isFront = offset === 0;
                const isVisibleStack = offset <= 3;

                if (!isVisibleStack) return null;

                return (
                  <motion.article
                    key={item.id}
                    drag={isFront ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 70) {
                        handleNext();
                      }
                    }}
                    onClick={() => {
                      if (!isFront) setActiveIdx(idx);
                    }}
                    animate={{
                      scale: 1 - offset * 0.055,
                      y: offset * 14,
                      x: offset * 4,
                      rotate: offset === 0 ? 0 : offset % 2 === 0 ? -1.8 : 1.8,
                      opacity: 1 - offset * 0.18,
                      zIndex: filtered.length - offset,
                    }}
                    whileHover={isFront ? { scale: 1.015 } : undefined}
                    transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                    className={`absolute inset-0 p-7 sm:p-8 rounded-[2rem] border shadow-2xl flex flex-col justify-between select-none ${
                      isFront
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent-primary)]/40 cursor-grab active:cursor-grabbing'
                        : 'bg-[var(--bg-elevated)]/95 border-[var(--border-hairline)] cursor-pointer'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-serif text-5xl leading-none text-[var(--accent-primary)]/50">
                          “
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[var(--bg-surface)] font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                          {item.group}
                        </span>
                      </div>
                      <p className="text-[13.5px] sm:text-[15.5px] leading-relaxed text-[var(--ink-primary)]">
                        {item.quote}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#1664FE] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[var(--ink-primary)] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-[var(--ink-muted)] truncate">
                            {item.affiliation}
                          </div>
                        </div>
                      </div>
                      {isFront && (
                        <span className="hidden sm:inline-block font-mono text-[10px] text-[var(--ink-muted)]">
                          geser kartu →
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
