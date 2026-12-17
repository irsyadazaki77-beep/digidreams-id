import { useMemo, useState } from 'react';
import { ArrowUpRight, Plug, Snowflake, Users } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const AREAS = [
  { id: 'all', label: 'Semua', count: 17 },
  { id: 'main', label: 'Meja Utama', count: 4 },
  { id: 'sofa', label: 'Sofa L', count: 3 },
  { id: 'lesehan', label: 'Area Lesehan', count: 3 },
  { id: 'outdoor', label: 'Outdoor', count: 7 },
] as const;

const TABLES = [
  ...Array.from({ length: 4 }, (_, i) => ({ id: `main-${i + 1}`, number: i + 1, area: 'main', areaName: 'Meja Utama' })),
  ...Array.from({ length: 3 }, (_, i) => ({ id: `sofa-${i + 1}`, number: i + 1, area: 'sofa', areaName: 'Sofa L' })),
  ...Array.from({ length: 3 }, (_, i) => ({ id: `lesehan-${i + 1}`, number: i + 1, area: 'lesehan', areaName: 'Area Lesehan' })),
  ...Array.from({ length: 7 }, (_, i) => ({ id: `outdoor-${i + 1}`, number: i + 1, area: 'outdoor', areaName: 'Outdoor' })),
];

export function SeatingSection() {
  const [area, setArea] = useState<(typeof AREAS)[number]['id']>('all');
  const [selected, setSelected] = useState<(typeof TABLES)[number] | null>(null);
  const tables = useMemo(() => area === 'all' ? TABLES : TABLES.filter((table) => table.area === area), [area]);

  const reserveUrl = selected
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(`Halo Digidreams! Saya ingin menanyakan reservasi ${selected.areaName} ${selected.number}. Mohon konfirmasi ketersediaannya. Terima kasih.`)}`
    : SITE_CONFIG.links.waReserveTable;
  const detailUrl = selected
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(`Halo Digidreams! Saya ingin menanyakan detail kapasitas dan fasilitas ${selected.areaName} ${selected.number}. Terima kasih.`)}`
    : SITE_CONFIG.links.waGeneral;

  return (
    <section id="meja" className="bg-[#F3F1EC]">
      <div className="mx-auto max-w-[1160px] px-5 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-eyebrow">Denah 17 Meja</p>
            <h2 className="section-title">Pilih spot duduk sebelum berangkat.</h2>
          </div>
          <p className="text-sm leading-6 text-stone-600">17 Meja · 4 Area: Meja Utama (4), Sofa L (3), Lesehan (3), Outdoor (7)</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter area meja">
          {AREAS.map((item) => (
            <button key={item.id} type="button" aria-pressed={area === item.id} onClick={() => { setArea(item.id); setSelected(null); }}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${area === item.id ? 'border-[#111111] bg-[#111111] text-white' : 'border-[#E5E3DC] bg-white text-stone-600 hover:border-stone-400'}`}>
              {item.label} ({item.count})
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tables.map((table) => {
            const isSelected = selected?.id === table.id;
            return (
              <button key={table.id} type="button" aria-pressed={isSelected} onClick={() => setSelected(isSelected ? null : table)}
                className={`rounded-xl border bg-white p-4 text-left transition-colors ${isSelected ? 'border-[#111111]' : 'border-[#E5E3DC] hover:border-stone-400'}`}>
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#111111]">{table.areaName} {table.number}</span>
                  <span className="text-xs text-stone-500">Denah area</span>
                </span>
                <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1"><Users size={13} /> Kursi: tanya staf*</span>
                  <span className="inline-flex items-center gap-1"><Plug size={13} /> Colokan</span>
                  <span className="inline-flex items-center gap-1"><Snowflake size={13} /> AC / outdoor</span>
                </span>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#E5E3DC] bg-white p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#111111]">{selected.areaName} {selected.number}</p>
              <p className="mt-1 text-sm leading-6 text-stone-600">Setiap meja dilengkapi colokan. <a href={detailUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-[#1664FE]">Tanya kapasitas dan konfigurasi kursi</a>; ketersediaan perlu dikonfirmasi staf.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a className="button-primary" href={reserveUrl} target="_blank" rel="noreferrer">Reservasi Meja Ini via WA →</a>
              <a className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-[#1664FE]" href={SITE_CONFIG.links.liveTables} target="_blank" rel="noreferrer">Cek Status Live POS <ArrowUpRight size={14} /></a>
            </div>
          </div>
        )}

        <p className="mt-5 text-xs leading-5 text-stone-500">Kapasitas keseluruhan kafe 72 kursi; detail per meja tidak dipublikasikan. Ini adalah indeks area, bukan status ketersediaan. Status real-time kasir POS tersedia di <a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-[#1664FE]">Live POS</a>; reservasi perlu dikonfirmasi staf.</p>
      </div>
    </section>
  );
}