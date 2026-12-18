import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const AREAS = [
  { name: 'Meja Utama', count: 4, detail: 'Indoor Full AC · Colokan tiap meja · Cocok fokus solo/laptop' },
  { name: 'Sofa L', count: 3, detail: 'Indoor Full AC · Colokan · Cocok kerja kelompok & diskusi' },
  { name: 'Area Lesehan', count: 3, detail: 'Indoor Full AC · Colokan · Santai untuk belajar lama' },
  { name: 'Outdoor', count: 7, detail: 'Area Terbuka · Smoking Area · Suasana malam santai' },
];

export function SeatingSection() {
  const [selected, setSelected] = useState<{ area: string; number: number } | null>(null);
  const reserveUrl = selected
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(`Halo Digidreams! Saya ingin reservasi ${selected.area} ${selected.number}. Mohon konfirmasi ketersediaannya. Terima kasih.`)}`
    : '#meja';
  return (
    <section id="meja" className="bg-[#F3F1EC]">
      <div className="mx-auto max-w-[1160px] px-5 py-16 md:py-16">
        <p className="section-eyebrow">03 — Area &amp; 17 Meja</p>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><h2 className="section-title">Pilih spot duduk sebelum berangkat.</h2><p className="section-description">Pilih area, lalu tentukan nomor meja untuk mengajukan reservasi.</p></div><a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-[#1664FE]">Cek Status Live POS <ArrowUpRight size={14} /></a></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{AREAS.map((area) => <button type="button" key={area.name} onClick={() => setSelected({ area: area.name, number: 1 })} aria-pressed={selected?.area === area.name} className={`rounded-xl border bg-white p-5 text-left transition-colors ${selected?.area === area.name ? 'border-[#111111]' : 'border-[#E5E3DC] hover:border-stone-400'}`}><span className="text-xs uppercase tracking-wide text-stone-500">{area.count} meja</span><h3 className="mt-2 text-lg font-semibold text-[#111111]">{area.name}</h3><p className="mt-2 text-sm leading-6 text-stone-600">{area.detail}</p></button>)}</div>
        {selected && <div className="mt-6 rounded-xl border border-[#E5E3DC] bg-white p-5"><p className="text-sm font-semibold text-[#111111]">Pilih nomor — {selected.area}</p><div className="mt-3 flex flex-wrap gap-2">{Array.from({ length: AREAS.find((area) => area.name === selected.area)?.count ?? 0 }, (_, index) => index + 1).map((number) => <button type="button" key={number} onClick={() => setSelected({ ...selected, number })} aria-pressed={selected.number === number} className={`rounded-full border px-4 py-2 text-sm ${selected.number === number ? 'border-[#111111] bg-[#111111] text-white' : 'border-[#E5E3DC] hover:border-stone-500'}`}>{selected.area} {number}</button>)}</div><div className="mt-5 flex flex-wrap items-center gap-4"><a className="button-primary" href={reserveUrl} target="_blank" rel="noopener noreferrer">Reservasi Meja Ini via WA →</a><a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 underline underline-offset-2 hover:text-[#1664FE]">Cek Status Live POS di digidreams.id/live-tables ↗</a></div></div>}
      </div>
    </section>
  );
}