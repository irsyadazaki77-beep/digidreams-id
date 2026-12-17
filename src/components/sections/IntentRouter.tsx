import { ArrowDownRight, Coffee, Compass, Laptop, Sparkles, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { navigateToHub, type HubNavigateDetail } from '../../utils/hubNavigation';
import { Reveal } from '../ui/Reveal';

interface IntentPath {
  id: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  accent: string;
  icon: typeof Coffee;
  target: HubNavigateDetail;
}

const INTENT_PATHS: IntentPath[] = [
  {
    id: 'nugas-meja',
    stepLabel: 'HALAMAN MEJA',
    title: 'Lihat Denah Meja Demo 3D & Fasilitas',
    subtitle: 'Jelajahi denah ilustratif 17 meja dan fasilitas. Status meja bukan data ketersediaan real-time.',
    ctaLabel: 'Buka Meja & Ruang',
    accent: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25',
    icon: Compass,
    target: { route: '/meja', spaceTab: 'seating' },
  },
  {
    id: 'ngopi-kombo',
    stepLabel: 'HALAMAN MENU',
    title: 'Lihat Semua Menu & Racik',
    subtitle: 'Minuman mulai Rp10rb, Kombo Hemat, hingga racikan custom sebelum mengirim permintaan via WhatsApp.',
    ctaLabel: 'Buka Semua Menu',
    accent: 'text-[#1664FE] bg-[#1664FE]/10 border-[#1664FE]/25',
    icon: Coffee,
    target: { route: '/menu' },
  },
  {
    id: 'ekosistem',
    stepLabel: 'EKOSISTEM',
    title: 'Member Digizens & Solusi Digital',
    subtitle: 'Benefit member 10%, jasa web/skripsi IT, hingga platform LulusKerja.id (CPNS & CV).',
    ctaLabel: 'Buka Ekosistem',
    accent: 'text-[#3B82FF] bg-[#3B82FF]/10 border-[#3B82FF]/25',
    icon: Laptop,
    target: { route: '/ekosistem' },
  },
  {
    id: 'info-ulasan',
    stepLabel: 'ULASAN & FAQ',
    title: 'Testimoni Pengunjung & FAQ',
    subtitle: 'Baca cerita mahasiswa/pekerja remote, aturan booking, & jam buka hingga 02:00 WIB.',
    ctaLabel: 'Lihat Ulasan & FAQ',
    accent: 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/25',
    icon: GraduationCap,
    target: { route: '/info' },
  },
];

export function IntentRouter() {
  return (
    <section
      aria-label="Navigasi Kebutuhan Pengunjung"
      className="bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-10 md:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                EKSPLOR PER HALAMAN
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.02em]">
                Pilih Tujuanmu,{' '}
                <em className="text-[var(--accent-primary)]">Langsung Masuk Halamannya.</em>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] max-w-md leading-relaxed">
              Setiap fitur dipisah ke halaman masing-masing supaya rapi, ringan, dan bebas scroll panjang.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {INTENT_PATHS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <motion.button
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  onClick={() => navigateToHub(item.target)}
                  className="group w-full h-full text-left bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--accent-primary)] rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-sm hover:shadow-[0_16px_36px_rgba(22,100,254,0.09)] transition-all cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span
                        className={`w-9 h-9 rounded-2xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 ${item.accent}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {item.stepLabel}
                      </span>
                    </div>

                    <h3 className="text-[15.5px] font-bold text-[var(--ink-primary)] leading-snug mb-1.5 group-hover:text-[var(--accent-primary)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-semibold text-[var(--accent-primary)]">
                    <span>{item.ctaLabel}</span>
                    <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </div>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
