import { useMemo, useState } from 'react';
import { ArchBackdrop } from '../ui/ArchBackdrop';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Gift,
  MessageCircle,
  Star,
  Users,
} from 'lucide-react';
import { FAQS, TESTIMONIAL_GROUPS, TESTIMONIALS, type TestimonialGroup } from '../../data/testimonialsFaq';
import { SITE_CONFIG } from '../../data/siteConfig';

const COMPACT_FAQ_CODES = ['Q.04', 'Q.06', 'Q.08', 'Q.09', 'Q.10'] as const;

const AVATAR_TONES = [
  'bg-brand text-white',
  'bg-obsidian text-white',
  'bg-brand-light text-brand border border-brand/15',
] as const;

const VISIT_STEPS = [
  {
    step: '01',
    title: SITE_CONFIG.operational.banner.mode === 'renovation' ? 'Rencanakan kunjungan' : 'Langsung datang & pilih spot',
    desc: SITE_CONFIG.operational.banner.mode === 'renovation'
      ? 'Lihat pilihan zona indoor AC, sofa L, lesehan, dan outdoor. Reservasi meja bisa dilakukan setelah kafe buka kembali.'
      : 'Bebas duduk indoor AC, sofa L, lesehan, atau outdoor—tanpa wajib reservasi dulu.',
  },
  {
    step: '02',
    title: 'Pesan menu atau paket meja',
    desc: SITE_CONFIG.operational.banner.mode === 'renovation'
      ? 'Setelah buka kembali, bayar mudah di kasir (QRIS, VA, Debit, Cash) atau pesan lewat WhatsApp.'
      : 'Bayar mudah di kasir (QRIS, VA, Debit, Cash) atau pesan cepat lewat keranjang WA.',
  },
  {
    step: '03',
    title: 'Connect WiFi & mulai produktif',
    desc: 'WiFi 100+ Mbps, colokan tiap meja, plus free refill air mineral & board game gratis.',
  },
] as const;

function getJakartaOpenStatus(): { isOpen: boolean; label: string } {
  if (SITE_CONFIG.operational.banner.mode === 'renovation') {
    return {
      isOpen: false,
      label: 'Tutup Sementara · Renovasi (Est. 21 Des 2026)',
    };
  }
  try {
    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      hour: 'numeric',
      hour12: false,
    }).format(new Date());
    const hour = Number.parseInt(hourStr, 10) % 24;
    const isOpen = hour >= 9 || hour < 2;
    return isOpen
      ? { isOpen: true, label: 'Sedang Buka · Tutup 02:00 WIB' }
      : { isOpen: false, label: 'Buka Lagi Pukul 09:00 WIB' };
  } catch {
    return { isOpen: true, label: 'Buka Setiap Hari · 09:00 – 02:00 WIB' };
  }
}

