import { Component, lazy, Suspense, type ReactNode, useMemo, useState } from 'react';
import { ArrowUpRight, Box, LayoutGrid, MessageCircle, Plug, Snowflake, Users, Wifi, Wind } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ArchBackdrop } from '../ui/ArchBackdrop';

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

const ZONE_TIPS: Record<Exclude<AreaId, 'all'>, { title: string; desc: string; perks: string[] }> = {
  main: {
    title: 'Zona Fokus · Meja Utama (Indoor Full AC)',
    desc: 'Paling dekat dengan bar kopi dan paling nyaman untuk kerja laptop lama, skripsi, atau meeting online dengan kursi ergonomis.',
    perks: ['Full AC Tenang', 'Kursi Ergonomis', 'Colokan Pribadi'],
  },
  sofa: {
    title: 'Zona Diskusi · Sofa L (Indoor Full AC)',
    desc: 'Meja lebih lebar dengan sofa empuk untuk kerja kelompok, diskusi proyek, atau nongkrong santai 2–5 orang.',
    perks: ['Cocok 2–5 Orang', 'Sofa Empuk', 'Full AC + Colokan'],
  },
  lesehan: {
    title: 'Zona Santai · Area Lesehan (Indoor AC)',
    desc: 'Duduk santai di panggung lesehan ber-AC — favorit buat nugas bareng teman atau main board game gratis.',
    perks: ['Indoor AC Santai', 'Cocok 2–4 Orang', 'Dekat Colokan'],
  },
  outdoor: {
    title: 'Zona Terbuka · Outdoor Smoking Area',
    desc: 'Area angin sore dan malam yang luas dengan 7 meja bercolokan — bebas merokok dan cocok buat ngobrol ramai-ramai.',
    perks: ['Smoking Area', 'Angin Sore & Malam', 'Colokan Tersedia'],
  },
};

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
  available: { label: 'Tersedia', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  occupied: { label: 'Terisi', className: 'bg-slate-200 text-slate-700 border-slate-300' },
  reserved: { label: 'Direservasi', className: 'bg-amber-50 text-amber-800 border-amber-200' },
};

const STATIC_BADGE = {
  label: 'Info & Reservasi',
  className: 'bg-brand-light text-brand border-brand/20',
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
        <div className="flex min-h-[420px] flex-col items-center justify-center bg-cream px-6 pb-20 pt-10 text-center sm:min-h-[480px]">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-5 py-2.5 text-xs font-bold text-obsidian hover:border-brand hover:text-brand"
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
  liveStatusMap?: Partial<Record<string, TableStatus>>;
  render3DView?: (ctx: {
    tables: TableItem[];
    selectedTable: TableItem;
    onSelectTable: (id: string) => void;
    activeArea: AreaId;
  }) => ReactNode;
}

