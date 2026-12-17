import { useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, Sparkles, Trophy } from 'lucide-react';
import { MEMBERSHIP_DIGIZENS } from '../../data/ecosystem';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { EditorialButton } from '../ui/EditorialButton';
import { Reveal } from '../ui/Reveal';

const TIER_LEVELS = [
  {
    id: 't1',
    shortLabel: 'T1. New',
    name: 'NEW DIGIZEN',
    visits: '1× Kunjungan',
    points: '50 Poin',
    reward: 'Diskon 10% All Menu Aktif',
    glow: '#3B82FF',
  },
  {
    id: 't2',
    shortLabel: 'T2. Regular',
    name: 'REGULAR',
    visits: '5× Kunjungan',
    points: '250 Poin',
    reward: 'Free Upgrade Espresso Shot',
    glow: '#3B82FF',
  },
  {
    id: 't3',
    shortLabel: 'T3. Night Owl',
    name: 'NIGHT OWL',
    visits: '12× Kunjungan',
    points: '650 Poin',
    reward: 'Tukar 1x Free Signature Coffee',
    glow: '#10B981',
  },
  {
    id: 't4',
    shortLabel: 'T4. Pro',
    name: 'PRO DIGIZEN',
    visits: '20× Kunjungan',
    points: '1.200 Poin',
    reward: 'Official Merch + Free Coffee',
    glow: '#1664FE',
  },
  {
    id: 't5',
    shortLabel: 'T5. Legend',
    name: 'LEGEND',
    visits: '30× Kunjungan',
    points: '2.500+ Poin',
    reward: 'Peluang Free Coworking 1 Bulan',
    glow: '#F59E0B',
  },
];

export function MembershipPass() {
  const [tierIdx, setTierIdx] = useState(3); // Default PRO DIGIZEN
  const activeTier = TIER_LEVELS[tierIdx];

  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });
  const holoSheen = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), transparent 55%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      id="membership"
      className="scroll-mt-24 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            kicker="KEANGGOTAAN DIGIZENS"
            title={
              <>
                Gabung Member,{' '}
                <em className="text-[var(--accent-primary)]">Nikmati Untungnya!</em>
              </>
            }
            description="Coba simulasi 5 Level Tier Digizens di bawah — lihat langsung keuntungan yang terbuka di kartu VIP virtualmu."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left 5 cols: Interactive 3D Tilt VIP Pass Card + 5-Tier Selector */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <div style={{ perspective: 1000 }}>
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative aspect-[1.6/1] w-full max-w-[460px] mx-auto rounded-3xl bg-gradient-to-br from-[#0B172E] via-[#10254D] to-[#060E1E] border border-[#3B82FF]/45 p-6 sm:p-7 text-[#F4F7FB] shadow-[0_24px_60px_rgba(11,23,46,0.32)] overflow-hidden select-none"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <motion.div
                  aria-hidden="true"
                  style={{ background: holoSheen }}
                  className="pointer-events-none absolute inset-0"
                />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.16em] text-[#9FB3D4]">
                        {MEMBERSHIP_DIGIZENS.cardPreview.brand}
                      </div>
                      <div className="inline-flex items-center gap-1.5 mt-1 font-mono text-xs font-bold text-[#3B82FF]">
                        <Sparkles className="w-3.5 h-3.5" />
                        {MEMBERSHIP_DIGIZENS.cardPreview.passType} • {activeTier.points}
                      </div>
                    </div>
                    <motion.span
                      key={activeTier.id}
                      initial={{ scale: 0.95, opacity: 0.5 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="px-2.5 py-1 rounded-full bg-[#1664FE] font-mono text-[10px] font-bold tracking-wider text-white"
                    >
                      {activeTier.name}
                    </motion.span>
                  </div>

                  <div className="font-mono text-lg sm:text-xl tracking-[0.18em] text-white/95 my-2">
                    {MEMBERSHIP_DIGIZENS.cardPreview.cardNumber}
                  </div>

                  <div className="flex items-end justify-between border-t border-white/15 pt-3">
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-widest text-[#9FB3D4]">
                        {activeTier.visits}
                      </div>
                      <div className="text-xs sm:text-sm font-bold tracking-wide text-[#34D399]">
                        {activeTier.reward}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[9px] uppercase tracking-widest text-[#9FB3D4]">
                        ALL-MENU
                      </div>
                      <div className="font-mono text-sm font-bold text-white">10% OFF</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 5-Tier Simulator Selector with Sliding Pill */}
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {TIER_LEVELS.map((t, i) => {
                const selected = i === tierIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTierIdx(i)}
                    className={`relative px-2.5 py-1.5 rounded-full font-mono text-[10px] font-medium transition-colors cursor-pointer active:scale-[0.96] whitespace-nowrap ${
                      selected
                        ? 'text-white'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] border border-[var(--border-hairline)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="membership-tier-pill"
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[#1664FE] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{t.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right 7 cols: Benefits & Actions */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-sage-soft)] border border-[var(--accent-sage)]/30 font-mono text-[10.5px] font-semibold text-[var(--accent-sage)] mb-4">
              <Award className="w-3.5 h-3.5" />
              {MEMBERSHIP_DIGIZENS.badge}
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl text-[var(--ink-primary)] mb-3">
              {MEMBERSHIP_DIGIZENS.title}
            </h3>
            <p className="text-sm sm:text-[15.5px] text-[var(--ink-secondary)] leading-relaxed mb-6">
              {MEMBERSHIP_DIGIZENS.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-7">
              {MEMBERSHIP_DIGIZENS.benefits.map((b) => (
                <motion.div
                  key={b.number}
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded-2xl flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-[var(--accent-primary)] mt-0.5">
                    {b.number}
                  </span>
                  <span className="text-[13.5px] text-[var(--ink-primary)] leading-snug">
                    {b.text}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <EditorialButton
                variant="brand"
                href={SITE_CONFIG.links.registerMember}
                target="_blank"
                rel="noopener noreferrer"
              >
                Daftar Member Sekarang <ArrowUpRight className="w-4 h-4" />
              </EditorialButton>
              <EditorialButton
                variant="outline"
                href={SITE_CONFIG.links.leaderboard}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Trophy className="w-4 h-4 text-[var(--accent-primary)]" /> Cek Leaderboard
              </EditorialButton>
              <a
                href={SITE_CONFIG.links.membership}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] underline underline-offset-4 ml-1"
              >
                Lihat 5 Level Tier →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
