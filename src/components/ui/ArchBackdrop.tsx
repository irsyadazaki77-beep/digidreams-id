interface ArchBackdropProps {
  /** Optional ghost outline numeral in the top-right architectural margin (e.g. "01", "02") */
  numeral?: string;
  /** Optional tiny monospace blueprint coordinate/spec stamp along top-right rail */
  stamp?: string;
  /** Optional URL making the coordinate/spec stamp clickable (e.g. Google Maps) */
  stampHref?: string;
  /** Show top intersection "+" crosshairs (default true) */
  crosshairs?: boolean;
}

/**
 * Architectural guide rails (Stripe/Vercel Geist style),
 * corner "+" intersection crosshairs, and optional subtle blueprint watermark.
 */
export function ArchBackdrop({
  numeral,
  stamp,
  stampHref,
  crosshairs = true,
}: ArchBackdropProps) {
  return (
    <div
      aria-hidden={!stampHref}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="relative mx-auto h-full max-w-[1160px] border-x border-obsidian/[0.06]">
        {crosshairs && (
          <>
            <span className="arch-crosshair -left-[7px] top-0" />
            <span className="arch-crosshair -right-[7px] top-0" />
          </>
        )}

        {stamp &&
          (stampHref ? (
            <a
              href={stampHref}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto absolute right-5 top-4 z-20 hidden items-center gap-1.5 rounded-full border border-obsidian/10 bg-white/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-obsidian/70 shadow-2xs backdrop-blur-xs transition-colors hover:border-brand hover:text-brand lg:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              <span>{stamp}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className="absolute right-5 top-4 hidden items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-obsidian/30 lg:inline-flex">
              <span className="h-1 w-1 rounded-full bg-brand/45" />
              {stamp}
            </span>
          ))}

        {numeral && (
          <span
            aria-hidden="true"
            className="arch-ghost-numeral absolute -right-2 top-8 hidden font-display text-[132px] font-black leading-none tracking-tighter lg:block"
          >
            {numeral}
          </span>
        )}
      </div>
    </div>
  );
}
