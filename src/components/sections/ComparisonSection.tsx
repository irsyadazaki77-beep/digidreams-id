import { useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ArchBackdrop } from '../ui/ArchBackdrop';

type CompareMode = 'all' | 'cafe' | 'kost';

interface CompareRow {
  aspect: string;
  digidreams: string;
  cafe: string;
  cafeStatus: 'warn' | 'bad';
  kost: string;
  kostStatus: 'warn' | 'bad' | 'ok';
}

const COMPARE_ROWS: CompareRow[] = [
  {
    aspect: 'Jam Operasional',
    digidreams: SITE_CONFIG.operational.banner.mode === 'renovation'
      ? 'Jam normal 09:00 – 02:00 WIB (setelah renovasi)'
      : '09:00 – 02:00 WIB setiap hari (aman buat lembur)',
    cafe: 'Umumnya tutup jam 21:00 – 22:00',
    cafeStatus: 'bad',
    kost: 'Bebas, tapi rawan ketiduran sebelum kelar',
    kostStatus: 'warn',
  },
  {
    aspect: 'WiFi & Colokan',
    digidreams: `Fiber ${SITE_CONFIG.operational.wifiSpeed} · Colokan di semua 17 meja`,
    cafe: 'Colokan terbatas, WiFi sering melambat saat ramai',
    cafeStatus: 'bad',
    kost: 'Tergantung kuota HP atau WiFi kost yang naik-turun',
    kostStatus: 'warn',
  },
  {
    aspect: 'Biaya Parkir',
    digidreams: '100% Gratis (motor & mobil luas)',
    cafe: 'Umumnya bayar Rp 2.000 – Rp 5.000 tiap datang',
    cafeStatus: 'warn',
    kost: 'Gratis di tempat sendiri',
    kostStatus: 'ok',
  },
  {
    aspect: 'Air Minum & Harga',
    digidreams: 'Free refill air mineral · Kopi mulai Rp 10rb',
    cafe: 'Air mineral beli terpisah · Kopi rata-rata Rp 22rb+',
    cafeStatus: 'bad',
    kost: 'Hemat, tapi tanpa kopi barista & camilan siap saji',
    kostStatus: 'warn',
  },
  {
    aspect: 'Pilihan Spot Duduk',
    digidreams: '4 Zona: Indoor AC, Sofa L, Lesehan & Outdoor',
    cafe: 'Kursi kafe standar, cepat pegal buat kerja lama',
    cafeStatus: 'warn',
    kost: 'Meja sempit atau berakhir nugas di atas kasur',
    kostStatus: 'bad',
  },
  {
    aspect: 'Suasana & Fokus',
    digidreams: `Suasana produktif + komunitas ${SITE_CONFIG.operational.digizensCount} Digizens`,
    cafe: 'Musik keras & ramai obrolan, kurang kondusif',
    cafeStatus: 'warn',
    kost: 'Sepi sendirian, gampang terdistraksi rebahan',
    kostStatus: 'bad',
  },
];

function StatusIcon({ status }: { status: 'ok' | 'warn' | 'bad' }) {
  if (status === 'ok') {
    return <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />;
  }
  if (status === 'warn') {
    return <Minus className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />;
  }
  return <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />;
}

export function ComparisonSection() {
  const [mode, setMode] = useState<CompareMode>(() => (typeof window !== 'undefined' && window.innerWidth < 640 ? 'cafe' : 'all'));

  const showCafe = mode === 'all' || mode === 'cafe';
  const showKost = mode === 'all' || mode === 'kost';

  const handleJumpToCoworking = () => {
    window.dispatchEvent(new CustomEvent('digidreams:switch-menu-tab', { detail: 'coworking' }));
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="perbandingan" className="digidreams-canvas canvas-glow-volt-bl border-t border-obsidian/8 py-11 sm:py-14">
      <ArchBackdrop stamp="BENCHMARK · DIGIDREAMS VS KAFE VS KOST" />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5">
        <div data-reveal="" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
              Kenapa Digidreams?
            </span>
            <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              Bandingin Sendiri Sebelum Pilih Tempat Nugas
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Biar nggak bingung mau nugas di mana, ini perbandingan nyata antara produktif di Digidreams, kafe biasa, atau tetap di kost.
            </p>
          </div>

          {/* Interactive Comparison Mode Switcher */}
          <div
            className="inline-flex self-start rounded-full border border-obsidian/12 bg-white p-1 shadow-2xs md:self-auto"
            role="tablist"
            aria-label="Pilih mode perbandingan"
          >
            {(
              [
                ['all', 'Semua (3)'],
                ['cafe', 'vs Kafe Biasa'],
                ['kost', 'vs Di Kost'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                onClick={() => setMode(id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  mode === id
                    ? 'bg-obsidian text-white shadow-xs'
                    : 'text-slate-600 hover:text-obsidian'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Responsive Comparison Table Shell */}
        <div data-reveal="" data-delay="1" className="panel-clean mt-6 overflow-hidden rounded-3xl bg-white">
          {mode === 'all' && (
            <p className="border-b border-obsidian/8 bg-cream/40 px-4 py-1.5 text-right text-[11px] font-semibold text-slate-500 sm:hidden">
              Geser tabel ke kanan →
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-obsidian/10">
                  <th className="w-[20%] bg-cream/60 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600">
                    Aspek
                  </th>
                  <th className="bg-brand px-5 py-4 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xl font-extrabold uppercase tracking-wide">
                        Digidreams Space
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-volt px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-obsidian">
                        <Sparkles className="h-3 w-3" />
                        Paling Pas
                      </span>
                    </div>
                  </th>
                  {showCafe && (
                    <th className="bg-cream/40 px-5 py-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-700">
                      Kafe Biasa
                    </th>
                  )}
                  {showKost && (
                    <th className="bg-cream/40 px-5 py-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-700">
                      Di Kost / Rumah
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-obsidian/8 text-xs sm:text-[13px]">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.aspect} className="transition-colors hover:bg-cream/25">
                    <td className="bg-cream/30 px-5 py-3.5 font-bold text-obsidian">
                      {row.aspect}
                    </td>
                    <td className="bg-brand-light/45 px-5 py-3.5 font-semibold text-obsidian">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{row.digidreams}</span>
                      </div>
                    </td>
                    {showCafe && (
                      <td className="px-5 py-3.5 text-slate-600">
                        <div className="flex items-start gap-2">
                          <StatusIcon status={row.cafeStatus} />
                          <span>{row.cafe}</span>
                        </div>
                      </td>
                    )}
                    {showKost && (
                      <td className="px-5 py-3.5 text-slate-600">
                        <div className="flex items-start gap-2">
                          <StatusIcon status={row.kostStatus} />
                          <span>{row.kost}</span>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Summary & Action Strip */}
          <div className="flex flex-col justify-between gap-3 border-t border-obsidian/10 bg-cream/55 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs leading-5 text-slate-700 sm:text-sm">
              <strong className="font-bold text-obsidian">Ringkasnya:</strong> Parkir Rp 0 + free refill air + colokan di semua meja, dengan paket pelajar mulai <strong className="font-bold text-brand">Rp 8.000</strong>.
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleJumpToCoworking}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                <span>Lihat Paket Meja</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="#meja"
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:border-brand hover:text-brand"
              >
                <span>Pilih Spot Duduk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
