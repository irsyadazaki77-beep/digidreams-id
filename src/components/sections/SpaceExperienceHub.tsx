import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Film, ShieldCheck } from 'lucide-react';
import {
  consumePendingSpaceTab,
  HUB_NAVIGATE_EVENT,
  resolveHashNavigation,
  type HubNavigateDetail,
  type SpaceHubTab,
} from '../../utils/hubNavigation';
import { RevealImmediateContext } from '../../context/revealStore';
import { LiveSeatingBlueprint } from './LiveSeatingBlueprint';
import { AtmosphereReel } from './AtmosphereReel';
import { FacilitiesLedger } from './FacilitiesLedger';
import { ComparisonMatrix } from './ComparisonMatrix';

const SPACE_TABS: {
  id: SpaceHubTab;
  label: string;
  sub: string;
  icon: typeof Compass;
}[] = [
  { id: 'seating', label: '17 Meja Demo', sub: 'Denah & Reservasi via WA', icon: Compass },
  { id: 'atmosphere', label: 'Suasana Nyata', sub: 'Video & Galeri Spot', icon: Film },
  { id: 'facilities', label: 'Fasilitas & Duel', sub: 'WiFi, Colokan & Skor', icon: ShieldCheck },
];

export function SpaceExperienceHub() {
  const [activeTab, setActiveTab] = useState<SpaceHubTab>(() => consumePendingSpaceTab() ?? 'seating');
  const [hasSwitched, setHasSwitched] = useState(() => activeTab !== 'seating');

  const selectTab = (tab: SpaceHubTab) => {
    setHasSwitched(true);
    setActiveTab(tab);
  };

  useEffect(() => {
    const syncFromHash = () => {
      const resolved = resolveHashNavigation(window.location.hash);
      if (resolved?.spaceTab) {
        setHasSwitched(true);
        setActiveTab(resolved.spaceTab);
      }
    };

    const onHubNavigate = (event: Event) => {
      const detail = (event as CustomEvent<HubNavigateDetail>).detail;
      if (detail?.spaceTab) {
        setHasSwitched(true);
        setActiveTab(detail.spaceTab);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener(HUB_NAVIGATE_EVENT, onHubNavigate);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener(HUB_NAVIGATE_EVENT, onHubNavigate);
    };
  }, []);

  return (
    <section
      id="space-hub"
      className="scroll-mt-24 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]"
    >
      {/* Chapter 02 Unified Wayfinder Header */}
      <div className="bg-[var(--bg-elevated)] border-b border-[var(--border-hairline)] py-4 md:py-6">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-semibold mb-1.5">
              RUANG, SUASANA &amp; FASILITAS
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.02em]">
              Cek Meja Kosong, Suasana, &amp; Fasilitas Kerja
            </h2>
          </div>

          {/* 3-Tab Segmented Switcher */}
          <div className="flex flex-col sm:inline-flex sm:flex-row w-full lg:w-auto items-stretch sm:items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            {SPACE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`relative w-full sm:w-auto flex items-center gap-2.5 px-4 py-2 rounded-xl sm:rounded-full text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="space-hub-pill"
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-[#1664FE] shadow-md"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0" />
                  <div className="relative z-10 leading-tight">
                    <div className="text-xs font-bold whitespace-nowrap">{tab.label}</div>
                    <div
                      className={`font-mono text-[9.5px] whitespace-nowrap ${
                        isActive ? 'text-white/75' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {tab.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tabbed Viewport with Progressive Disclosure */}
      <RevealImmediateContext.Provider value={hasSwitched}>
        {activeTab === 'seating' && (
          <div key="space-seating">
            <LiveSeatingBlueprint />
          </div>
        )}

        {activeTab === 'atmosphere' && (
          <div key="space-atmosphere">
            <AtmosphereReel />
          </div>
        )}

        {activeTab === 'facilities' && (
          <div key="space-facilities">
            <FacilitiesLedger />
            <ComparisonMatrix />
          </div>
        )}
      </RevealImmediateContext.Provider>
    </section>
  );
}
