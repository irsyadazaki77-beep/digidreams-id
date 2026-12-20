import { useCallback, useEffect, useRef, useState } from 'react';
import { Armchair, Coffee } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function HeroSection() {
  const [isSipping, setIsSipping] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const eyesRef = useRef<SVGGElement | null>(null);
  const sipTimeout = useRef<number | null>(null);

  const triggerSip = useCallback(() => {
    setIsSipping((current) => {
      if (current) return current;
      if (sipTimeout.current) window.clearTimeout(sipTimeout.current);
      sipTimeout.current = window.setTimeout(() => setIsSipping(false), 1900);
      return true;
    });
  }, []);

  useEffect(() => {
    const interval = window.setInterval(triggerSip, 7500);
    return () => {
      window.clearInterval(interval);
      if (sipTimeout.current) window.clearTimeout(sipTimeout.current);
    };
  }, [triggerSip]);

  // Zero-rerender eye tracking via direct SVG transform, skipped when hero is scrolled out of view
  useEffect(() => {
    let rafId = 0;
    const onMouseMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const svgEl = svgRef.current;
        const eyesEl = eyesRef.current;
        if (!svgEl || !eyesEl) return;
        const rect = svgEl.getBoundingClientRect();
        if (rect.width === 0 || rect.bottom < 0 || rect.top > window.innerHeight) return;
        const dx = Math.max(-2.2, Math.min(2.2, (e.clientX - (rect.left + rect.width * 0.35)) / 140));
        const dy = Math.max(-1.6, Math.min(1.6, (e.clientY - (rect.top + rect.height * 0.42)) / 140));
        eyesEl.setAttribute('transform', `translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`);
      });
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section
        id="top"
        className="hero-blue-grid relative overflow-hidden pb-16 pt-22 text-white sm:pb-20 sm:pt-24"
      >
        <div className="relative z-10 mx-auto grid max-w-[1160px] items-center gap-7 px-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-volt" />
                <span>
                  Sukoharjo · {SITE_CONFIG.operational.hours} · ★ {SITE_CONFIG.operational.rating} ({SITE_CONFIG.operational.reviewCount} Ulasan)
                </span>
              </p>
              {SITE_CONFIG.operational.banner.mode === 'renovation' && (
                <a
                  href="#faq"
                  className="inline-flex items-center gap-1.5 rounded-full bg-volt px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-obsidian shadow-xs transition-transform hover:-translate-y-0.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-obsidian" />
                  <span>Info Renovasi</span>
                </a>
              )}
            </div>

            <h1 className="font-display mt-3 text-[52px] font-extrabold uppercase leading-[0.9] text-white sm:text-[64px] lg:text-[72px]">
              NGOPI.<br />
              NUGAS.<br />
              <span className="whitespace-nowrap">
                SAMPAI <span className="text-volt">02:00.</span>
              </span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-7 text-white/90 sm:text-[17px]">
              Kafe sekaligus ruang kerja nyaman di depan Menara Wijaya Sukoharjo. WiFi fiber {SITE_CONFIG.operational.wifiSpeed}, 17 meja bercolokan, parkir 100% gratis, dan kopi enak teman lembur.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="btn-press inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-obsidian shadow-lg shadow-obsidian/20 transition-all hover:-translate-y-0.5 hover:bg-cream"
              >
                <Coffee className="h-4 w-4 text-brand" />
                <span>Lihat Menu</span>
              </a>
              <a
                href="#meja"
                className="btn-press inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Armchair className="h-4 w-4" />
                <span>Eksplor 17 Meja</span>
              </a>
            </div>

            {/* 3-Photo Interior Preview Strip (answers "is the place cozy?" in 3 seconds) */}
            <a
              href="#ruang"
              className="group mt-5 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-obsidian/20 p-2.5 pr-4 backdrop-blur-xs transition-colors hover:bg-obsidian/30"
            >
              <div className="flex -space-x-2">
                <img
                  src="/images/spot-night.jpg"
                  alt="Suasana malam Digidreams"
                  loading="eager"
                  decoding="async"
                  className="h-10 w-13 rounded-lg border-2 border-white/90 bg-obsidian/40 object-cover shadow-xs"
                />
                <img
                  src="/images/spot-coffee.jpg"
                  alt="Coffee bar Digidreams"
                  loading="eager"
                  decoding="async"
                  className="h-10 w-13 rounded-lg border-2 border-white/90 bg-obsidian/40 object-cover shadow-xs"
                />
                <img
                  src="/images/spot-community.jpg"
                  alt="Area duduk komunitas Digidreams"
                  loading="eager"
                  decoding="async"
                  className="h-10 w-13 rounded-lg border-2 border-white/90 bg-obsidian/40 object-cover shadow-xs"
                />
              </div>
              <div className="text-left leading-snug">
                <p className="text-xs font-bold text-white group-hover:text-volt">Intip Suasana Asli (6 Foto) ↗</p>
                <p className="text-[11px] text-white/80">Indoor Full AC · Outdoor · Colokan Tiap Meja</p>
              </div>
            </a>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <div className="relative mx-auto max-w-[490px]">
              {/* Yellow Starburst Sticker */}
              <div className="sticker-float pointer-events-none absolute -right-3 top-9 z-20 flex h-24 w-24 items-center justify-center sm:-right-5 sm:top-10 sm:h-28 sm:w-28">
                <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full drop-shadow-md" aria-hidden="true">
                  <polygon
                    fill="#FACC15"
                    points="60,2 71,16 89,10 92,28 110,31 104,49 118,60 104,71 110,89 92,92 89,110 71,104 60,118 49,104 31,110 28,92 10,89 16,71 2,60 16,49 10,31 28,28 31,10 49,16"
                  />
                </svg>
                <div className="relative z-10 text-center leading-none text-obsidian">
                  <div className="font-display text-2xl font-extrabold sm:text-[28px]">100+</div>
                  <div className="text-[9px] font-bold uppercase tracking-wider">MBPS WIFI</div>
                </div>
              </div>

              {/* Tilted Cream Stickman Card */}
              <div
                role="button"
                tabIndex={0}
                onClick={triggerSip}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerSip();
                  }
                }}
                aria-label="Klik untuk melihat maskot Stickman menyeruput kopi"
                className="mascot-card relative cursor-pointer rounded-[28px] border border-white/80 bg-cream p-5 pb-9 shadow-[0_24px_54px_-20px_rgba(10,15,30,0.42)] sm:p-6 sm:pb-10"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-obsidian shadow-xs">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    Sukoharjo Space — 17 Meja
                  </span>
                  <span className="rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand">
                    {isSipping ? 'Sruput es kopi dulu...' : '✦ Geser kursor / klik maskot'}
                  </span>
                </div>

                <div className="mt-2.5 flex items-center justify-center">
                  <svg
                    ref={svgRef}
                    viewBox="0 0 340 245"
                    className={`stickman-svg h-auto w-full max-w-[340px] select-none ${isSipping ? 'is-sipping' : ''}`}
                    aria-hidden="true"
                  >
                    <line x1="34" y1="224" x2="306" y2="224" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />

                    {/* Chair */}
                    <path d="M58 124 L68 188 L120 188" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M63 128 C58 128 56 134 57 142 L64 180 C65 185 69 188 74 188 L116 188 C120 188 122 185 122 181 L122 174 L78 174 L71 132 C70 129 67 128 63 128 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
                    <line x1="76" y1="188" x2="72" y2="224" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
                    <line x1="112" y1="188" x2="116" y2="224" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />

                    {/* Stickman Body & Legs */}
                    <line x1="110" y1="128" x2="110" y2="178" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
                    <path d="M110 176 L142 184 L145 222 L156 222" fill="none" stroke="#0F172A" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                    <g className="leg-swing">
                      <path d="M110 176 L136 192 L130 220 L141 222" fill="none" stroke="#0F172A" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* Left Arm */}
                    <g className="arm-left">
                      <path d="M110 138 L138 152 L162 146" fill="none" stroke="#0F172A" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* Scarf */}
                    <path d="M98 124 C108 130 122 130 130 123 C124 134 106 135 95 130 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
                    <path d="M101 128 L87 142 L95 147 L107 132 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />

                    {/* Head + Beanie */}
                    <g className="stick-head">
                      <circle cx="116" cy="96" r="24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.6" />
                      <path d="M92 91 C92 73 104 64 117 65 C130 66 138 75 139 87 C124 84 106 85 92 91 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="3.2" strokeLinejoin="round" />
                      <path d="M90 90 C105 83 125 82 141 87 C142 91 140 94 136 94 C122 90 105 91 93 96 C90 96 89 93 90 90 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="3" />
                      <circle cx="114" cy="60" r="6" fill="#1664FE" stroke="#0F172A" strokeWidth="3" />
                      <g className="stick-eyes">
                        <g ref={eyesRef}>
                          <circle cx="113" cy="99" r="2.7" fill="#0F172A" />
                          <circle cx="127" cy="99" r="2.7" fill="#0F172A" />
                        </g>
                      </g>
                      <path d="M113 108 Q121 114 128 107" fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
                    </g>

                    {/* Desk */}
                    <rect x="148" y="156" width="136" height="9" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.2" />
                    <line x1="162" y1="165" x2="162" y2="224" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
                    <line x1="270" y1="165" x2="270" y2="224" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />

                    {/* Laptop with DD Sticker */}
                    <path d="M158 156 L206 156 L216 118 L174 118 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
                    <rect x="184" y="131" width="18" height="12" rx="2.5" fill="#1664FE" />
                    <text x="193" y="140" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="7.5" fontWeight="800">DD</text>

                    {/* Typing Sparks */}
                    <g className="type-sparks">
                      <line x1="160" y1="138" x2="152" y2="132" stroke="#1664FE" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="166" y1="128" x2="162" y2="120" stroke="#1664FE" strokeWidth="2.5" strokeLinecap="round" />
                    </g>

                    {/* Right Arm */}
                    <g className="arm-right">
                      <path d="M114 138 L144 156 L170 150" fill="none" stroke="#0F172A" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* Iced Coffee Cup with DD Sleeve */}
                    <g className="coffee-cup">
                      <line x1="248" y1="100" x2="245" y2="120" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
                      <path d="M232 120 L258 120 L254 155 L236 155 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" strokeLinejoin="round" />
                      <path d="M234 131 L256 131 L254 155 L236 155 Z" fill="#C68B59" opacity="0.88" />
                      <rect x="234" y="134" width="22" height="12" rx="1.5" fill="#1664FE" stroke="#0F172A" strokeWidth="1.8" />
                      <text x="245" y="142.5" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="6.8" fontWeight="800">DD</text>
                      <path d="M230 120 Q245 111 260 120 Z" fill="#FAF7F0" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
                    </g>
                  </svg>
                </div>

                <div className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white bg-brand px-5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-md">
                  Buka Sampai 02:00 WIB
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diagonal Color-Coded Dark Marquee Ribbon */}
      <div className="ticker-outer" aria-label="Keunggulan Utama Digidreams">
        <div className="ticker-wrap border-y border-white/15 bg-obsidian py-3 sm:py-3.5">
          <div className="marquee-track items-center text-[14px] font-extrabold uppercase tracking-[0.06em] sm:text-base">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 px-3" aria-hidden={dup === 1}>
                <span className="text-white/95">WIFI 100+ MBPS</span>
                <span className="text-volt">•</span>
                <span className="text-white/95">17 MEJA BERCOLOKAN</span>
                <span className="text-volt">•</span>
                <span className="text-white/95">PARKIR 100% GRATIS</span>
                <span className="text-volt">•</span>
                <span className="text-volt">NGOPI. NUGAS. SAMPAI 02:00.</span>
                <span className="text-volt">•</span>
                <span className="text-white/95">AIR MINUM REFILL GRATIS</span>
                <span className="text-volt">•</span>
                <span className="text-white/95">SUKOHARJO</span>
                <span className="text-volt">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
