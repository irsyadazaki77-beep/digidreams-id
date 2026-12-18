import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function EcosystemSection() {
  return (
    <section id="ekosistem" className="bg-white">
      <div className="mx-auto max-w-[1160px] px-5 py-16 md:py-16">
        <p className="section-eyebrow">04 — Ekosistem</p>
        <h2 className="section-title">Ruang kerja. Gagasan. Langkah berikutnya.</h2>

        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          <article className="border-t border-[#E5E3DC] py-6">
            <p className="text-xs uppercase tracking-[0.08em] text-stone-500">Software &amp; Web House</p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-[#111111]">Dari ide digital ke produk yang bekerja.</h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">Jasa website bisnis, web app/POS dengan Next.js dan React, landing page, hingga bimbingan skripsi IT. Mulai Rp 500rb.</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href={SITE_CONFIG.links.waWebConsult} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] hover:text-[#1664FE]">Konsultasi via WA <ArrowUpRight size={15} /></a>
              <a href={SITE_CONFIG.links.waWebEstimate} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-[#1664FE]">Tanya Estimasi <ArrowUpRight size={15} /></a>
            </div>
          </article>

          <article className="border-t border-[#E5E3DC] py-6">
            <p className="text-xs uppercase tracking-[0.08em] text-stone-500">Karier &amp; Persiapan</p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-[#111111]">LulusKerja.id</h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">Tryout CAT SKD/SKB dengan AI Tutor 24/7, persiapan formasi CPNS 2026, dan AI CV Builder ATS Harvard. Gratis 55 Diamond, mulai Rp 9rb, kode WISUDA10.</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href={SITE_CONFIG.links.lulusKerjaHome} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] hover:text-[#1664FE]">Coba di LulusKerja.id <ArrowUpRight size={15} /></a>
              <a href={SITE_CONFIG.links.lulusKerjaCvAts} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-[#1664FE]">Bikin CV ATS AI <ArrowUpRight size={15} /></a>
            </div>
          </article>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 border-y border-[#E5E3DC] py-5 sm:flex-row sm:items-center">
          <p className="text-sm leading-6 text-stone-600">Lagi nugas di kafe? Bisa diskusi offline bareng tim kami langsung di lokasi.</p>
          <a href={SITE_CONFIG.links.waOfflineConsult} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-medium text-[#111111] hover:text-[#1664FE]">Chat Tim di Lokasi →</a>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-eyebrow">Membership · Digizens</p>
            <h3 className="mt-3 max-w-lg font-heading text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#111111]">Satu Kartu Virtual, Diskon Tiap Kunjungan.</h3>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-stone-600">
              <li>100% gratis daftar.</li>
              <li>Diskon 10% untuk menu reguler.</li>
              <li>Poin Jam Terbang bisa ditukar kopi atau merchandise.</li>
              <li>Peluang Free Coworking 1 Bulan di leaderboard 5 tier.</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              <a href={SITE_CONFIG.links.registerMember} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] hover:text-[#1664FE]">Daftar Member Gratis <ArrowUpRight size={15} /></a>
              <a href={SITE_CONFIG.links.leaderboard} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-[#1664FE]">Cek Leaderboard <ArrowUpRight size={15} /></a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#111111] p-7 text-[#FAF9F6] sm:p-9">
            <div className="flex items-center justify-between">
              <img src="/images/logo-dark.png" alt="Digidreams" className="h-7 w-auto brightness-0 invert" />
              <span className="text-[10px] tracking-[0.12em] text-white/60">PRO TIER</span>
            </div>
            <p className="mt-12 text-xs tracking-[0.16em] text-white/65">DIGIZEN PASS</p>
            <p className="mt-5 font-mono text-lg tracking-[0.14em]">8820 •••• •••• 2026</p>
            <p className="mt-8 text-[10px] tracking-[0.12em] text-white/55">MEMBER CARD · VIRTUAL</p>
          </div>
        </div>
      </div>
    </section>
  );
}