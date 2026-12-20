import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { StickmanVip } from '../ui/StickmanPoses';

export function MemberSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleCardLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <section id="member" className="obsidian-grid arch-ruler-dark relative py-11 text-white sm:py-14">
      <div className="mx-auto max-w-[1160px] px-5">
        <div data-reveal="" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-volt/35 bg-volt/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-volt">
            04 — Member Digizens
          </span>
          <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-white sm:text-5xl">
            Daftar Member Gratis, Diskon 10% Tiap Ngopi
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-slate-300">
            Gabung komunitas {SITE_CONFIG.operational.digizensCount} Digizens tanpa biaya pendaftaran—nikmati diskon menu reguler, kumpulkan poin jam terbang, dan raih peluang gratis meja kerja 1 bulan.
          </p>
          </div>
          <div className="hidden items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2 backdrop-blur-xs md:inline-flex">
            <StickmanVip className="h-16 w-16 shrink-0" />
            <div className="text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-volt">VIP Pass Gratis</p>
              <p className="text-xs text-slate-300">Kumpulkan poin tiap ngopi!</p>
            </div>
          </div>
        </div>

        {/* Dedicated Membership Card + Interactive 3D Virtual Pass */}
        <div data-reveal="" data-delay="1" className="mt-7 grid items-center gap-8 rounded-3xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-xs sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-brand/25 px-3 py-1 text-xs font-semibold text-sky-200">
              Member Gratis · {SITE_CONFIG.operational.digizensCount} Digizens
            </span>
            <h3 className="font-display mt-3.5 text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
              Satu Kartu Member, Banyak Keuntungan
            </h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
              {[
                '100% gratis pendaftaran',
                'Diskon 10% untuk semua menu reguler',
                'Poin Jam Terbang tukar kopi & merch',
                'Peluang gratis meja kerja 1 bulan',
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.links.registerMember}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-bold text-obsidian shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Daftar Member Gratis</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.links.leaderboard}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 transition-colors hover:text-volt"
              >
                <span>Cek Peringkat Member</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="tilt-stage lg:col-span-5">
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              className="digizen-card digizen-shimmer rounded-2xl border border-white/25 bg-gradient-to-br from-[#1664FE] via-[#1049BC] to-[#0B1736] p-6 text-white shadow-2xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: tilt.active ? 1 : 0,
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 60%)`,
                }}
              />
              <div className="relative z-10 flex items-center justify-between">
                <img src="/images/logo-dark.png" alt="Digidreams" className="h-7 w-auto brightness-0 invert" />
                <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]">
                  MEMBER GRATIS
                </span>
              </div>
              <p className="relative z-10 mt-9 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                DIGIZEN PASS
              </p>
              <p className="tabular-nums relative z-10 mt-1.5 font-mono text-lg font-semibold tracking-[0.14em] text-white">
                8820 •••• •••• 2026
              </p>
              <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75">
                <span>KARTU MEMBER VIRTUAL</span>
                <span className="text-volt">DISKON 10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
