import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, X, Sparkles } from 'lucide-react';
import { COMPARISON_ROWS } from '../../data/facilities';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const SCORE_PRESETS = [
  { kos: 35, cafe: 50, digi: 98 },
  { kos: 30, cafe: 45, digi: 100 },
  { kos: 40, cafe: 25, digi: 100 },
  { kos: 35, cafe: 40, digi: 96 },
  { kos: 45, cafe: 45, digi: 98 },
];

export function ComparisonMatrix() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = COMPARISON_ROWS[activeIdx];
  const scores = SCORE_PRESETS[activeIdx] ?? SCORE_PRESETS[0];

  return (
    <section
      id="comparison"
      className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] py-16 md:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            kicker="KENAPA DIGIDREAMS?"
            title={
              <>
                Bandingkan Sendiri{' '}
                <em className="text-[var(--accent-primary)]">Kenyamanan &amp; Fokusmu.</em>
              </>
            }
            description="Klik kriteria di bawah untuk membandingkan langsung produktivitas nugas di kamar kos, kafe biasa, dan Digidreams Cafe & Space."
          />
        </Reveal>

        {/* Interactive Criterion Selector Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {COMPARISON_ROWS.map((row, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={row.criterion}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white border-transparent'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="duel-criterion-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="absolute inset-0 rounded-full bg-[#0B172E]"
                  />
                )}
                <span className="relative z-10">
                  0{idx + 1}. {row.criterion}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Card Interactive Duel Arena */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.criterion}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="grid lg:grid-cols-12 gap-4 items-stretch"
          >
            {/* Card 1: Kamar Kos */}
            <div className="lg:col-span-3 p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    OPSI 01
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-muted)]">
                    <Minus className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">Kamar Kos</h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                  {current.kos}
                </p>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[10px] text-[var(--ink-muted)] mb-1.5">
                  <span>Skor Fokus</span>
                  <span>{scores.kos}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${scores.kos}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                    className="h-full rounded-full bg-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Kafe Biasa */}
            <div className="lg:col-span-3 p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    OPSI 02
                  </span>
                  <span className="w-7 h-7 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                    <X className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">Kafe Biasa</h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                  {current.regularCafe}
                </p>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[10px] text-[var(--ink-muted)] mb-1.5">
                  <span>Skor Fokus</span>
                  <span>{scores.cafe}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${scores.cafe}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                    className="h-full rounded-full bg-red-400"
                  />
                </div>
              </div>
            </div>

            {/* Card 3: Digidreams Winner Card (6 cols) */}
            <div className="lg:col-span-6 relative overflow-hidden p-7 sm:p-8 rounded-3xl bg-[#0B172E] text-[#F4F7FB] border border-[#3B82FF]/50 shadow-2xl flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-30 bg-[#1664FE]"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1664FE] font-mono text-[10px] uppercase tracking-wider text-white font-semibold">
                    <Sparkles className="w-3 h-3" /> PILIHAN PALING IDEAL
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#10B981] text-white flex items-center justify-center">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </div>

                <div className="font-mono text-[11px] uppercase tracking-widest text-[#3B82FF] mb-1">
                  {current.criterion}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-white mb-3">
                  Digidreams Cafe &amp; Space
                </h3>
                <p className="text-base text-[#E6EEF9] leading-relaxed mb-7">
                  {current.digidreams}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10">
                <div className="flex justify-between font-mono text-xs text-[#34D399] font-bold mb-2">
                  <span>Skor Produktivitas &amp; Kenyamanan</span>
                  <span>{scores.digi}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${scores.digi}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1664FE] to-[#34D399]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
