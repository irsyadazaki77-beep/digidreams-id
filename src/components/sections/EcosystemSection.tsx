import { useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Briefcase, CheckCircle2, Code2 } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function EcosystemSection() {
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
    <section id="layanan" className="obsidian-grid py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-volt px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-obsidian">
            04 — Member &amp; Ekosistem
          </span>
          <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-[0.95] text-white sm:text-5xl">
            Daftar Member Gratis, Diskon 10% Tiap Ngopi
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Gabung komunitas {SITE_CONFIG.operational.digizensCount} Digizens tanpa biaya pendaftaran—nikmati diskon menu reguler, poin jam terbang, plus akses layanan mitra digital di lokasi.
          </p>
        </div>

        {/* PRIMARY FOCUS: Member Gratis Digizens + Interactive 3D Virtual Card (GoWork Member-First Hierarchy) */}
        <div className="mt-10 grid items-center gap-10 rounded-3xl border border-brand/40 bg-white/[0.06] p-7 shadow-[0_24px_60px_-20px_rgba(22,100,254,0.3)] backdrop-blur-xs sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-brand/25 px-3 py-1 text-xs font-bold text-sky-200">
              Member Gratis · {SITE_CONFIG.operational.digizensCount} Digizens
            </span>
            <h3 className="font-display mt-4 text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
              Satu Kartu Member, Banyak Keuntungan
            </h3>
            <ul className="mt-5 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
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
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.links.registerMember}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-extrabold text-obsidian shadow-[4px_4px_0_#1664FE] transition-transform hover:-translate-y-0.5"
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
              className="digizen-card rounded-2xl border border-white/25 bg-gradient-to-br from-[#1664FE] via-[#1049BC] to-[#0B1736] p-6 text-white shadow-2xl sm:p-7"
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
              <p className="relative z-10 mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                DIGIZEN PASS
              </p>
              <p className="tabular-nums relative z-10 mt-2 font-mono text-lg font-semibold tracking-[0.14em] text-white">
                8820 •••• •••• 2026
              </p>
              <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/15 pt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75">
                <span>KARTU MEMBER VIRTUAL</span>
                <span className="text-volt">DISKON 10%</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECONDARY: Compact Partner & Community Perks Strip (color-accented top borders) */}
        <div className="mt-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Layanan Mitra &amp; Komunitas Digidreams
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-2xl border border-white/15 border-t-2 border-t-sky-400 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.06] sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-sky-300">
                    <Code2 className="h-3.5 w-3.5" />
                    Jasa Digital
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Mulai Rp 500rb
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-2xl font-extrabold uppercase leading-tight text-white">
                  Jasa Bikin Website &amp; Aplikasi
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  Pembuatan website bisnis, aplikasi kasir/web yang cepat, rapi, dan ramah di HP, halaman promosi, hingga bimbingan skripsi IT bareng tim developer kami.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                <a
                  href={SITE_CONFIG.links.waWebConsult}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  <span>Konsultasi via WA</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.links.waWebEstimate}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                >
                  <span>Tanya Estimasi Biaya</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-white/15 border-t-2 border-t-volt bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.06] sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-volt">
                    <Briefcase className="h-3.5 w-3.5" />
                    Karier &amp; CPNS
                  </span>
                  <span className="rounded-full border border-volt/30 bg-volt/15 px-2.5 py-0.5 text-[11px] font-bold text-volt">
                    Kode: WISUDA10
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-2xl font-extrabold uppercase leading-tight text-white">
                  LulusKerja.id — CPNS 2026 &amp; Cek CV
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  Latihan soal CAT SKD/SKB dengan tutor otomatis 24 jam, persiapan CPNS 2026, serta cek CV format Harvard. Bonus 55 Diamond untuk cek CV ATS, paket mulai Rp 9rb.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                <a
                  href={SITE_CONFIG.links.lulusKerjaHome}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-obsidian transition-colors hover:bg-volt"
                >
                  <span>Coba LulusKerja.id</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.links.lulusKerjaCvAts}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                >
                  <span>Bikin CV Otomatis</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-3.5 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-300 sm:text-sm">
              Lagi nugas di kafe? Bisa ngobrol langsung secara offline bareng tim kami di lokasi.
            </p>
            <a
              href={SITE_CONFIG.links.waOfflineConsult}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-volt hover:underline sm:text-sm"
            >
              <span>Konsultasi via WA</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