export function SeatingSection({ liveStatusMap, render3DView }: SeatingSectionProps = {}) {
  const isRenovating = SITE_CONFIG.operational.banner.mode === 'renovation';
  const hasLiveStatus = Boolean(liveStatusMap && Object.keys(liveStatusMap).length > 0);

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

  const isOccupied = hasLiveStatus && selected.status === 'occupied';
  const waText = isOccupied
    ? `Halo Digidreams! Saya lihat ${selected.areaName} ${selected.number} sedang terisi. Boleh info meja lain yang masih kosong di area ${selected.areaName}? Terima kasih.`
    : `Halo Digidreams! Saya mau reservasi ${selected.areaName} ${selected.number}.\nJam datang: ...\nJumlah orang: ...\nMohon konfirmasi ketersediaannya ya, terima kasih.`;

  const reserveUrl = isRenovating
    ? SITE_CONFIG.operational.banner.renovationWaUrl
    : `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(waText)}`;
  const activeZoneTip = area !== 'all' ? ZONE_TIPS[area] : null;
  const activeBadge = hasLiveStatus ? STATUS_BADGE[selected.status] : STATIC_BADGE;

  return (
    <section id="meja" className="blueprint-cream border-t border-obsidian/8 py-11 sm:py-14">
      <ArchBackdrop numeral="03" stamp="CAD FLOORPLAN · 17 TABLES / 72 SEATS" />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5">
        <div data-reveal="" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
              03 — Denah 4 Zona · 17 Meja
            </span>
            <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              {isRenovating ? 'Rencanakan Spot Favoritmu' : 'Pilih Spot Duduk Sebelum Berangkat'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-slate-700">Meja Utama (4) · Sofa L (3) · Lesehan (3) · Outdoor (7)</p>
            <a
              href={SITE_CONFIG.links.liveTables}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-4 py-2 text-xs font-bold text-obsidian shadow-xs transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              <span className={`h-2 w-2 rounded-full ${isRenovating ? 'bg-amber-500' : 'bg-emerald-500'}`} />
              <span>{isRenovating ? 'Lihat Peta Meja' : 'Cek Status Real-Time'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0" aria-label="Filter area meja">
            {AREAS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={area === item.id}
                onClick={() => handleAreaChange(item.id)}
                className={`btn-press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                  area === item.id
                    ? 'border-obsidian bg-obsidian text-white shadow-xs'
                    : 'border-obsidian/12 bg-white text-slate-700 hover:border-brand/50 hover:text-obsidian'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>

          <div
            className="inline-flex items-center rounded-xl border border-obsidian/12 bg-white p-1 shadow-xs"
            role="group"
            aria-label="Mode tampilan denah meja"
          >
            <button
              type="button"
              aria-pressed={viewMode === '3d'}
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === '3d' ? 'bg-brand text-white shadow-xs' : 'text-slate-600 hover:text-obsidian'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>Denah 3D</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'grid' ? 'bg-obsidian text-white shadow-xs' : 'text-slate-600 hover:text-obsidian'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid 2D</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-12">
          {viewMode === '3d' ? (
            <div className="panel-clean overflow-hidden rounded-2xl bg-white lg:col-span-8">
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
                      <div className="flex h-[440px] flex-col items-center justify-center gap-2 bg-cream text-center sm:h-[500px]">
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
                      hasLiveStatus={hasLiveStatus}
                      onFallbackToGrid={() => setViewMode('grid')}
                    />
                  </Suspense>
                )}
              </Live3DErrorBoundary>
            </div>
          ) : (
            <div className="space-y-4 lg:col-span-8">
              <div className="grid content-start grid-cols-2 gap-3 sm:grid-cols-3">
                {tables.map((table) => {
                  const active = selected.id === table.id;
                  const occupied = hasLiveStatus && table.status === 'occupied';
                  const reserved = hasLiveStatus && table.status === 'reserved';

                  let cardClasses =
                    'border-obsidian/12 bg-white text-obsidian hover:border-brand/50 hover:shadow-sm';
                  if (active) {
                    cardClasses = occupied
                      ? 'border-slate-600 bg-slate-700 text-white shadow-md'
                      : 'border-brand bg-brand text-white shadow-md';
                  } else if (occupied) {
                    cardClasses = 'border-slate-200 bg-slate-100/90 text-slate-400 hover:border-slate-300';
                  } else if (reserved) {
                    cardClasses = 'border-amber-200 bg-amber-50/90 text-obsidian hover:border-amber-400';
                  }

                  return (
                    <button
                      key={table.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedId(table.id)}
                      className={`flex min-h-[82px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${cardClasses}`}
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
                      <p className={`mt-1.5 text-xs font-medium ${active ? 'text-white/90' : occupied ? 'text-slate-400' : 'text-slate-500'}`}>
                        {table.env}
                      </p>
                    </button>
                  );
                })}

                {/* 18th slot: completes 3x6 grid cleanly when showing all 17 tables */}
                {area === 'all' && (
                  <a
                    href={SITE_CONFIG.links.waGeneral}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[82px] flex-col justify-between rounded-2xl border border-dashed border-brand/40 bg-brand-light/60 p-3.5 text-left text-obsidian transition-colors hover:border-brand hover:bg-brand-light"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold leading-tight text-brand">Rombongan?</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand" />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-slate-600">Gabung meja / event via WA</p>
                  </a>
                )}
              </div>

              {/* Balanced Zone Info Card when filtered to a single area (eliminates left-column void) */}
              {activeZoneTip && (
                <div className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">{activeZoneTip.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{activeZoneTip.desc}</p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {activeZoneTip.perks.map((perk) => (
                      <span
                        key={perk}
                        className="rounded-full border border-obsidian/10 bg-cream px-3 py-1 text-xs font-semibold text-obsidian"
                      >
                        {perk}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <aside className="lg:col-span-4">
            <div className="panel-clean sticky top-24 rounded-2xl bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand">
                  {selected.areaName}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${activeBadge.className}`}>
                  {isRenovating ? 'Info setelah renovasi' : activeBadge.label}
                </span>
              </div>

              <h3 className="font-display mt-3.5 text-3xl font-extrabold uppercase text-obsidian">
                {selected.areaName} {selected.number}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                {isRenovating
                  ? 'Lihat karakter dan fasilitas tiap zona untuk merencanakan kunjungan. Reservasi dibuka kembali setelah renovasi selesai.'
                  : isOccupied
                  ? 'Meja ini sedang terisi. Kamu bisa cek meja lain yang kosong di Peta Meja Live atau langsung tanya staf kami via WhatsApp.'
                  : 'Setiap meja dilengkapi stopkontak pribadi. Klik tombol di bawah untuk reservasi via WhatsApp, atau cek status kursi real-time sebelum berangkat.'}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-obsidian">
                <div className="flex items-center gap-2 rounded-xl bg-cream px-3 py-2.5">
                  <Plug className="h-4 w-4 text-brand" />
                  <span>Colokan Tiap Meja</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-cream px-3 py-2.5">
                  <Wifi className="h-4 w-4 text-brand" />
                  <span>WiFi {SITE_CONFIG.operational.wifiSpeed}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-cream px-3 py-2.5">
                  {selected.area === 'outdoor' ? (
                    <Wind className="h-4 w-4 text-brand" />
                  ) : (
                    <Snowflake className="h-4 w-4 text-brand" />
                  )}
                  <span>{selected.env}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-cream px-3 py-2.5">
                  <Users className="h-4 w-4 text-brand" />
                  <span>{selected.area === 'sofa' ? 'Cocok 2–5 Orang' : selected.area === 'lesehan' ? 'Cocok 2–4 Orang' : 'Cocok 1–4 Orang'}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={reserveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-colors ${
                    isOccupied ? 'bg-obsidian hover:bg-slate-800' : 'bg-brand hover:bg-brand-dark'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isRenovating ? 'Info Buka Kembali via WA' : isOccupied ? 'Tanya Meja Lain via WA' : 'Reservasi Meja Ini via WA'}</span>
                </a>
                <a
                  href={SITE_CONFIG.links.liveTables}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-obsidian/15 bg-cream px-5 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:border-brand hover:text-brand"
                >
                  <span>{isRenovating ? 'Lihat Peta Meja' : 'Cek Status Kursi Real-Time'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-600">
          {isRenovating
            ? 'Kapasitas kafe 72 kursi di 4 zona. Reservasi gratis tanpa DP dapat dikonfirmasi ke staf setelah kafe buka kembali. Lihat peta meja dan rencanakan spot favoritmu di '
            : 'Total kapasitas kafe 72 kursi. Reservasi meja gratis tanpa DP—cukup konfirmasi ke staf via WhatsApp dan meja ditahan ±15 menit dari jam kedatangan. Cek ketersediaan langsung di '}
          <a href={SITE_CONFIG.links.liveTables} target="_blank" rel="noreferrer" className="font-bold text-obsidian underline underline-offset-2 hover:text-brand">
            Peta Meja Live
          </a>.
        </p>
      </div>
    </section>
  );
}
