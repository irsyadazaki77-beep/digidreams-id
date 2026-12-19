import { Component, lazy, Suspense, type ReactNode, useMemo, useState } from 'react';
import { ArrowUpRight, Box, LayoutGrid, MessageCircle, Plug, Snowflake, Users, Wifi, Wind } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const LiveTable3D = lazy(() => import('./LiveTable3D'));

const AREAS = [
  { id: 'all', label: 'Semua', count: 17 },
  { id: 'main', label: 'Meja Utama', count: 4 },
  { id: 'sofa', label: 'Sofa L', count: 3 },
  { id: 'lesehan', label: 'Area Lesehan', count: 3 },
  { id: 'outdoor', label: 'Outdoor', count: 7 },
] as const;

type AreaId = (typeof AREAS)[number]['id'];
type ViewMode = 'grid' | '3d';

/**
 * Siap disambungkan ke data ketersediaan meja live (digidreams.id/live-tables).
 * - 'available': siap dipilih / panduan zona normal
 * - 'occupied': tampilan redup + badge Terisi + CTA berubah ke antre / tanya meja lain
 * - 'reserved': badge Direservasi
 */
export type TableStatus = 'available' | 'occupied' | 'reserved';

export interface TableItem {
  id: string;
  number: number;
  area: Exclude<AreaId, 'all'>;
  areaName: string;
  env: string;
  status: TableStatus;
}

const DEFAULT_TABLES: TableItem[] = [
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `main-${i + 1}`,
    number: i + 1,
    area: 'main' as const,
    areaName: 'Meja Utama',
    env: 'Indoor Full AC',
    status: 'available' as TableStatus,
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `sofa-${i + 1}`,
    number: i + 1,
    area: 'sofa' as const,
    areaName: 'Sofa L',
    env: 'Indoor Full AC',
    status: 'available' as TableStatus,
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `lesehan-${i + 1}`,
    number: i + 1,
    area: 'lesehan' as const,
    areaName: 'Area Lesehan',
    env: 'Indoor AC · Santai',
    status: 'available' as TableStatus,
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `outdoor-${i + 1}`,
    number: i + 1,
    area: 'outdoor' as const,
    areaName: 'Outdoor',
    env: 'Outdoor Smoking',
    status: 'available' as TableStatus,
  })),
];

const STATUS_BADGE: Record<TableStatus, { label: string; className: string }> = {
  available: { label: 'Bisa Dipesan', className: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  occupied: { label: 'Terisi', className: 'bg-slate-200 text-slate-700 border-slate-300' },
  reserved: { label: 'Direservasi', className: 'bg-amber-100 text-amber-800 border-amber-300' },
};

interface ErrorBoundaryProps {
  children: ReactNode;
  onFallbackToGrid: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class Live3DErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[460px] flex-col items-center justify-center bg-cream px-6 py-12 text-center sm:min-h-[520px]">
          <p className="font-display text-2xl font-extrabold uppercase text-obsidian">Denah 3D Belum Tersedia</p>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Tampilan denah 3D belum bisa dimuat di perangkat atau browser ini. Kamu tetap bisa memilih meja lewat Grid 2D atau buka Peta Meja langsung.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onFallbackToGrid();
              }}
              className="rounded-full bg-obsidian px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand"
            >
              Pindah ke Grid 2D
            </button>
            <a
              href={SITE_CONFIG.links.liveTables}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 bg-white px-5 py-2.5 text-xs font-bold text-obsidian hover:border-brand hover:text-brand"
            >
              <span>Buka Peta Meja</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface SeatingSectionProps {
  /** Opsional: kirim status live per table ID (mis. { 'main-1': 'occupied' }) saat data live sudah tersambung */
  liveStatusMap?: Partial<Record<string, TableStatus>>;
  /** Opsional: override komponen 3D native dari tim SE jika ingin mengganti LiveTable3D bawaan */
  render3DView?: (ctx: {
    tables: TableItem[];
    selectedTable: TableItem;
    onSelectTable: (id: string) => void;
    activeArea: AreaId;
  }) => ReactNode;
}

