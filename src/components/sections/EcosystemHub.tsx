import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2 } from 'lucide-react';
import {
  consumePendingEcosystemTab,
  HUB_NAVIGATE_EVENT,
  resolveHashNavigation,
  type EcosystemHubTab,
  type HubNavigateDetail,
} from '../../utils/hubNavigation';
import { RevealImmediateContext } from '../../context/revealStore';
import { MembershipPass } from './MembershipPass';
import { DigitalHub } from './DigitalHub';

const ECOSYSTEM_TABS: {
  id: EcosystemHubTab;
  label: string;
  sub: string;
  icon: typeof Award;
}[] = [
  { id: 'membership', label: 'Membership Digizens', sub: 'Poin, Diskon & 5 Tier', icon: Award },
  {
    id: 'digital',
    label: 'Software House & LulusKerja.id',
    sub: 'Jasa Web, CPNS & CV ATS',
    icon: Code2,
  },
];

export function EcosystemHub() {
  const [activeTab, setActiveTab] = useState<EcosystemHubTab>(
    () => consumePendingEcosystemTab() ?? 'membership'
  );
  const [hasSwitched, setHasSwitched] = useState(() => activeTab !== 'membership');

  const selectTab = (tab: EcosystemHubTab) => {
    setHasSwitched(true);
    setActiveTab(tab);
  };

  useEffect(() => {
    const syncFromHash = () => {
      const resolved = resolveHashNavigation(window.location.hash);
      if (resolved?.ecosystemTab) {
        setHasSwitched(true);
        setActiveTab(resolved.ecosystemTab);
      }
    };

    const onHubNavigate = (event: Event) => {
      const detail = (event as CustomEvent<HubNavigateDetail>).detail;
      if (detail?.ecosystemTab) {
        setHasSwitched(true);
        setActiveTab(detail.ecosystemTab);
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
      id="ecosystem-hub"
      className="scroll-mt-24 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]"
    >
      {/* Chapter 04 Unified Wayfinder Header */}
      <div className="bg-[var(--bg-elevated)] border-b border-[var(--border-hairline)] py-4 md:py-6">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-semibold mb-1.5">
              EKOSISTEM DIGIDREAMS
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink-primary)] tracking-[-0.02em]">
              Loyalti Pengunjung, Studio Web &amp; Karier
            </h2>
          </div>

          {/* 2-Tab Segmented Switcher */}
          <div className="flex flex-col sm:inline-flex sm:flex-row w-full lg:w-auto items-stretch sm:items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            {ECOSYSTEM_TABS.map((tab) => {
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
                      layoutId="ecosystem-hub-pill"
                      transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-[#1664FE] shadow-md"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0" />
                  <div className="relative z-10 leading-tight">
                    <div className="text-xs font-bold whitespace-nowrap">{tab.label}</div>
                    <div
                      className={`font-mono text-[9.5px] whitespace-nowrap ${
                        isActive ? 'text-white/80' : 'text-[var(--ink-muted)]'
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

      {/* Tabbed Ecosystem Content */}
      <RevealImmediateContext.Provider value={hasSwitched}>
        {activeTab === 'membership' ? (
          <div key="ecosystem-membership">
            <MembershipPass />
          </div>
        ) : (
          <div key="ecosystem-digital">
            <DigitalHub />
          </div>
        )}
      </RevealImmediateContext.Provider>
    </section>
  );
}
