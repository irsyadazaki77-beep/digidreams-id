import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../../data/testimonialsFaq';
import { SITE_CONFIG } from '../../data/siteConfig';

export function EcosystemAndReviews() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const selectedFaqs = [FAQS[2], FAQS[3], FAQS[0], FAQS[4], FAQS[9]].filter(Boolean);

  return (
    <section id="ekosistem" className="bg-white">
      <div className="mx-auto max-w-[1140px] px-5 py-20 md:py-28">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-7 sm:p-9">
            <p className="section-eyebrow">Membership</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-stone-900">Digizens</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">Kumpulkan Poin Jam Terbang dan nikmati diskon 10% untuk menu reguler.</p>
            <a href={SITE_CONFIG.links.registerMember} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-800 hover:text-[#1664FE]">
              Daftar membership <ArrowUpRight size={15} />
            </a>
          </article>
          <article className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-7 sm:p-9">
            <p className="section-eyebrow">Ekosistem Digital</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-stone-900">Digidreams Digital &amp; LulusKerja.id</h2>
            <p className="mt-3 text-sm leading-6 text-stone-600">Layanan pembuatan website dan aplikasi untuk bisnis. LulusKerja.id membantu persiapan karier dan pencarian kerja.</p>
            <a href={SITE_CONFIG.links.waWebConsult} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-800 hover:text-[#1664FE]">
              Konsultasi via WhatsApp <ArrowUpRight size={15} />
            </a>
          </article>
        </div>

        <div className="mt-20">
          <p className="section-eyebrow">Cerita Pengunjung</p>
          <h2 className="section-title">Ruang yang disukai untuk kembali.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((testimonial) => (
              <figure key={testimonial.id} className="flex flex-col rounded-xl bg-[#F3F1EC] p-6">
                <blockquote className="flex-1 text-sm leading-6 text-stone-700">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-5 border-t border-stone-200 pt-4">
                  <p className="text-sm font-semibold text-stone-900">{testimonial.name}</p>
                  <p className="mt-1 text-xs text-stone-500">{testimonial.affiliation}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-20 max-w-3xl">
          <p className="section-eyebrow">Pertanyaan Umum</p>
          <h2 className="section-title">Sebelum berkunjung.</h2>
          <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
            {selectedFaqs.map((faq) => {
              const isOpen = openFaq === faq.code;
              return (
                <div key={faq.code}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : faq.code)} className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-stone-900">
                    {faq.question}<ChevronDown size={17} className={`shrink-0 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <p className="max-w-2xl pb-5 text-sm leading-6 text-stone-600">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}