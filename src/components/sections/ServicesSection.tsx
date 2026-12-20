import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Briefcase, Check, Code2, Copy } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ArchBackdrop } from '../ui/ArchBackdrop';

export function ServicesSection() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText('WISUDA10');
      } else {
        const input = document.createElement('textarea');
        input.value = 'WISUDA10';
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section id="layanan" className="digidreams-canvas canvas-glow-blue-tr border-t border-obsidian/8 py-11 sm:py-14">
      <ArchBackdrop numeral="05" stamp="DIGIDREAMS STUDIO · DIGITAL & MITRA" crosshairs={false} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5">
        <div data-reveal="" className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
            05 — Layanan Digital &amp; Mitra
          </span>
          <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
            Lebih Dari Kafe: Jasa Digital &amp; Karier
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-slate-700">
            Di luar kopi dan ruang kerja, tim Digidreams juga melayani pembuatan website &amp; aplikasi bisnis, serta platform latihan karier &amp; CPNS lewat mitra resmi kami.
          </p>
        </div>

        <div data-reveal="" data-delay="1" className="mt-7 grid gap-5 md:grid-cols-2">
          <article className="card-clean flex flex-col justify-between rounded-3xl bg-white p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-brand">
                  <Code2 className="h-3.5 w-3.5" />
                  Jasa Digital
                </span>
                <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand">
                  Mulai Rp 500rb
                </span>
              </div>
              <h3 className="font-display mt-2.5 text-2xl font-extrabold uppercase leading-tight text-obsidian sm:text-3xl">
                Jasa Bikin Website &amp; Aplikasi
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Pembuatan website bisnis, aplikasi kasir/web yang cepat, rapi, dan ramah di HP, halaman promosi, hingga bimbingan skripsi IT bareng tim developer kami.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-obsidian/10 pt-4">
              <a
                href={SITE_CONFIG.links.waWebConsult}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-dark"
              >
                <span>Konsultasi via WA</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.links.waWebEstimate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-brand"
              >
                <span>Tanya Estimasi Biaya</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          <article className="card-clean flex flex-col justify-between rounded-3xl bg-white p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-amber-700">
                  <Briefcase className="h-3.5 w-3.5" />
                  Karier &amp; CPNS
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Salin kode promo WISUDA10"
                  className={`btn-press inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    copiedCode
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-volt/45 text-obsidian hover:bg-volt'
                  }`}
                >
                  {copiedCode ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedCode ? 'WISUDA10 Tersalin' : 'Kode: WISUDA10'}</span>
                </button>
              </div>
              <h3 className="font-display mt-2.5 text-2xl font-extrabold uppercase leading-tight text-obsidian sm:text-3xl">
                LulusKerja.id — CPNS 2026 &amp; Cek CV
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Latihan soal CAT SKD/SKB dengan tutor otomatis 24 jam, persiapan CPNS 2026, serta cek CV format Harvard. Bonus 55 Diamond untuk cek CV ATS, paket mulai Rp 9rb.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-obsidian/10 pt-4">
              <a
                href={SITE_CONFIG.links.lulusKerjaHome}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-xs font-semibold text-white hover:bg-brand"
              >
                <span>Coba LulusKerja.id</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.links.lulusKerjaCvAts}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-brand"
              >
                <span>Bikin CV Otomatis</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </div>

        <div data-reveal="" data-delay="2" className="mt-4 flex flex-col justify-between gap-2.5 rounded-2xl border border-obsidian/10 bg-white/80 px-5 py-3.5 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-700 sm:text-sm">
            Lagi nugas di kafe? Bisa ngobrol langsung secara offline bareng tim kami di lokasi.
          </p>
          <a
            href={SITE_CONFIG.links.waOfflineConsult}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-brand hover:underline sm:text-sm"
          >
            <span>Konsultasi via WA</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