export function ReviewsAndFaqSection() {
  const [group, setGroup] = useState<TestimonialGroup>('Semua');
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaqCode, setOpenFaqCode] = useState<string>(COMPACT_FAQ_CODES[0]);

  const filteredReviews = useMemo(
    () => (group === 'Semua' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.group === group)),
    [group],
  );

  const visibleReviews = showAllReviews ? filteredReviews : filteredReviews.slice(0, 3);

  const compactFaqs = useMemo(
    () => FAQS.filter((faq) => (COMPACT_FAQ_CODES as readonly string[]).includes(faq.code)),
    [],
  );

  const openStatus = useMemo(() => getJakartaOpenStatus(), []);

  return (
    <>
      {/* 06 — Ulasan Google Maps */}
      <section id="ulasan" className="digidreams-canvas canvas-glow-blue-tl border-t border-obsidian/8 py-11 sm:py-14">
        <ArchBackdrop numeral="06" stamp="GOOGLE MAPS · 4.7/5 (85+ ULASAN)" />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5">
          <div data-reveal="" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                06 — Kata Mereka
              </span>
              <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
                {SITE_CONFIG.operational.rating}/5 Dari {SITE_CONFIG.operational.reviewCount} Ulasan Google Maps
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TESTIMONIAL_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGroup(g);
                    setShowAllReviews(false);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    group === g
                      ? 'border-obsidian bg-obsidian text-white shadow-xs'
                      : 'border-obsidian/12 bg-white text-slate-700 hover:border-brand/50 hover:text-obsidian'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {visibleReviews.map((review, index) => (
              <article
                key={review.id}
                className="card-clean flex flex-col justify-between rounded-2xl bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label="Rating 5 dari 5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full border border-obsidian/10 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                      {review.group}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-800">“{review.quote}”</p>
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-obsidian/10 pt-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      AVATAR_TONES[index % AVATAR_TONES.length]
                    }`}
                  >
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-obsidian">{review.name}</p>
                    <p className="truncate text-[11px] text-slate-600">{review.affiliation}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            {filteredReviews.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-5 py-2 text-xs font-semibold text-obsidian shadow-2xs transition-colors hover:border-brand hover:bg-brand hover:text-white"
              >
                {showAllReviews ? 'Tampilkan Lebih Ringkas' : `Lihat Semua ${filteredReviews.length} Ulasan`}
              </button>
            )}
            <a
              href={SITE_CONFIG.contact.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline"
            >
              <span>Baca Ulasan di Google Maps</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 07 — Panduan Kunjungan Cepat + Ringkasan 5 Info Utama */}
      <section id="faq" className="digidreams-canvas canvas-glow-volt-bl border-t border-obsidian/8 py-11 sm:py-14">
        <ArchBackdrop numeral="07" stamp="GUIDE · BUKA SETIAP HARI" />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                07 — Panduan Kunjungan &amp; Info Cepat
              </span>
              <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
                Baru Pertama Kali ke Digidreams?
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-obsidian/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-obsidian shadow-2xs md:self-auto">
              <span
                className={`h-2 w-2 rounded-full ${openStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`}
              />
              <span>{openStatus.label}</span>
            </span>
          </div>

          <div data-reveal="" data-delay="1" className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-start">
            {/* Left 6 cols: Practical First-Timer Guide + Quiet/Peak Hours + Promo/Event CTA */}
            <div className="panel-clean rounded-3xl bg-white p-5 sm:p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2 border-b border-obsidian/10 pb-3.5">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">
                  Alur Kunjungan 3 Langkah
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-brand" />
                  <span>{SITE_CONFIG.operational.hours}</span>
                </span>
              </div>

              <ol className="mt-4 space-y-3">
                {VISIT_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-3 rounded-2xl border border-obsidian/8 bg-cream/60 px-3.5 py-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-obsidian font-mono text-[11px] font-bold text-volt">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-obsidian sm:text-sm">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Best Time to Visit + Quick Actions */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-obsidian/8 bg-brand-light/45 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand">09:00 – 17:00</p>
                  <p className="mt-0.5 text-xs font-bold text-obsidian">Tenang · Fokus Deep Work</p>
                </div>
                <div className="rounded-2xl border border-obsidian/8 bg-cream p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">18:00 – 02:00</p>
                  <p className="mt-0.5 text-xs font-bold text-obsidian">Ramai · Nugas &amp; Nongkrong</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5 border-t border-obsidian/10 pt-4">
                <a
                  href={SITE_CONFIG.links.promo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  <Gift className="h-3.5 w-3.5" />
                  <span>Lihat Promo Terbaru</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.links.waGeneral}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-obsidian/15 bg-cream px-4 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:border-brand hover:text-brand"
                >
                  <Users className="h-3.5 w-3.5 text-brand" />
                  <span>Booking Rombongan</span>
                </a>
              </div>
            </div>

            {/* Right 6 cols: Ultra-Compact 5-Item Accordion FAQ */}
            <div className="panel-clean rounded-3xl bg-white p-5 sm:p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2 border-b border-obsidian/10 pb-3.5">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-slate-600">
                  Info Ringkas ({compactFaqs.length} Hal Paling Sering Ditanya)
                </p>
              </div>

              <div className="mt-3 divide-y divide-obsidian/10">
                {compactFaqs.map((faq) => {
                  const isOpen = openFaqCode === faq.code;
                  return (
                    <div key={faq.code} className="py-2.5 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqCode(isOpen ? '' : faq.code)}
                        className="flex w-full items-center justify-between gap-3 py-1.5 text-left"
                      >
                        <span
                          className={`text-xs font-bold leading-snug transition-colors sm:text-sm ${
                            isOpen ? 'text-brand' : 'text-obsidian hover:text-brand'
                          }`}
                        >
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-brand' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="tab-fade-in pb-1.5 pr-4 pt-1 text-xs leading-6 text-slate-600 sm:text-[13px]">
                          {SITE_CONFIG.operational.banner.mode === 'renovation' && faq.code === 'Q.04'
                            ? 'Saat ini kafe tutup sementara untuk renovasi. Kamu tetap bisa menghubungi staf via WhatsApp untuk menanyakan jadwal buka kembali; walk-in dan reservasi meja tersedia setelah kafe beroperasi lagi.'
                            : faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-brand/15 bg-brand-light/45 px-4 py-3 text-xs">
                <span className="font-medium text-slate-700">Masih ada pertanyaan lain?</span>
                <a
                  href={SITE_CONFIG.links.waGeneral}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-bold text-brand hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat Staf WA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
