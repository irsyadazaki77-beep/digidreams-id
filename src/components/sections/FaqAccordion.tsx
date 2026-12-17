import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Plus } from 'lucide-react';
import { FAQS } from '../../data/testimonialsFaq';
import { SITE_CONFIG } from '../../data/siteConfig';
import { EditorialButton } from '../ui/EditorialButton';
import { Reveal } from '../ui/Reveal';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-16 md:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
        {/* Left 4 cols Sticky Header */}
        <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-primary)] font-semibold mb-2">
            TANYA JAWAB (FAQ)
          </div>
          <h2 className="font-serif text-3xl sm:text-[38px] leading-[1.12] tracking-[-0.025em] font-bold text-[var(--ink-primary)] mb-3">
            Semua Jawaban Ada di Sini,{' '}
            <em className="text-[var(--accent-primary)]">Yuk Cari Bareng!</em>
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
            Mulai dari fasilitas, jarak dari Solo Baru &amp; Kota Solo, paket coworking, hingga
            keuntungan membership gratis.
          </p>
          <EditorialButton
            variant="outline"
            href={SITE_CONFIG.links.waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="!text-xs"
          >
            <MessageCircle className="w-4 h-4 text-[var(--accent-primary)]" /> Masih Bingung? Tanya
            via WA
          </EditorialButton>
        </Reveal>

        {/* Right 8 cols Soft Curved Accordion */}
        <div className="lg:col-span-8 space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.code}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[var(--accent-primary)]/45 bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.code}`}
                  className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)] shrink-0">
                      {item.code}
                    </span>
                    <span className="text-[15px] sm:text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full border border-[var(--border-hairline)] flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-45 bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                        : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.code}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 px-5 pl-14 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
