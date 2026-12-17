import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, GraduationCap, MessageCircle } from 'lucide-react';
import { DIGITAL_HUB } from '../../data/ecosystem';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { EditorialButton } from '../ui/EditorialButton';
import { Reveal } from '../ui/Reveal';

const SOFTWARE_SCOPES = [
  {
    id: 'landing',
    label: 'Landing Page UMKM',
    duration: 'Estimasi 3–5 hari kerja',
    budget: 'Mulai Rp 1,5 Jt',
    summary: 'Desain custom responsif, form order WhatsApp, & SEO lokal siap tayang.',
  },
  {
    id: 'webapp',
    label: 'Web App / Kasir POS',
    duration: 'Estimasi 2–4 minggu',
    budget: 'Mulai Rp 4 Jt',
    summary: 'Dashboard operasional, manajemen stok/meja, & integrasi QRIS/laporan.',
  },
  {
    id: 'skripsi',
    label: 'Skripsi IT & Portofolio',
    duration: 'Bimbingan bertahap',
    budget: 'Mulai Rp 500rb (Portofolio)',
    summary: 'Diskusi arsitektur sistem, UI/UX, portofolio web, hingga review kode langsung di kafe.',
  },
] as const;

export function DigitalHub() {
  const [scopeId, setScopeId] = useState<(typeof SOFTWARE_SCOPES)[number]['id']>('landing');
  const activeScope = SOFTWARE_SCOPES.find((s) => s.id === scopeId) ?? SOFTWARE_SCOPES[0];
  const scopeWaUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Halo DigiDreams! Saya mau konsultasi estimasi paket ${activeScope.label} (${activeScope.budget}, ${activeScope.duration}).`
  )}`;
  return (
    <section
      id="digital-services"
      className="scroll-mt-24 bg-[#0B172E] text-[#F4F7FB] border-b border-white/10 py-16 md:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            dark
            kicker="SOLUSI DIGITAL & KARIER"
            title={
              <>
                Lebih dari Sekadar Kopi:{' '}
                <em className="text-[#3B82FF]">Bangun Web &amp; Lolos CPNS.</em>
              </>
            }
            description="Sambil fokus nugas, skripsian, atau latihan CAT di DigiDreams Cafe, manfaatkan ekosistem layanan digital & platform karier LulusKerja.id yang siap membantumu melangkah lebih cepat."
          />
        </Reveal>

        {/* Bento 2-Column Split */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Pillar 1: Software & Web House */}
          <Reveal delay={0.05}>
            <div className="h-full border border-white/15 bg-[#112242]/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#3B82FF]/60 transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#3B82FF] font-semibold">
                    <Code2 className="w-4 h-4" />
                    {DIGITAL_HUB.softwareHouse.kicker}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 border border-white/15 rounded-[2px] text-[#9FB3D4]">
                    01 / STUDIO
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-[34px] leading-tight text-white mb-3">
                  {DIGITAL_HUB.softwareHouse.title}
                </h3>
                <p className="text-sm text-[#C5D3EB] leading-relaxed mb-6">
                  {DIGITAL_HUB.softwareHouse.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {DIGITAL_HUB.softwareHouse.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#E6EEF9]">
                      <CheckCircle2 className="w-4 h-4 text-[#3B82FF] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-4">
                {/* Quick Software Scope Estimator */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4] mb-2">
                    Cek Estimasi Cepat:
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {SOFTWARE_SCOPES.map((sc) => {
                      const active = sc.id === scopeId;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setScopeId(sc.id)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1664FE] border-[#3B82FF] text-white'
                              : 'bg-white/5 border-white/12 text-[#C5D3EB] hover:border-white/30'
                          }`}
                        >
                          {sc.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="p-3 rounded-2xl bg-[#071022]/85 border border-white/10 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-bold text-[#34D399]">{activeScope.budget}</span>
                      <span className="text-[#9FB3D4]">{activeScope.duration}</span>
                    </div>
                    <p className="text-[11.5px] text-[#C5D3EB] leading-relaxed">
                      {activeScope.summary}
                    </p>
                  </div>
                </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <EditorialButton
                      variant="brand"
                      href={scopeWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!text-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Konsultasi {activeScope.label}
                    </EditorialButton>
                    <a
                      href={SITE_CONFIG.links.waWebConsult}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#9FB3D4] hover:text-white underline underline-offset-4"
                    >
                      Tanya Umum →
                    </a>
                  </div>
              </div>
            </div>
          </Reveal>

          {/* Pillar 2: LulusKerja.id */}
          <Reveal delay={0.12}>
            <div className="h-full border border-[#1664FE]/45 bg-gradient-to-br from-[#112242] to-[#0D1E42] rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#3B82FF] transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#34D399] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    {DIGITAL_HUB.lulusKerja.kicker}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 bg-[#1664FE] rounded-[2px] text-white font-semibold">
                    BARU
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-[34px] leading-tight text-white mb-3">
                  {DIGITAL_HUB.lulusKerja.title}
                </h3>
                <p className="text-sm text-[#C5D3EB] leading-relaxed mb-6">
                  {DIGITAL_HUB.lulusKerja.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {DIGITAL_HUB.lulusKerja.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#E6EEF9]">
                      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="font-mono text-xs text-amber-300 font-semibold mb-4">
                  {DIGITAL_HUB.lulusKerja.priceTag}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <EditorialButton
                    variant="brand"
                    href={SITE_CONFIG.links.lulusKerjaHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="!text-xs"
                  >
                    Coba Gratis di LulusKerja.id <ArrowUpRight className="w-3.5 h-3.5" />
                  </EditorialButton>
                  <a
                    href={SITE_CONFIG.links.lulusKerjaCvAts}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[#9FB3D4] hover:text-white underline underline-offset-4"
                  >
                    CV ATS AI 1 Menit →
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Offline Discussion Callout Strip */}
        <Reveal delay={0.15}>
          <div className="border border-white/15 bg-[#060E1E]/90 backdrop-blur-xl rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#3B82FF] mb-1">
                KONSULTASI OFFLINE DI LOKASI
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                {DIGITAL_HUB.offlineCallout.title}
              </h4>
              <p className="text-xs sm:text-[13.5px] text-[#9FB3D4] mt-1 leading-relaxed">
                {DIGITAL_HUB.offlineCallout.description}
              </p>
            </div>
            <EditorialButton
              variant="brand"
              href={SITE_CONFIG.links.waOfflineConsult}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 !text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Chat Tim Kami di Lokasi
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
