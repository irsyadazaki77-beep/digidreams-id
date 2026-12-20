interface ArchBackdropProps {
  /** Optional ghost outline numeral in the top-right architectural margin (e.g. "01", "02") */
  numeral?: string;
  /** Optional tiny monospace blueprint coordinate/spec stamp along top-right rail */
  stamp?: string;
  /** Optional URL making the coordinate/spec stamp clickable (e.g. Google Maps) */
  stampHref?: string;
  /** Show top intersection "+" crosshairs (default true) */
  crosshairs?: boolean;
  /** Optional organic topographic blueprint contour lines */
  topo?: 'tr' | 'bl';
  /** Optional subtle cafe/workspace line-art margin doodle */
  doodle?: 'coffee-ring' | 'wifi-plug';
}

/**
 * Architectural guide rails (Stripe/Vercel Geist style),
 * corner "+" intersection crosshairs, subtle topographic blueprint contours,
 * and coffee-ring / workspace doodles tying into the Stickman world.
 */
export function ArchBackdrop({
  numeral,
  stamp,
  stampHref,
  crosshairs = true,
  topo,
  doodle,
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

        {/* Organic Topographic Blueprint Contour Lines */}
        {topo === 'tr' && (
          <svg
            viewBox="0 0 420 260"
            className="absolute -right-12 -top-8 hidden h-64 w-[420px] opacity-[0.09] lg:block"
            aria-hidden="true"
          >
            <path d="M40 10 C130 40, 170 110, 290 120 C360 126, 400 170, 420 220" fill="none" stroke="#1664FE" strokeWidth="1.4" />
            <path d="M90 0 C175 34, 215 95, 320 102 C380 106, 405 140, 420 180" fill="none" stroke="#1664FE" strokeWidth="1.2" />
            <path d="M150 0 C220 28, 255 75, 350 82 C395 85, 412 108, 420 138" fill="none" stroke="#1664FE" strokeWidth="1.1" />
            <path d="M0 32 C100 66, 145 138, 265 148 C345 154, 385 205, 410 260" fill="none" stroke="#1664FE" strokeWidth="1.1" strokeDasharray="4 6" />
          </svg>
        )}

        {topo === 'bl' && (
          <svg
            viewBox="0 0 420 240"
            className="absolute -bottom-8 -left-12 hidden h-60 w-[420px] opacity-[0.085] lg:block"
            aria-hidden="true"
          >
            <path d="M0 40 C90 55, 130 125, 235 145 C315 160, 360 198, 390 240" fill="none" stroke="#1664FE" strokeWidth="1.4" />
            <path d="M0 80 C78 96, 115 154, 205 172 C278 186, 315 215, 340 240" fill="none" stroke="#1664FE" strokeWidth="1.2" />
            <path d="M0 122 C65 138, 98 184, 172 200 C230 212, 260 228, 280 240" fill="none" stroke="#1664FE" strokeWidth="1.1" strokeDasharray="5 6" />
          </svg>
        )}

        {/* Ghost Coffee-Cup Ring Stain (handcrafted cafe editorial accent) */}
        {doodle === 'coffee-ring' && (
          <svg
            viewBox="0 0 180 180"
            className="absolute -bottom-10 right-6 hidden h-44 w-44 opacity-[0.065] lg:block"
            aria-hidden="true"
          >
            <circle cx="90" cy="90" r="64" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeDasharray="90 12 45 8 110 14" />
            <circle cx="92" cy="89" r="59" fill="none" stroke="#1664FE" strokeWidth="1.5" strokeDasharray="55 18 80 10" />
            <circle cx="146" cy="48" r="3" fill="#0F172A" />
            <circle cx="154" cy="56" r="1.8" fill="#1664FE" />
          </svg>
        )}

        {doodle === 'wifi-plug' && (
          <svg
            viewBox="0 0 160 160"
            className="absolute bottom-6 left-5 hidden h-36 w-36 opacity-[0.07] lg:block"
            aria-hidden="true"
          >
            <path d="M34 62 C56 42, 104 42, 126 62" fill="none" stroke="#1664FE" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M48 78 C64 64, 96 64, 112 78" fill="none" stroke="#1664FE" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M64 94 C73 86, 87 86, 96 94" fill="none" stroke="#1664FE" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="80" cy="108" r="4" fill="#0F172A" />
          </svg>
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
