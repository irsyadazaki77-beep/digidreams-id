import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../../data/testimonialsFaq';

export function ReviewsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const shownFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 5);

  return (
    <section id="faq" className="bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1160px] px-5 py-20 md:py-28">
        <p className="section-eyebrow">05 — Cerita Pengunjung</p>
        <h2 className="section-title">Ruang yang disukai untuk kembali.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.slice(0, 6).map((testimonial) => (
            <figure key={testimonial.id} className="flex h-full flex-col rounded-xl bg-[#F3F1EC] p-6">
              <blockquote className="flex-1 text-sm leading-7 text-stone-700">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-[#E5E3DC] pt-4">
                <p className="text-sm font-semibold text-[#111111]">{testimonial.name}</p>
                <p className="mt-1 text-xs text-stone-500">{testimonial.affiliation}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 max-w-4xl">
          <p className="section-eyebrow">Pertanyaan Umum</p>
          <h2 className="section-title">Sebelum berkunjung.</h2>
          <div className="mt-7 divide-y divide-[#E5E3DC] border-y border-[#E5E3DC]">
            {shownFaqs.map((faq) => {
              const isOpen = openFaq === faq.code;
              return (
                <div key={faq.code}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : faq.code)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-medium leading-6 text-[#111111]">
                    <span><span className="mr-3 text-xs tracking-[0.08em] text-stone-500">{faq.code}</span>{faq.question}</span>
                    <ChevronDown size={17} className={`shrink-0 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <p className="max-w-3xl pb-5 pl-12 text-sm leading-7 text-stone-600">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
          {!showAllFaqs && (
            <button type="button" onClick={() => setShowAllFaqs(true)} className="mt-5 text-sm text-stone-600 underline underline-offset-4 transition-colors hover:text-[#1664FE]">
              Tampilkan semua {FAQS.length} pertanyaan
            </button>
          )}
        </div>
      </div>
    </section>
  );
}