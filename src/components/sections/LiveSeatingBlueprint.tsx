import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Armchair,
  Box,
  Clock,
  Coffee,
  Columns2,
  Eye,
  Info,
  Laptop,
  MapPin,
  Maximize2,
  MessageCircle,
  Minimize2,
  PlugZap,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Sun,
  Users,
  Wifi,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { TABLE_ZONES, type CafeTable, type TableStatus } from '../../data/tables';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useLiveTables } from '../../hooks/useLiveTables';
import { useTheme } from '../../hooks/useTheme';
import { navigateToHub } from '../../utils/hubNavigation';
import { saveSelectedTable } from '../../utils/tableSelection';
import { RollingNumber } from '../ui/RollingNumber';

const IsometricTableScene = lazy(() => import('./IsometricTableScene'));

const ZONE_ICONS: Record<string, typeof Laptop> = {
  all: Activity,
  meja_utama: Laptop,
  sofa_l: Armchair,
  lesehan: Users,
  outdoor: Sun,
};

const WFC_HOURS = [
  {
    slot: '09:00 – 13:00',
    label: 'Morning Deep Work',
    status: 'Paling Sepi • < 35%',
    tone: 'text-emerald-600 bg-emerald-500/12 border-emerald-500/30',
  },
  {
    slot: '14:00 – 17:30',
    label: 'Afternoon Flow',
    status: 'Sedang • ~60% terisi',
    tone: 'text-amber-600 bg-amber-500/12 border-amber-500/30',
  },
  {
    slot: '19:30 – 23:00',
    label: 'Peak Social & Mabar',
    status: 'Ramai • > 85%',
    tone: 'text-rose-500 bg-rose-500/12 border-rose-500/30',
  },
];

function getStatusStyles(status: TableStatus, isNight: boolean) {
  if (status === 'available') {
    return {
      fill: isNight ? '#064e3b' : '#ecfdf5',
      stroke: '#10b981',
      text: isNight ? '#6ee7b7' : '#047857',
      titleFill: isNight ? '#f8fafc' : '#0f172a',
      label: 'Tersedia',
      badge: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/35',
    };
  }
  if (status === 'booked') {
    return {
      fill: isNight ? '#78350f' : '#fffbeb',
      stroke: '#d97706',
      text: isNight ? '#fcd34d' : '#b45309',
      titleFill: isNight ? '#f8fafc' : '#0f172a',
      label: 'Booked',
      badge: 'bg-amber-500/15 text-amber-600 border-amber-500/35',
    };
  }
  return {
    fill: isNight ? '#881337' : '#fff1f2',
    stroke: '#e11d48',
    text: isNight ? '#fda4af' : '#be123c',
    titleFill: isNight ? '#f8fafc' : '#0f172a',
    label: 'Terpakai',
    badge: 'bg-rose-500/15 text-rose-500 border-rose-500/35',
  };
}

