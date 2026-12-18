import { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, Plug, Snowflake, Users, Wifi } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const AREAS = [
  { id: 'all', label: 'Semua', count: 17 },
  { id: 'main', label: 'Meja Utama', count: 4 },
  { id: 'sofa', label: 'Sofa L', count: 3 },
  { id: 'lesehan', label: 'Area Lesehan', count: 3 },
  { id: 'outdoor', label: 'Outdoor', count: 7 },
] as const;

type AreaId = (typeof AREAS)[number]['id'];

interface TableItem {
  id: string;
  number: number;
  area: Exclude<AreaId, 'all'>;
  areaName: string;
  env: string;
}

const TABLES: TableItem[] = [
  ...Array.from({ length: 4 }, (_, i) => ({ id: `main-${i + 1}`, number: i + 1, area: 'main' as const, areaName: 'Meja Utama', env: 'Indoor Full AC' })),
  ...Array.from({ length: 3 }, (_, i) => ({ id: `sofa-${i + 1}`, number: i + 1, area: 'sofa' as const, areaName: 'Sofa L', env: 'Indoor Full AC' })),
  ...Array.from({ length: 3 }, (_, i) => ({ id: `lesehan-${i + 1}`, number: i + 1, area: 'lesehan' as const, areaName: 'Area Lesehan', env: 'Indoor Santai' })),
  ...Array.from({ length: 7 }, (_, i) => ({ id: `outdoor-${i + 1}`, number: i + 1, area: 'outdoor' as const, areaName: 'Outdoor', env: 'Outdoor Smoking' })),
];

export function SeatingSection() {
  const [area, setArea] = useState<AreaId>('all');
  const [selected, setSelected] = useState<TableItem>(TABLES[0]);

  const tables = useMemo(
    () => (area === 'all' ? TABLES : TABLES.filter((t) => t.area === area)),
    [area],
  );

  const handleAreaChange = (nextArea: AreaId) => {
    setArea(nextArea);
    const list = nextArea === 'all' ? TABLES : TABLES.filter((t) => t.area === nextArea);
    if (list.length > 0) setSelected(list[0]);
  };

  const reserveUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Halo Digidreams! Saya ingin menanyakan reservasi ${selected.areaName} ${selected.number}. Mohon konfirmasi ketersediaannya. Terima kasih.`,
  )}`;

  return (
    <section id="meja" className="border-t border-slate-200/80 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">03 — Denah 4 Zona · 17 Meja</p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-[0.95] text-slate-900 sm:text-5xl">
              Pilih Spot Duduk Sebelum Berangkat
            </h2>
          </div>
          <p className="text-sm text-slate-600">Meja Utama (4) · Sofa L (3) · Area Lesehan (3) · Outdoor (7)</p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter area meja">
          {AREAS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={area === item.id}
              onClick={() => handleAreaChange(item.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                area === item.id
                  ? 'border-obsidian bg-obsidian text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-brand'
              }`}
            >
              {item.label} ({item.count})
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
            {tables.map((table) => {
              const active = selected.id === table.id;
              return (
                <button
                  key={table.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(table)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-brand bg-brand text-white shadow-md'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-brand/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">
                      {table.areaName} {table.number}
                    </span>
                    <Plug className={`h-3.5 w-3.5 ${active ? 'text-volt' : 'text-slate-400'}`} />
                  </div>
                  <p className={`mt-2 text-xs ${active ? 'text-white/85' : 'text-slate-500'}`}>{table.env}</p>
                </button>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                  {selected.areaName}
                </span>
                <span className="text-xs font-medium text-slate-500">Total 72 Kursi</span>
              </div>
              <h3 className="font-display mt-4 text-3xl font-extrabold uppercase text-slate-900">
                {selected.areaName} {selected.number}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Setiap meja dilengkapi stopkontak pribadi. Klik tombol di bawah untuk tanya ketersediaan atau reservasi meja ini ke staf kami via WhatsApp.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Plug className="h-4 w-4 text-brand" />
                  <span>Colokan Tiap Meja</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Wifi className="h-4 w-4 text-brand" />
                  <span>WiFi 100 Mbps</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Snowflake className="h-4 w-4 text-brand" />
                  <span>{selected.env}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Users className="h-4 w-4 text-brand" />
                  <span>Kapasitas: tanya staf</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={reserveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Reservasi Meja Ini via WA</span>
                </a>
                <a
                  href={SITE_CONFIG.links.liveTables}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                >
                  <span>Cek Status Live Kasir POS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Kapasitas keseluruhan kafe 72 kursi; ini adalah panduan zona area, bukan status kosong/terisi secara langsung. Status real-time tersedia di{' '}
          <a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noreferrer" className="font-medium text-slate-700 underline underline-offset-2 hover:text-brand">
            Live POS
          </a>
          ; reservasi perlu dikonfirmasi staf dan ditahan sekitar 15 menit dari waktu kedatangan.
        </p>
      </div>
    </section>
  );
}
