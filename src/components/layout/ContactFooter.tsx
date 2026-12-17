import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { navigateToHub, resolveHashNavigation } from '../../utils/hubNavigation';
import { Reveal } from '../ui/Reveal';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyCoordinates = async () => {
    const label = SITE_CONFIG.contact.coordinates.label;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(label);
      } else {
        const el = document.createElement('textarea');
        el.value = label;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked cleanly ignored
    }
  };

  return (
    <footer id="contact" className="scroll-mt-24 bg-[#060E1E] text-[#F4F7FB] border-t border-white/10">
      {/* Contact Block */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 border-b border-white/10">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#3B82FF] font-semibold mb-2">
                KONTAK &amp; LOKASI
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] font-bold text-white mb-3">
                Butuh Bantuan? <em className="text-[#3B82FF]">Hubungi Kami!</em>
              </h2>
              <p className="text-sm text-[#9FB3D4] leading-relaxed mb-5">
                Kalau ada yang ingin kamu tanyakan atau butuh reservasi ruang kelompok, langsung
                hubungi tim kami. Kami balas cepat dan ramah supaya kamu makin nyaman.
              </p>
              <div className="space-y-1.5 text-xs font-mono text-[#C5D3EB]">
                {SITE_CONFIG.contact.travelTimes.map((t) => (
                  <div key={t}>• {t}</div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
              {/* WhatsApp Card */}
              <a
                href={SITE_CONFIG.links.waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-3xl border border-white/15 bg-[#0B172E] hover:border-[#3B82FF] transition-colors flex flex-col justify-start gap-6 min-w-0"
              >
                <MessageCircle className="w-5 h-5 text-[#34D399]" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4]">
                    WhatsApp CS
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-[#3B82FF] mt-2">
                    Chat Sekarang <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="p-5 rounded-3xl border border-white/15 bg-[#0B172E] hover:border-[#3B82FF] transition-colors flex flex-col justify-start gap-6 min-w-0"
              >
                <Mail className="w-5 h-5 text-[#3B82FF]" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4]">
                    Email Resmi
                  </div>
                  <div className="text-[12px] font-bold text-white mt-1 break-all sm:break-normal">
                    {SITE_CONFIG.contact.email}
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-[#3B82FF] mt-2">
                    Kirim Email <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </a>

              {/* Location Card */}
              <div className="p-5 rounded-3xl border border-white/15 bg-[#0B172E] flex flex-col justify-start gap-6 min-w-0">
                <MapPin className="w-5 h-5 text-[#3B82FF]" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4]">
                    Lokasi ({SITE_CONFIG.contact.landmark})
                  </div>
                  <div className="text-xs text-[#E6EEF9] mt-1 leading-relaxed">
                    {SITE_CONFIG.contact.address}
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <a
                      href={SITE_CONFIG.contact.mapsShortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#3B82FF] hover:underline"
                    >
                      Maps <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={copyCoordinates}
                      className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#9FB3D4] hover:text-white cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-[#34D399]" /> Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Koordinat
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Main Sitemap Footer */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <img
            src="/images/logo-dark.png"
            alt={SITE_CONFIG.brand.fullName}
            className="h-8 w-auto mb-4"
          />
          <p className="text-xs text-[#9FB3D4] leading-relaxed mb-4">
            Rekomendasi kopi Sukoharjo &amp; coffee shop nugas dekat Solo (Surakarta &amp; Solo
            Baru). Menyajikan specialty coffee, WiFi 100 Mbps, dan ruang nyaman buka hingga 02.00
            dini hari.
          </p>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#34D399]">
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            Buka Tiap Hari {SITE_CONFIG.operational.hours}
          </div>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-white font-semibold mb-4">
            Eksplorasi
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#9FB3D4]">
            {SITE_CONFIG.footerExploreLinks.map((link) => {
              const isExternal = 'external' in link && link.external;
              const target = !isExternal ? resolveHashNavigation(link.href) : null;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (target) {
                        e.preventDefault();
                        navigateToHub(target);
                      }
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-white font-semibold mb-4">
            Lokasi
          </h4>
          <p className="text-xs text-[#9FB3D4] leading-relaxed mb-3">
            {SITE_CONFIG.contact.address}
          </p>
          <a
            href={SITE_CONFIG.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B82FF] hover:underline"
          >
            Buka Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-white font-semibold mb-4">
            Hubungi Kami
          </h4>
          <ul className="space-y-2.5 text-xs text-[#9FB3D4]">
            <li>
              <a
                href={SITE_CONFIG.links.waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp CS ({SITE_CONFIG.contact.whatsappDisplay})
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram {SITE_CONFIG.contact.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok {SITE_CONFIG.contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized Kinetic Brand Statement */}
      <div className="border-t border-white/10 py-6 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="font-serif font-extrabold text-[36px] sm:text-[72px] lg:text-[96px] leading-[0.95] tracking-[-0.03em] text-white/[0.09] select-none text-center hover:text-[#1664FE]/30 transition-colors duration-500">
            Digidreams Cafe &amp; Space
          </div>
        </div>
      </div>

      {/* SEO Popular Searches & Copyright Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 space-y-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11px] text-[#9FB3D4]">
            <span className="font-mono uppercase tracking-wider text-white/70">
              Pencarian Populer:
            </span>
            {SITE_CONFIG.seoKeywords.map((kw, i) => {
              const isExternal = 'external' in kw && kw.external;
              const target = !isExternal ? resolveHashNavigation(kw.href) : null;
              return (
                <span key={kw.label} className="inline-flex items-center gap-2.5">
                  <a
                    href={kw.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (target) {
                        e.preventDefault();
                        navigateToHub(target);
                      }
                    }}
                    className="hover:text-[#3B82FF] transition-colors"
                  >
                    {kw.label}
                  </a>
                  {i < SITE_CONFIG.seoKeywords.length - 1 && <span className="opacity-35">•</span>}
                </span>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-[11px] text-[#9FB3D4] pb-16 sm:pb-0">
            <span>{SITE_CONFIG.brand.copyright}</span>
            <div className="flex items-center gap-4">
              <a
                href={SITE_CONFIG.links.privacyPolicy}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHub({ targetId: 'faq' });
                }}
                className="hover:text-white transition-colors"
              >
                Bantuan &amp; FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
