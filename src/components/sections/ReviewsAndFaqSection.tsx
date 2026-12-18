import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../../data/testimonialsFaq';

export function ReviewsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const shownFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 5);
  return <section id="faq" className="bg-[#FAF9F6]"><div className="mx-auto max-w-[1160px] px-5 py-16 md:py-16">
    <p className="section-eyebrow">05 — Ulasan &amp; FAQ</p><h2 className="section-title">Ruang yang disukai untuk kembali.</h2>
    <div className="mt-8 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">{TESTIMONIALS.slice(0, 6).map((testimonial) => <figure key={testimonial.id} className="mb-4 break-inside-avoid rounded-xl bg-[#F3F1EC] p-6"><blockquote className="text-sm leading-7 text-stone-700">“{testimonial.quote}”</blockquote><figcaption className="mt-5 border-t border-[#E5E3DC] pt-4"><p className="text-sm font-semibold text-[#111111]">{testimonial.name}</p><p className="mt-1 text-xs text-stone-500">{testimonial.affiliation}</p></figcaption></figure>)}</div>
    <div className="mt-16 grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><p className="section-eyebrow">Pertanyaan Umum</p><h2 className="section-title">Sebelum berkunjung.</h2><p className="section-description">Informasi singkat untuk membantu merencanakan kunjungan.</p>{!showAllFaqs && <button type="button" onClick={() => setShowAllFaqs(true)} className="mt-5 text-sm text-stone-600 underline underline-offset-4 hover:text-[#1664FE]">Tampilkan semua {FAQS.length} pertanyaan</button>}</div>
    <div className="lg:col-span-8"><div className="divide-y divide-[#E5E3DC] border-y border-[#E5E3DC]">{shownFaqs.map((faq) => { const isOpen = openFaq === faq.code; return <div key={faq.code}><button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : faq.code)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-medium leading-6 text-[#111111]"><span><span className="mr-3 text-xs tracking-wide text-stone-500">{faq.code}</span>{faq.question}</span><ChevronDown size={17} className={`shrink-0 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} /></button>{isOpen && <p className="max-w-3xl pb-5 pl-12 text-sm leading-7 text-stone-600">{faq.answer}</p>}</div>; })}</div></div></div>
  </div></section>;
}
