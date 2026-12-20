import { SITE_CONFIG } from '../../data/siteConfig';

export function OperationalStrip() {
  const { banner } = SITE_CONFIG.operational;

  return (
    <div
      role="status"
      className={`px-4 py-1.5 text-center text-[11px] leading-4 sm:text-xs sm:leading-5 ${
        banner.mode === 'renovation'
          ? 'bg-amber-400 font-semibold text-obsidian'
          : 'bg-[#111111] text-[#FAF9F6]'
      }`}
    >
      {banner.mode === 'renovation' ? (
        <span>
          {banner.renovationText}
          <span aria-hidden="true" className="mx-2 opacity-40">·</span>
          <a
            className="underline underline-offset-2 hover:opacity-80"
            href={banner.renovationWaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Info via WA →
          </a>
        </span>
      ) : (
        <span>{banner.openText}</span>
      )}
    </div>
  );
}