export function SeatingSection({ liveStatusMap, render3DView }: SeatingSectionProps = {}) {
  const tablesWithStatus = useMemo(
    () =>
      DEFAULT_TABLES.map((t) => ({
        ...t,
        status: liveStatusMap?.[t.id] ?? t.status,
      })),
    [liveStatusMap],
  );

  const [area, setArea] = useState<AreaId>('all');
  const [selectedId, setSelectedId] = useState<string>(DEFAULT_TABLES[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const tables = useMemo(
    () => (area === 'all' ? tablesWithStatus : tablesWithStatus.filter((t) => t.area === area)),
    [area, tablesWithStatus],
  );

  const selected = useMemo(
    () => tablesWithStatus.find((t) => t.id === selectedId) ?? tables[0] ?? tablesWithStatus[0],
    [selectedId, tables, tablesWithStatus],
  );

  const handleAreaChange = (nextArea: AreaId) => {
    setArea(nextArea);
    const list = nextArea === 'all' ? tablesWithStatus : tablesWithStatus.filter((t) => t.area === nextArea);
    if (list.length > 0) setSelectedId(list[0].id);
  };

  const isOccupied = selected.status === 'occupied';
  const waText = isOccupied
    ? `Halo Digidreams! Saya lihat ${selected.areaName} ${selected.number} sedang terisi. Boleh info meja lain yang masih kosong di area ${selected.areaName}? Terima kasih.`
    : `Halo Digidreams! Saya mau reservasi ${selected.areaName} ${selected.number}.\nJam datang: ...\nJumlah orang: ...\nMohon konfirmasi ketersediaannya ya, terima kasih.`;

  const reserveUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(waText)}`;

  return (
    <section id="meja" className="blueprint-cream border-t border-obsidian/12 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-volt px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-obsidian">
              03 — Denah 4 Zona · 17 Meja
            </span>
            <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              Pilih Spot Duduk Sebelum Berangkat
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-slate-700">Meja Utama (4) · Sofa L (3) · Lesehan (3) · Outdoor (7)</p>
            <a
              href={SITE_CONFIG.links.liveTables}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian bg-white px-4 py-2 text-xs font-bold text-obsidian shadow-[3px_3px_0_#0A0F1E] transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-white"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Cek Ketersediaan Meja</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" aria-label="Filter area meja">
            {AREAS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={area === item.id}
                onClick={() => handleAreaChange(item.id)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                  area === item.id
                    ? 'border-obsidian bg-obsidian text-white shadow-[2px_2px_0_#1664FE]'
                    : 'border-obsidian/15 bg-white text-slate-700 hover:border-obsidian hover:text-obsidian'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>

          <div
            className="inline-flex items-center rounded-xl border border-obsidian/20 bg-white p-1 shadow-[3px_3px_0_rgba(10,15,30,0.08)]"
            role="group"
            aria-label="Mode tampilan denah meja"
          >
            <button
              type="button"
              aria-pressed={viewMode === '3d'}
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === '3d' ? 'bg-brand text-white shadow-xs' : 'text-slate-600 hover:text-obsidian'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D Live</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'grid' ? 'bg-obsidian text-white shadow-xs' : 'text-slate-600 hover:text-obsidian'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid 2D</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {viewMode === '3d' ? (
            <div className="editorial-frame overflow-hidden rounded-2xl bg-white lg:col-span-8">
              <Live3DErrorBoundary onFallbackToGrid={() => setViewMode('grid')}>
                {render3DView ? (
                  render3DView({
                    tables: tablesWithStatus,
                    selectedTable: selected,
                    onSelectTable: setSelectedId,
                    activeArea: area,
                  })
                ) : (
                  <Suspense
                    fallback={
                      <div className="flex h-[470px] flex-col items-center justify-center gap-2 bg-cream text-center sm:h-[540px]">
                        <span className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                        <p className="text-xs font-medium text-slate-600">Memuat denah 3D...</p>
                      </div>
                    }
                  >
                    <LiveTable3D
                      tables={tablesWithStatus}
                      selectedId={selected.id}
                      onSelectTable={setSelectedId}
                      activeArea={area}
                      onFallbackToGrid={() => setViewMode('grid')}
                    />
                  </Suspense>
                )}
              </Live3DErrorBoundary>
            </div>
          ) : (
            /* content-start + fixed min-h-[84px] ensures identical card sizing across all filter tabs */
            <div className="grid content-start grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
              {tables.map((table) => {
                const active = selected.id === table.id;
                const occupied = table.status === 'occupied';
                const reserved = table.status === 'reserved';

                let cardClasses =
                  'border-obsidian/15 bg-white text-obsidian hover:border-obsidian hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#0A0F1E]';
                if (active) {
                  cardClasses = occupied
                    ? 'border-obsidian bg-slate-700 text-white shadow-[4px_4px_0_#0A0F1E]'
                    : 'border-obsidian bg-brand text-white shadow-[4px_4px_0_#0A0F1E] -translate-y-0.5';
                } else if (occupied) {
                  cardClasses = 'border-slate-300 bg-slate-100/90 text-slate-400 hover:border-slate-400';
                } else if (reserved) {
                  cardClasses = 'border-amber-300 bg-amber-50/90 text-obsidian hover:border-amber-500';
                }

                return (
                  <button
                    key={table.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(table.id)}
                    className={`flex min-h-[86px] flex-col justify-between rounded-2xl border-[1.5px] p-4 text-left transition-all ${cardClasses}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold leading-tight">
                        {table.areaName} {table.number}
                      </span>
                      {occupied ? (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          Terisi
                        </span>
                      ) : reserved ? (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            active ? 'bg-white/20 text-white' : 'bg-amber-200/80 text-amber-900'
                          }`}
                        >
                          Booked
                        </span>
                      ) : (
                        <Plug className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-volt' : 'text-brand'}`} />
                      )}
                    </div>
                    <p className={`mt-2 text-xs font-medium ${active ? 'text-white/90' : occupied ? 'text-slate-400' : 'text-slate-600'}`}>
                      {table.env}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          <aside className="lg:col-span-4">
            <div className="editorial-frame sticky top-24 rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-brand/25 bg-brand-light px-3 py-1 text-xs font-bold text-brand">
                  {selected.areaName}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                    STATUS_BADGE[selected.status].className
                  }`}
                >
                  {STATUS_BADGE[selected.status].label}
                </span>
              </div>

              <h3 className="font-display mt-4 text-3xl font-extrabold uppercase text-obsidian">
                {selected.areaName} {selected.number}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {isOccupied
                  ? 'Meja ini sedang terisi. Kamu bisa cek meja lain yang kosong di Peta Meja Live atau langsung tanya staf kami via WhatsApp.'
                  : 'Setiap meja dilengkapi stopkontak pribadi. Klik tombol di bawah untuk tanya ketersediaan atau reservasi meja ini ke staf kami via WhatsApp.'}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs font-semibold text-obsidian">
                <div className="flex items-center gap-2 rounded-xl border border-obsidian/10 bg-cream px-3 py-2.5">
                  <Plug className="h-4 w-4 text-brand" />
                  <span>Colokan Tiap Meja</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-obsidian/10 bg-cream px-3 py-2.5">
                  <Wifi className="h-4 w-4 text-brand" />
                  <span>WiFi {SITE_CONFIG.operational.wifiSpeed}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-obsidian/10 bg-cream px-3 py-2.5">
                  {selected.area === 'outdoor' ? (
                    <Wind className="h-4 w-4 text-brand" />
                  ) : (
                    <Snowflake className="h-4 w-4 text-brand" />
                  )}
                  <span>{selected.env}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-obsidian/10 bg-cream px-3 py-2.5">
                  <Users className="h-4 w-4 text-brand" />
                  <span>{selected.area === 'sofa' ? 'Cocok 2–5 Orang' : selected.area === 'lesehan' ? 'Cocok 2–4 Orang' : 'Cocok 1–4 Orang'}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={reserveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition-colors ${
                    isOccupied ? 'bg-obsidian hover:bg-slate-800' : 'bg-brand hover:bg-brand-dark'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isOccupied ? 'Tanya Meja Lain via WA' : 'Reservasi Meja Ini via WA'}</span>
                </a>
                <a
                  href={SITE_CONFIG.links.liveTables}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-obsidian/20 bg-cream px-5 py-2.5 text-xs font-bold text-obsidian transition-colors hover:border-obsidian hover:bg-white"
                >
                  <span>Buka Peta Meja Layar Penuh</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-600">
          Total kapasitas kafe 72 kursi. Reservasi meja gratis tanpa DP—cukup konfirmasi ke staf via WhatsApp dan meja ditahan ±15 menit dari jam kedatangan. Cek ketersediaan langsung di{' '}
          <a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noreferrer" className="font-bold text-obsidian underline underline-offset-2 hover:text-brand">
            Peta Meja Live
          </a>.
        </p>
      </div>
    </section>
  );
}
