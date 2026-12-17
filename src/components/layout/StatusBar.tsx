import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useOpenCountdown } from '../../hooks/useOpenCountdown';

export function StatusBar() {
  const { banner } = SITE_CONFIG.operational;
  const isRenovation = banner.mode === 'renovation';
  const liveStatus = useOpenCountdown();

  return (
    <div className="w-full bg-[#060E1E] text-[#F4F7FB] border-b border-white/10 py-1.5 px-3 sm:px-4">
      <div className="max-w-[1280px] mx-auto flex items-center justify-center gap-x-2 text-center font-mono text-[10px] sm:text-[11px] tracking-[0.05em]">
        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 animate-pulse ${
              isRenovation
                ? 'bg-amber-400'
                : liveStatus.isOpen
                  ? 'bg-[#10B981]'
                  : 'bg-[#3B82FF]'
            }`}
          />
          <span className="sm:hidden truncate">
            {isRenovation
              ? 'INFO RENOVASI DIGIDREAMS'
              : `${liveStatus.shortCountdown} • SUKOHARJO • WIFI 100 MBPS`}
          </span>
          <span className="hidden sm:inline truncate">
            {isRenovation
              ? banner.renovationText
              : `${liveStatus.label} • JL. JEND. SUDIRMAN NO. 199 SUKOHARJO • WIFI 100 MBPS`}
          </span>
        </span>
        {isRenovation && (
          <a
            href={banner.renovationWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#3B82FF] hover:underline font-semibold shrink-0"
          >
            Info via WA <ArrowUpRight className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
}