export function LiveSeatingBlueprint() {
  const { theme } = useTheme();
  const isNight = theme === 'night';
  const {
    tables,
    activeZone,
    setActiveZone,
    selectedTable,
    setSelectedTableId,
    simPeakMode,
    setSimPeakMode,
    stats,
    lastSyncedAt,
    isSyncing,
    syncTables,
  } = useLiveTables();

  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [hoveredTable, setHoveredTable] = useState<CafeTable | null>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullscreen]);

  const handleSelectTable = (table: CafeTable) => {
    setSelectedTableId(table.id);
    if (table.status === 'available') {
      saveSelectedTable({
        id: table.id,
        code: table.code,
        name: table.name,
        zoneLabel: table.zoneLabel,
      });
    }
  };

  const handleFindNextAvailable2D = () => {
    const pool = tables.filter((t) => (activeZone === 'all' || t.zone === activeZone) && t.status === 'available');
    const source = pool.length > 0 ? pool : tables.filter((t) => t.status === 'available');
    if (source.length === 0) return;
    const idx = source.findIndex((t) => t.id === selectedTable.id);
    handleSelectTable(source[(idx + 1) % source.length]);
  };

  const handleOrderForTable = (table: CafeTable) => {
    if (table.status !== 'available') return;
    saveSelectedTable({
      id: table.id,
      code: table.code,
      name: table.name,
      zoneLabel: table.zoneLabel,
    });
    setIsFullscreen(false);
    navigateToHub({ targetId: 'menu' });
  };

  const statusMeta = getStatusStyles(selectedTable.status, isNight);
  const formattedTime = lastSyncedAt.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const waBookOnlyUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    selectedTable.status === 'available'
      ? `Halo Digidreams! Saya mau booking ${selectedTable.name} (${selectedTable.zoneLabel}) saja dulu.\nJam datang:\nJumlah orang:`
      : `Halo Digidreams! Saya lihat ${selectedTable.name} sedang ${selectedTable.status === 'booked' ? 'dibooking' : 'terisi'}. Boleh info meja kosong yang mirip atau masuk daftar antre?`
  )}`;

  return (
    <section
      id="live-seating"
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[var(--bg-canvas)] overflow-y-auto py-4'
          : 'scroll-mt-24 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-5 md:py-8'
      }
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-5 md:px-10 space-y-3.5">
        {/* Clean Single-Row Live Summary + Mode Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="inline-flex items-center gap-1">
                <RollingNumber value={stats.available} prefix="" />
                <span>/ {stats.total} Meja Kosong</span>
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-mono text-[var(--ink-secondary)]">
              <Armchair className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="inline-flex items-center gap-1">
                <RollingNumber value={stats.availableSeats} prefix="" />
                <span>kursi tersedia</span>
              </span>
            </div>
            <span className="text-[11px] font-mono text-[var(--ink-muted)] inline-flex items-center gap-1.5">
              <span>{simPeakMode ? 'Simulasi Jam Ramai (20:30)' : 'Denah Demo • Bukan Data Live'}</span>
              <span>•</span>
              <span>Waktu demo diperbarui {formattedTime} WIB</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* 3D vs 2D View Switcher */}
            <div
              className="inline-flex rounded-xl bg-[var(--bg-surface)] p-1 border border-[var(--border-hairline)]"
              role="tablist"
              aria-label="Mode tampilan denah meja"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  viewMode === '3d'
                    ? 'bg-[#0B172E] text-white shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>Ruang 3D</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '2d'}
                onClick={() => setViewMode('2d')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  viewMode === '2d'
                    ? 'bg-[#0B172E] text-white shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Denah 2D</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOnlyAvailable((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                onlyAvailable
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Hanya Kosong</span>
            </button>

            <button
              type="button"
              onClick={() => setSimPeakMode((prev) => !prev)}
              title="Simulasikan okupansi saat jam ramai malam"
              className={`px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                simPeakMode
                  ? 'bg-rose-500/15 border-rose-500/35 text-rose-500'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{simPeakMode ? 'Mode Normal' : 'Jam Ramai'}</span>
            </button>

            <button
              type="button"
              onClick={syncTables}
              disabled={isSyncing}
              title="Perbarui waktu demo (status meja tetap simulasi)"
              aria-label="Perbarui waktu demo"
              className="p-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] inline-flex items-center transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[var(--accent-primary)] ${isSyncing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Clear House Booking Rules Strip */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[11.5px] text-[var(--ink-secondary)]">
          <span className="font-mono uppercase tracking-wider text-[10px] font-semibold text-[var(--accent-primary)]">
            Aturan Meja:
          </span>
          <span>Datang langsung gratis booking</span>
          <span className="text-[var(--border-strong)]">•</span>
          <span>Reservasi WA menahan meja ± 15 menit</span>
          <span className="text-[var(--border-strong)]">•</span>
          <span>Tanpa minimal order</span>
        </div>

        {/* Zone Tabs — Exact parity with digidreams.id/live-tables */}
        <div className="flex sm:flex-wrap gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0">
          {TABLE_ZONES.map((zone) => {
            const ZoneIcon = ZONE_ICONS[zone.id] ?? Activity;
            const active = activeZone === zone.id;
            const countAvail =
              zone.id === 'all'
                ? stats.available
                : tables.filter((t) => t.zone === zone.id && t.status === 'available').length;
            const countTotal =
              zone.id === 'all' ? stats.total : tables.filter((t) => t.zone === zone.id).length;

            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveZone(zone.id)}
                className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#1664FE] text-white border-[#1664FE] shadow-sm'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <ZoneIcon className="w-3.5 h-3.5" />
                <span>{zone.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {countAvail}/{countTotal}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Split View: Exact 3D Three.js Scene / 2D 960x760 Blueprint + Selected Table Inspector */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Left: Interactive Map Container */}
          <div className="xl:col-span-8 flex flex-col">
            {viewMode === '3d' ? (
              webglUnsupported ? (
                <div className="rounded-3xl border border-amber-500/35 bg-amber-500/10 p-6 text-center space-y-3">
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    Browser/GPU ini tidak mengaktifkan akselerasi WebGL 3D.
                  </p>
                  <button
                    type="button"
                    onClick={() => setViewMode('2d')}
                    className="px-4 py-2 rounded-xl bg-[#1664FE] text-white text-xs font-semibold cursor-pointer"
                  >
                    Buka Denah Sketsa 2D
                  </button>
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="h-[460px] sm:h-[520px] rounded-3xl border border-[var(--border-hairline)] bg-[#090d16] flex flex-col items-center justify-center gap-3 text-slate-300">
                      <div className="w-9 h-9 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
                      <p className="text-xs font-mono">Memuat Ruang 3D Digidreams Cafe...</p>
                    </div>
                  }
                >
                  <IsometricTableScene
                    tables={tables}
                    activeZone={activeZone}
                    selectedTableId={selectedTable.id}
                    onlyAvailable={onlyAvailable}
                    defaultNight={isNight}
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={() => setIsFullscreen((v) => !v)}
                    onSelectTable={handleSelectTable}
                    onWebGLError={() => setWebglUnsupported(true)}
                  />
                </Suspense>
              )
            ) : (
              <div className="relative rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-3 sm:p-4 overflow-hidden">
                {/* 2D Toolbar: Cari Kosong + Zoom + Mobile Scroll Indicator */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleFindNextAvailable2D}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Cari Kosong</span>
                    </button>
                    <span className="text-[11px] font-mono text-[var(--ink-muted)] sm:hidden">
                      Geser denah →
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-0.5 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                      aria-label="Perkecil denah 2D"
                      className="p-1.5 rounded-md text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom(1)}
                      aria-label="Reset zoom 2D"
                      className="px-2 py-1 rounded-md font-mono text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer inline-flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{Math.round(mapZoom * 100)}%</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                      aria-label="Perbesar denah 2D"
                      className="p-1.5 rounded-md text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFullscreen((v) => !v)}
                      title={isFullscreen ? 'Keluar Layar Penuh (Esc)' : 'Buka Denah Layar Penuh'}
                      aria-label={isFullscreen ? 'Keluar layar penuh' : 'Buka layar penuh'}
                      className="p-1.5 rounded-md text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer border-l border-[var(--border-hairline)] ml-0.5 pl-2"
                    >
                      {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Hover Quick Preview Pill in 2D */}
                {hoveredTable && (
                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B172E]/92 border border-white/15 text-xs text-white shadow-lg absolute top-14 right-4 z-20 pointer-events-none">
                    <span className="font-bold">{hoveredTable.name}</span>
                    <span className="text-white/50">•</span>
                    <span className="font-mono text-[11px] text-emerald-300">
                      {hoveredTable.status === 'available'
                        ? `Kosong (${hoveredTable.capacity}P)`
                        : hoveredTable.status === 'booked'
                          ? 'Booked'
                          : `Terpakai (${hoveredTable.occupiedSeats}/${hoveredTable.capacity})`}
                    </span>
                  </div>
                )}

                <div className="w-full overflow-x-auto pb-2">
                  <div style={{ width: `${Math.round(mapZoom * 100)}%`, minWidth: '660px' }}>
                    <svg
                      viewBox="0 0 960 760"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Denah 2D Lengkap Meja Digidreams Cafe and Space"
                    >
                      <defs>
                        <pattern id="blueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                          <path
                            d="M 24 0 L 0 0 0 24"
                            fill="none"
                            stroke={isNight ? 'rgba(148,163,184,0.12)' : '#e2e8f0'}
                            strokeWidth="0.8"
                          />
                        </pattern>
                      </defs>

                      {/* Indoor Main Hall Outer Wall */}
                      <rect
                        x="20"
                        y="20"
                        width="920"
                        height="535"
                        rx="16"
                        fill={isNight ? '#0B172E' : '#ffffff'}
                        stroke={isNight ? '#334155' : '#cbd5e1'}
                        strokeWidth="2.5"
                      />
                      <rect x="20" y="20" width="920" height="535" rx="16" fill="url(#blueprintGrid)" opacity="0.55" />

                      {/* AREA MEJA UTAMA (4 Meja Coworking) */}
                      <rect
                        x="38"
                        y="38"
                        width="335"
                        height="365"
                        rx="12"
                        fill={isNight ? 'rgba(15,23,42,0.55)' : '#f8fafc'}
                        stroke={isNight ? '#334155' : '#cbd5e1'}
                        strokeWidth="1.5"
                        strokeDasharray="6 4"
                        opacity={activeZone === 'all' || activeZone === 'meja_utama' ? 1 : 0.35}
                      />
                      <text
                        x="54"
                        y="56"
                        fill={isNight ? '#94a3b8' : '#475569'}
                        fontSize="10"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        AREA MEJA UTAMA (4 MEJA COWORKING)
                      </text>
                      {/* Dinding Neon DIGIDREAMS + AC */}
                      <rect x="20" y="75" width="7" height="295" rx="3" fill="#2563eb" opacity="0.9" />
                      <text
                        x="48"
                        y="225"
                        fill="#3b82f6"
                        fontSize="9"
                        fontWeight="800"
                        letterSpacing="0.14em"
                        textAnchor="middle"
                        transform="rotate(-90, 48, 225)"
                      >
                        DINDING NEON DIGIDREAMS
                      </text>
                      <g transform="translate(56, 206)">
                        <rect x="0" y="0" width="30" height="15" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
                        <text x="15" y="10.5" fill="#1d4ed8" fontSize="8" fontWeight="800" textAnchor="middle">
                          AC
                        </text>
                      </g>
                      <g transform="translate(262, 74)">
                        <rect
                          x="0"
                          y="0"
                          width="98"
                          height="24"
                          rx="6"
                          fill={isNight ? '#1e293b' : '#f1f5f9'}
                          stroke={isNight ? '#475569' : '#cbd5e1'}
                          strokeWidth="1"
                        />
                        <text
                          x="49"
                          y="15"
                          fill={isNight ? '#cbd5e1' : '#64748b'}
                          fontSize="8.5"
                          fontWeight="600"
                          textAnchor="middle"
                        >
                          Cermin & Tanaman
                        </text>
                      </g>

                      {/* Center Architecture: Tangga, Air, Tiang Selfie, Rak Buku */}
                      <g transform="translate(390, 108)">
                        <rect
                          x="0"
                          y="0"
                          width="44"
                          height="62"
                          rx="6"
                          fill={isNight ? '#1e293b' : '#f1f5f9'}
                          stroke={isNight ? '#475569' : '#cbd5e1'}
                          strokeWidth="1.5"
                        />
                        <line x1="14" y1="0" x2="14" y2="62" stroke={isNight ? '#475569' : '#cbd5e1'} strokeWidth="1.2" />
                        <line x1="29" y1="0" x2="29" y2="62" stroke={isNight ? '#475569' : '#cbd5e1'} strokeWidth="1.2" />
                        <text x="22" y="74" fill={isNight ? '#94a3b8' : '#64748b'} fontSize="8" fontWeight="700" textAnchor="middle">
                          Tangga
                        </text>
                      </g>
                      <g transform="translate(394, 198)">
                        <rect
                          x="0"
                          y="0"
                          width="36"
                          height="26"
                          rx="5"
                          fill={isNight ? '#1e293b' : '#f1f5f9'}
                          stroke={isNight ? '#475569' : '#cbd5e1'}
                          strokeWidth="1.2"
                        />
                        <text x="18" y="16" fill={isNight ? '#cbd5e1' : '#64748b'} fontSize="7.5" fontWeight="700" textAnchor="middle">
                          Air
                        </text>
                      </g>
                      <g transform="translate(400, 236)">
                        <rect x="0" y="0" width="24" height="24" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
                        <text x="12" y="36" fill={isNight ? '#94a3b8' : '#64748b'} fontSize="7.5" fontWeight="700" textAnchor="middle">
                          Tiang Selfie
                        </text>
                      </g>
                      <g transform="translate(446, 224)">
                        <rect x="0" y="0" width="105" height="16" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
                        <text x="52.5" y="11" fill="#92400e" fontSize="7.5" fontWeight="700" textAnchor="middle">
                          Rak Buku & Games
                        </text>
                      </g>

                      {/* AREA LESEHAN */}
                      <rect
                        x="445"
                        y="38"
                        width="475"
                        height="182"
                        rx="12"
                        fill={isNight ? 'rgba(30,58,138,0.22)' : '#eff6ff'}
                        fillOpacity={isNight ? '1' : '0.45'}
                        stroke="#60a5fa"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                        opacity={activeZone === 'all' || activeZone === 'lesehan' ? 1 : 0.35}
                      />
                      <text
                        x="462"
                        y="56"
                        fill={isNight ? '#93c5fd' : '#1e40af'}
                        fontSize="10"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        AREA LESEHAN (PANGGUNG VINYL & BANTAL)
                      </text>
                      <g transform="translate(650, 22)">
                        <rect x="0" y="0" width="180" height="14" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1" />
                        <text x="90" y="10" fill="#1d4ed8" fontSize="7.5" fontWeight="700" textAnchor="middle">
                          3 Lukisan Gunung (LED Biru)
                        </text>
                      </g>
                      <text
                        x="926"
                        y="130"
                        fill={isNight ? '#94a3b8' : '#64748b'}
                        fontSize="8"
                        fontWeight="700"
                        textAnchor="middle"
                        transform="rotate(90, 926, 130)"
                      >
                        3 Panel Dinding
                      </text>

                      {/* AREA SOFA L */}
                      <rect
                        x="445"
                        y="246"
                        width="475"
                        height="174"
                        rx="12"
                        fill={isNight ? 'rgba(15,23,42,0.55)' : '#f8fafc'}
                        stroke={isNight ? '#334155' : '#cbd5e1'}
                        strokeWidth="1.5"
                        opacity={activeZone === 'all' || activeZone === 'sofa_l' ? 1 : 0.35}
                      />
                      <text
                        x="462"
                        y="264"
                        fill={isNight ? '#94a3b8' : '#475569'}
                        fontSize="10"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        AREA SOFA L (3 MEJA SOFA BOOTH BIRU-PUTIH)
                      </text>
                      <g opacity={activeZone === 'all' || activeZone === 'sofa_l' ? 1 : 0.35}>
                        <path
                          d="M 488 268 H 906 V 414 H 856 V 306 H 488 Z"
                          fill={isNight ? '#1e293b' : '#f1f5f9'}
                          stroke="#2563eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M 490 278 H 896 V 412 H 860 V 304 H 490 Z"
                          fill="#dbeafe"
                          fillOpacity={isNight ? '0.28' : '1'}
                          stroke="#2563eb"
                          strokeWidth="1.4"
                        />
                        <text
                          x="926"
                          y="340"
                          fill="#3b82f6"
                          fontSize="8"
                          fontWeight="700"
                          textAnchor="middle"
                          transform="rotate(90, 926, 340)"
                        >
                          Dinding Logo Awan
                        </text>
                      </g>

                      {/* MEJA RESEPSIONIS (L) & BAR + WIFI AP */}
                      <g transform="translate(668, 444)">
                        <path
                          d="M 0 0 H 252 V 42 H 46 V 92 H 0 Z"
                          fill="#0f172a"
                          stroke="#38bdf8"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <text x="148" y="25" fill="#f8fafc" fontSize="10" fontWeight="800" textAnchor="middle">
                          MEJA RESEPSIONIS (L)
                        </text>
                        <text x="148" y="68" fill="#94a3b8" fontSize="9.5" fontWeight="600" textAnchor="middle">
                          Check-In • Barista • POS
                        </text>
                      </g>
                      <g transform="translate(625, 442)">
                        <circle cx="0" cy="0" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="1" />
                        <text x="0" y="3" fill="#1d4ed8" fontSize="8" fontWeight="800" textAnchor="middle">
                          100M
                        </text>
                        <text x="0" y="24" fill={isNight ? '#94a3b8' : '#64748b'} fontSize="7.5" fontWeight="700" textAnchor="middle">
                          WiFi AP
                        </text>
                      </g>

                      {/* Jendela Kaca Depan Resepsionis */}
                      <line x1="578" y1="555" x2="920" y2="555" stroke="#38bdf8" strokeWidth="4" />
                      <text x="748" y="572" fill="#38bdf8" fontSize="8.5" fontWeight="700" textAnchor="middle">
                        Jendela Kaca Depan Resepsionis
                      </text>

                      {/* SEMI-OUTDOOR + PINTU GESER MASUK */}
                      <g transform="translate(38, 418)" opacity={activeZone === 'all' || activeZone === 'outdoor' ? 1 : 0.35}>
                        <rect
                          x="0"
                          y="0"
                          width="540"
                          height="118"
                          rx="10"
                          fill={isNight ? 'rgba(30,41,59,0.55)' : '#fafaf9'}
                          stroke="#64748b"
                          strokeWidth="1.8"
                          strokeDasharray="6 4"
                        />
                        <text x="240" y="22" fill={isNight ? '#cbd5e1' : '#475569'} fontSize="10.5" fontWeight="800" textAnchor="middle">
                          SEMI-OUTDOOR (RUANG KACA • 2 MEJA)
                        </text>
                        <rect x="536" y="22" width="8" height="62" fill={isNight ? '#0B172E' : '#ffffff'} />
                        <line x1="540" y1="22" x2="540" y2="56" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
                        <path
                          d="M 518 52 H 558 M 552 47 L 558 52 L 552 57"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <text x="506" y="42" fill="#3b82f6" fontSize="8.5" fontWeight="800" textAnchor="end">
                          Pintu Geser Masuk
                        </text>
                      </g>

                      {/* OUTDOOR DEPAN PAVING */}
                      <g transform="translate(38, 566)" opacity={activeZone === 'all' || activeZone === 'outdoor' ? 1 : 0.35}>
                        <rect
                          x="0"
                          y="0"
                          width="540"
                          height="82"
                          rx="10"
                          fill={isNight ? '#112242' : '#f1f5f9'}
                          stroke={isNight ? '#334155' : '#cbd5e1'}
                          strokeWidth="1.5"
                          strokeDasharray="5 4"
                        />
                        <text x="16" y="16" fill={isNight ? '#cbd5e1' : '#475569'} fontSize="9" fontWeight="800">
                          OUTDOOR DEPAN PAVING (2 MEJA)
                        </text>
                      </g>

                      {/* AREA TROTOAR JL. JEND. SUDIRMAN */}
                      <g transform="translate(38, 656)" opacity={activeZone === 'all' || activeZone === 'outdoor' ? 1 : 0.35}>
                        <rect
                          x="0"
                          y="0"
                          width="882"
                          height="82"
                          rx="10"
                          fill={isNight ? '#0E1C38' : '#f8fafc'}
                          stroke={isNight ? '#334155' : '#cbd5e1'}
                          strokeWidth="1.5"
                        />
                        <text x="16" y="16" fill={isNight ? '#cbd5e1' : '#475569'} fontSize="9" fontWeight="800">
                          AREA TROTOAR JL. JEND. SUDIRMAN (3 MEJA)
                        </text>
                        <line
                          x1="12"
                          y1="88"
                          x2="870"
                          y2="88"
                          stroke={isNight ? '#64748b' : '#334155'}
                          strokeWidth="4"
                          strokeDasharray="18 14"
                          opacity="0.65"
                        />
                      </g>

                      {/* Interactive 17 Tables matching exact 2D positions */}
                      {tables.map((table) => {
                        const box = table.mapBox;
                        const style = getStatusStyles(table.status, isNight);
                        const isZoneMatch = activeZone === 'all' || table.zone === activeZone;
                        const isAvailableMatch = !onlyAvailable || table.status === 'available';
                        const isHighlighted = isZoneMatch && isAvailableMatch;
                        const isSelected = selectedTable.id === table.id;
                        const isLesehan = table.zone === 'lesehan';
                        const isSofa = table.zone === 'sofa_l';
                        const filledTop = Math.min(box.topChairs, Math.ceil(table.occupiedSeats / 2));
                        const filledBot = Math.max(0, table.occupiedSeats - filledTop);

                        return (
                          <g
                            key={table.id}
                            role="button"
                            tabIndex={0}
                            onMouseEnter={() => setHoveredTable(table)}
                            onMouseLeave={() => setHoveredTable(null)}
                            onClick={() => handleSelectTable(table)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleSelectTable(table);
                              }
                            }}
                            className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                            style={{ opacity: isHighlighted ? 1 : 0.22 }}
                            aria-label={`${table.name}, ${style.label}`}
                          >
                            {isSelected && (
                              <rect
                                x={box.x - 6}
                                y={box.y - 6}
                                width={box.w + 12}
                                height={box.h + 12}
                                rx="13"
                                fill="none"
                                stroke="#38bdf8"
                                strokeWidth="2.5"
                                strokeDasharray="4 3"
                              />
                            )}

                            {/* Top chairs */}
                            {Array.from({ length: box.topChairs }).map((_, idx) => {
                              const spacing = box.w / (box.topChairs + 1);
                              const cw = isLesehan ? 16 : 20;
                              const cx = box.x + spacing * (idx + 1) - cw / 2;
                              const cy = box.y - (isLesehan ? 13 : 9);
                              const filled = idx < filledTop;
                              return (
                                <rect
                                  key={`t-${idx}`}
                                  x={cx}
                                  y={cy}
                                  width={cw}
                                  height={isLesehan ? 10 : 6}
                                  rx={isLesehan ? 5 : 2.5}
                                  fill={filled ? style.stroke : isNight ? '#334155' : '#e2e8f0'}
                                  stroke={filled ? style.stroke : '#94a3b8'}
                                  strokeWidth="0.8"
                                />
                              );
                            })}

                            {/* Table body */}
                            <rect
                              x={box.x}
                              y={box.y}
                              width={box.w}
                              height={box.h}
                              rx={isSofa ? 8 : 10}
                              fill={style.fill}
                              stroke={isSelected ? '#38bdf8' : style.stroke}
                              strokeWidth={isSelected ? '2.5' : '1.8'}
                            />

                            <text
                              x={box.x + box.w / 2}
                              y={box.y + box.h / 2 - 4}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="800"
                              fill={style.titleFill}
                              fontFamily="sans-serif"
                            >
                              {box.shortLabel}
                            </text>
                            <text
                              x={box.x + box.w / 2}
                              y={box.y + box.h / 2 + 10}
                              textAnchor="middle"
                              fontSize="8.5"
                              fontWeight="800"
                              fontFamily="monospace"
                              fill={style.text}
                            >
                              {table.status === 'occupied'
                                ? `DIPAKAI (${table.occupiedSeats}/${table.capacity})`
                                : table.status === 'available'
                                  ? `KOSONG (${table.capacity}P)`
                                  : 'BOOKED'}
                            </text>

                            {/* Bottom chairs */}
                            {Array.from({ length: box.botChairs }).map((_, idx) => {
                              const spacing = box.w / (box.botChairs + 1);
                              const cw = isLesehan ? 16 : 20;
                              const cx = box.x + spacing * (idx + 1) - cw / 2;
                              const cy = box.y + box.h + 3;
                              const filled = idx < filledBot;
                              return (
                                <rect
                                  key={`b-${idx}`}
                                  x={cx}
                                  y={cy}
                                  width={cw}
                                  height={isLesehan ? 10 : 6}
                                  rx={isLesehan ? 5 : 2.5}
                                  fill={filled ? style.stroke : isNight ? '#334155' : '#e2e8f0'}
                                  stroke={filled ? style.stroke : '#94a3b8'}
                                  strokeWidth="0.8"
                                />
                              );
                            })}
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Selected Table Inspector + Direct Order Action */}
          <motion.div
            key={selectedTable.id}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:col-span-4 rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-5 flex flex-col justify-between space-y-5 shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                    {selectedTable.code}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-[var(--ink-primary)] mt-0.5">
                    {selectedTable.name}
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)] flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{selectedTable.zoneLabel}</span>
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full border text-xs font-semibold shrink-0 ${statusMeta.badge}`}>
                  {statusMeta.label}
                </span>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{selectedTable.description}</p>

              <div className="p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--ink-muted)] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    Kapasitas & Terisi
                  </span>
                  <span className="font-mono font-bold text-[var(--ink-primary)]">
                    {selectedTable.occupiedSeats}/{selectedTable.capacity} Kursi
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(
                        selectedTable.status === 'booked' ? 100 : 0,
                        (selectedTable.occupiedSeats / selectedTable.capacity) * 100,
                      )}%`,
                      backgroundColor: statusMeta.stroke,
                    }}
                  />
                </div>
                <div className="text-xs text-[var(--ink-secondary)] flex items-start gap-1.5 pt-1">
                  <Coffee className="w-3.5 h-3.5 text-[var(--accent-primary)] mt-0.5 shrink-0" />
                  <span>{selectedTable.vibe}</span>
                </div>
              </div>

              {/* Facility Chips */}
              <div className="flex flex-wrap gap-1.5">
                {selectedTable.features.map((feat) => (
                  <span
                    key={feat}
                    className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-secondary)] inline-flex items-center gap-1"
                  >
                    {feat.toLowerCase().includes('stopkontak') && <PlugZap className="w-3 h-3 text-amber-500" />}
                    {feat.toLowerCase().includes('100m') && <Wifi className="w-3 h-3 text-[var(--accent-primary)]" />}
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Table -> Menu Synchronization CTA */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
              {selectedTable.status === 'available' ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleOrderForTable(selectedTable)}
                    className="w-full px-4 py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer bg-[#1664FE] hover:bg-[#0A53E0] text-white shadow-md shadow-[#1664FE]/25"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Menu untuk {selectedTable.code}</span>
                  </button>
                  <a
                    href={waBookOnlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2.5 rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--ink-primary)]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Booking Meja Saja via WA</span>
                  </a>
                  <p className="text-[11px] text-[var(--ink-muted)] text-center flex items-center justify-center gap-1">
                    <Info className="w-3 h-3 shrink-0" />
                    <span>Nomor meja otomatis tertaut ke Keranjang Order &amp; Kasir.</span>
                  </p>
                </>
              ) : (
                <>
                  <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-[var(--ink-primary)] leading-snug">
                    {selectedTable.code} sedang{' '}
                    <strong className="font-semibold">
                      {selectedTable.status === 'booked' ? 'dibooking tamu lain' : 'terisi penuh'}
                    </strong>
                    . Pilih meja kosong lain untuk menautkan order menu.
                  </div>
                  <button
                    type="button"
                    onClick={handleFindNextAvailable2D}
                    className="w-full px-4 py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Cari Meja Kosong Lain</span>
                  </button>
                  <a
                    href={waBookOnlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2.5 rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--ink-primary)]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Tanya / Antre via WA</span>
                  </a>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* WFC Comfort Hours & House Guide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
          {WFC_HOURS.map((item) => (
            <div
              key={item.slot}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div>
                <span className="block font-mono text-[10px] font-bold text-[var(--ink-muted)]">{item.slot} WIB</span>
                <span className="text-xs font-semibold text-[var(--ink-primary)]">{item.label}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${item.tone}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>

        {/* Legend Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)] pt-1">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Tersedia ({stats.available})</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span>Terpakai ({stats.occupied})</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>Booked ({stats.booked})</span>
            </span>
          </div>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {viewMode === '3d'
              ? 'Drag untuk putar kamera 3D • Scroll zoom • Klik meja untuk inspect & order'
              : 'Klik meja untuk inspect fasilitas & order langsung ke meja'}
          </span>
        </div>
      </div>
    </section>
  );
}
