import { lazy, Suspense, type ReactNode, useMemo, useState } from 'react';
import { ArrowUpRight, Box, LayoutGrid, MessageCircle, Plug, Snowflake, Users, Wifi, Wind } from 'lucide-react';
import { Component, type ErrorInfo } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';

const AREAS = [
  { id: 'all', label: 'Semua', count: 17 },
  { id: 'main', label: 'Meja Utama', count: 4 },
  { id: 'sofa', label: 'Sofa L', count: 3 },
  { id: 'lesehan', label: 'Area Lesehan', count: 3 },
  { id: 'outdoor', label: 'Outdoor', count: 7 },
] as const;

type AreaId = (typeof AREAS)[number]['id'];
type ViewMode = 'grid' | '3d';
const LiveTable3D = lazy(() => import('./LiveTable3D'));

interface Live3DErrorBoundaryProps {
  children: ReactNode;
  onSwitchToGrid: () => void;
}

interface Live3DErrorBoundaryState {
  hasError: boolean;
}

class Live3DErrorBoundary extends Component<Live3DErrorBoundaryProps, Live3DErrorBoundaryState> {
  state: Live3DErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): Live3DErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('LiveTable3D gagal ditampilkan:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[460px] flex-col items-center justify-center bg-slate-50 px-6 py-10 text-center sm:min-h-[520px]">
          <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand"><Box className="h-6 w-6" /></span>
            <h3 className="font-display mt-4 text-2xl font-extrabold uppercase text-slate-900">Denah 3D belum tersedia</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Perangkat atau browser ini tidak dapat menampilkan denah 3D. Kamu tetap bisa memilih meja dari Grid 2D atau membuka Live POS.</p>
            <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
              <button type="button" onClick={this.props.onSwitchToGrid} className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Pindah ke Grid 2D</button>
              <a href="https://digidreams.id/live-tables" target="_blank" rel="noreferrer" className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-brand hover:text-brand">Buka Live POS</a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Siap disambungkan ke API Live POS (digidreams.id/live-tables).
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
    env: 'Indoor Santai',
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
  available: { label: 'Siap Dicek', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  occupied: { label: 'Terisi', className: 'bg-slate-200 text-slate-600 border-slate-300' },
  reserved: { label: 'Direservasi', className: 'bg-amber-50 text-amber-700 border-amber-200' },
};

interface SeatingSectionProps {
  /** Opsional: kirim status live per table ID (mis. { 'main-1': 'occupied' }) saat API Live POS sudah tersambung */
  liveStatusMap?: Partial<Record<string, TableStatus>>;
  /** Opsional: slot komponen 3D native (Three.js / R3F) dari tim SE untuk menggantikan iframe Live POS saat mode 3D aktif */
  render3DView?: (ctx: {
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
    : `Halo Digidreams! Saya ingin menanyakan reservasi ${selected.areaName} ${selected.number}. Mohon konfirmasi ketersediaannya. Terima kasih.`;

  const reserveUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(waText)}`;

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
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-slate-600">Meja Utama (4) · Sofa L (3) · Lesehan (3) · Outdoor (7)</p>
            <a
              href={SITE_CONFIG.links.liveTables}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-white px-4 py-2 text-xs font-semibold text-brand shadow-xs transition-colors hover:bg-brand hover:text-white"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Cek Live Meja (POS)</span>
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

          <div
            className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
            role="group"
            aria-label="Mode tampilan denah meja"
          >
            <button
              type="button"
              aria-pressed={viewMode === '3d'}
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === '3d' ? 'bg-brand text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D Live</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'grid' ? 'bg-obsidian text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid 2D</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {viewMode === '3d' ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <span>LIVE POS · Denah 3D Interaktif</span>
                </div>
                <a
                  href={SITE_CONFIG.links.liveTables}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                >
                  <span>Buka Layar Penuh</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {render3DView ? (
                <div className="min-h-[460px] w-full bg-white sm:min-h-[520px]">
                  {render3DView({
                    selectedTable: selected,
                    onSelectTable: setSelectedId,
                    activeArea: area,
                  })}
                </div>
              ) : (
                <Live3DErrorBoundary onSwitchToGrid={() => setViewMode('grid')}>
                  <Suspense fallback={<div className="flex h-[460px] w-full items-center justify-center bg-white text-sm text-slate-500 sm:h-[520px]">Memuat denah 3D...</div>}>
                    <LiveTable3D tables={tablesWithStatus} selectedId={selectedId} onSelectTable={setSelectedId} activeArea={area} onSwitchToGrid={() => setViewMode('grid')} />
                  </Suspense>
                </Live3DErrorBoundary>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-4 py-2.5 text-[11px] text-slate-500">
                <span>Mode 3D dimuat lazy-load agar halaman utama tetap ringan di perangkat mobile.</span>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="font-semibold text-slate-700 underline underline-offset-2 hover:text-brand"
                >
                  Pindah ke Grid 2D
                </button>
              </div>
            </div>
          ) : (
            /* content-start + fixed min-h-[84px] ensures identical card sizing across all filter tabs */
            <div className="grid content-start grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
              {tables.map((table) => {
                const active = selected.id === table.id;
                const occupied = table.status === 'occupied';
                const reserved = table.status === 'reserved';

                let cardClasses = 'border-slate-200 bg-white text-slate-900 hover:border-brand/60';
                if (active) {
                  cardClasses = occupied
                    ? 'border-slate-500 bg-slate-700 text-white shadow-md'
                    : 'border-brand bg-brand text-white shadow-md';
                } else if (occupied) {
                  cardClasses = 'border-slate-200 bg-slate-100/90 text-slate-400 hover:border-slate-300';
                } else if (reserved) {
                  cardClasses = 'border-amber-200 bg-amber-50/70 text-slate-800 hover:border-amber-400';
                }

                return (
                  <button
                    key={table.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(table.id)}
                    className={`flex min-h-[84px] flex-col justify-between rounded-2xl border p-4 text-left transition-all ${cardClasses}`}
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
                            active ? 'bg-white/20 text-white' : 'bg-amber-200/80 text-amber-800'
                          }`}
                        >
                          Booked
                        </span>
                      ) : (
                        <Plug className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-volt' : 'text-slate-400'}`} />
                      )}
                    </div>
                    <p className={`mt-2 text-xs ${active ? 'text-white/85' : occupied ? 'text-slate-400' : 'text-slate-500'}`}>
                      {table.env}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                  {selected.areaName}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    STATUS_BADGE[selected.status].className
                  }`}
                >
                  {STATUS_BADGE[selected.status].label}
                </span>
              </div>

              <h3 className="font-display mt-4 text-3xl font-extrabold uppercase text-slate-900">
                {selected.areaName} {selected.number}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {isOccupied
                  ? 'Meja ini sedang terisi. Kamu bisa cek meja lain yang kosong di Live POS atau langsung tanya staf kami via WhatsApp.'
                  : 'Setiap meja dilengkapi stopkontak pribadi. Klik tombol di bawah untuk tanya ketersediaan atau reservasi meja ini ke staf kami via WhatsApp.'}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Plug className="h-4 w-4 text-brand" />
                  <span>Colokan Tiap Meja</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Wifi className="h-4 w-4 text-brand" />
                  <span>WiFi {SITE_CONFIG.operational.wifiSpeed}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  {selected.area === 'outdoor' ? <Wind className="h-4 w-4 text-brand" /> : <Snowflake className="h-4 w-4 text-brand" />}
                  <span>{selected.env}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
                  <Users className="h-4 w-4 text-brand" />
                  <span>Total 72 Kursi</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={reserveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-colors ${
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
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand hover:text-brand"
                >
                  <span>Buka Layar Penuh Live POS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Kapasitas keseluruhan kafe 72 kursi; panduan ini siap menerima status langsung (kosong / terisi / direservasi) saat terhubung ke API POS. Cek status real-time kasir saat ini di{' '}
          <a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noreferrer" className="font-medium text-slate-700 underline underline-offset-2 hover:text-brand">
            Live POS
          </a>
          ; reservasi perlu dikonfirmasi staf dan ditahan sekitar 15 menit dari waktu kedatangan.
        </p>
      </div>
    </section>
  );
}
