import { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, Star } from 'lucide-react';
import { FAQS, TESTIMONIAL_GROUPS, TESTIMONIALS, type TestimonialGroup } from '../../data/testimonialsFaq';
import { SITE_CONFIG } from '../../data/siteConfig';

const FAQ_CHIP_LABELS: Record<string, string> = {
  'Q.01': 'Fasilitas apa aja?',
  'Q.02': 'Kopi enak di Sukoharjo?',
  'Q.03': 'Jam buka tiap hari?',
  'Q.04': 'Bisa langsung datang?',
  'Q.05': 'Harga meja & menu?',
  'Q.06': 'Jarak dari Solo?',
  'Q.07': 'Cocok buat nugas?',
  'Q.08': 'Bisa pesan antar?',
  'Q.09': 'Metode pembayaran?',
  'Q.10': 'Cara daftar member?',
};

const AVATAR_TONES = [
  'bg-brand text-white',
  'bg-obsidian text-volt',
  'bg-volt text-obsidian border border-obsidian/20',
] as const;

export function ReviewsAndFaqSection() {
  const [group, setGroup] = useState<TestimonialGroup>('Semua');
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState(0);

  const filteredReviews = useMemo(
    () => (group === 'Semua' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.group === group)),
    [group],
  );

  const visibleReviews = showAllReviews ? filteredReviews : filteredReviews.slice(0, 3);
  const currentFaq = FAQS[activeFaqIndex] ?? FAQS[0];

  return (
    <>
      {/* 05 — Ulasan Google Maps */}
      <section id="ulasan" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-brand-light px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand">
                05 — Kata Mereka
              </span>
              <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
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
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                    group === g
                      ? 'border-obsidian bg-obsidian text-white shadow-[2px_2px_0_#1664FE]'
                      : 'border-obsidian/15 bg-cream text-slate-700 hover:border-obsidian hover:text-obsidian'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {visibleReviews.map((review, index) => (
              <article
                key={review.id}
                className="card-tactile relative flex flex-col justify-between rounded-2xl bg-cream p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label="Rating 5 dari 5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full border border-obsidian/10 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {review.group}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-800">“{review.quote}”</p>
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-obsidian/10 pt-4">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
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

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            {filteredReviews.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 bg-cream px-5 py-2.5 text-xs font-bold text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-white"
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

      {/* 06 — Compact Quick-Chip "Tanya Stickman" FAQ */}
      <section id="faq" className="border-t border-obsidian/12 bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-volt px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-obsidian">
                06 — Tanya Stickman
              </span>
              <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
                Punya Pertanyaan? Pilih Topiknya
              </h2>
            </div>
            <a
              href={SITE_CONFIG.links.waGeneral}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Tanya Langsung via WhatsApp</span>
            </a>
          </div>

          <div className="editorial-frame mt-8 rounded-[28px] bg-white p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left 6 cols: Balanced 2x5 grid of all 10 FAQ topics */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                    Pilih 1 dari {FAQS.length} Topik Populer:
                  </p>
                  <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {FAQS.map((faq, idx) => {
                      const active = idx === activeFaqIndex;
                      return (
                        <button
                          key={faq.code}
                          type="button"
                          onClick={() => setActiveFaqIndex(idx)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                            active
                              ? 'border-obsidian bg-brand text-white shadow-[3px_3px_0_#0A0F1E]'
                              : 'border-obsidian/12 bg-cream/70 text-slate-800 hover:border-obsidian hover:bg-cream'
                          }`}
                        >
                          {FAQ_CHIP_LABELS[faq.code] || faq.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right 6 cols: Equal-height Stickman Answer Panel */}
              <div className="flex lg:col-span-6">
                <div className="flex w-full flex-col justify-between rounded-2xl border border-obsidian/15 bg-brand-light/70 p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-obsidian/20 bg-volt">
                        <svg viewBox="0 0 80 80" className="h-10 w-10" aria-hidden="true">
                          <circle cx="40" cy="46" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                          <path d="M22 42 C22 28 31 21 40 22 C49 23 57 29 58 40 C46 37 33 38 22 42 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.6" />
                          <circle cx="40" cy="18" r="4.5" fill="#1664FE" stroke="#0F172A" strokeWidth="2.4" />
                          <circle cx="35" cy="47" r="2.2" fill="#0F172A" />
                          <circle cx="46" cy="47" r="2.2" fill="#0F172A" />
                          <path d="M35 54 Q40.5 59 46 53.5" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                          Jawaban Stickman · {currentFaq.code}
                        </span>
                        <h3 className="mt-0.5 text-sm font-bold leading-snug text-obsidian sm:text-base">
                          {currentFaq.question}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-800">{currentFaq.answer}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-obsidian/10 pt-4 text-xs font-medium text-slate-700">
                    <span>Masih butuh info detail lainnya?</span>
                    <a
                      href={SITE_CONFIG.links.waGeneral}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
                    >
                      <span>Chat Staf WA</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
