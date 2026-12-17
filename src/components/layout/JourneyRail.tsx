import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { navigateToHub } from '../../utils/hubNavigation';

interface Chapter {
  id: string;
  num: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: 'hero-stage', num: '01', label: 'Pengenalan' },
  { id: 'space-hub', num: '02', label: 'Ruang & Meja' },
  { id: 'menu', num: '03', label: 'Menu & Kombo' },
  { id: 'ecosystem-hub', num: '04', label: 'Ekosistem' },
  { id: 'testimonial', num: '05', label: 'Ulasan & FAQ' },
];

export function JourneyRail() {
  const [activeId, setActiveId] = useState<string>('hero-stage');

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    navigateToHub({ targetId: id });
  };

  return (
    <aside
      aria-label="Penunjuk Bab Halaman"
      className="hidden min-[1520px]:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 p-2 rounded-3xl bg-[var(--bg-elevated)]/88 backdrop-blur-xl border border-[var(--border-hairline)] shadow-lg"
    >
      <div className="px-2 pt-1 pb-1 font-mono text-[9px] uppercase tracking-widest text-[var(--ink-muted)] border-b border-[var(--border-hairline)]">
        ALUR HALAMAN
      </div>
      {CHAPTERS.map((chap) => {
        const active = activeId === chap.id;
        return (
          <button
            key={chap.id}
            type="button"
            onClick={() => handleJump(chap.id)}
            className={`relative flex items-center gap-2 px-2.5 py-1.5 rounded-2xl text-left transition-colors cursor-pointer ${
              active
                ? 'text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="journey-rail-pill"
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="absolute inset-0 rounded-2xl bg-[#1664FE]"
              />
            )}
            <span className="relative z-10 font-mono text-[10px] font-bold opacity-85">
              {chap.num}
            </span>
            <span className="relative z-10 text-[11px] font-medium whitespace-nowrap">
              {chap.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
