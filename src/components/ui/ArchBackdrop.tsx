interface ArchBackdropProps {
  /** Optional ghost outline numeral in the top-right architectural margin (e.g. "01", "02") */
  numeral?: string;
  /** Optional tiny monospace blueprint coordinate/spec stamp along top-right rail */
  stamp?: string;
  /** Show top intersection "+" crosshairs (default true) */
  crosshairs?: boolean;
}

/**
 * Pure decorative architectural guide rails (Stripe/Vercel Geist style),
 * corner "+" intersection crosshairs, and optional subtle blueprint watermark.
 * Marked aria-hidden so screen readers skip it completely.
 */
export function ArchBackdrop({
  numeral,
  stamp,
  crosshairs = true,
}: ArchBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Continuous left & right vertical structural guide rails */}
      <div className="relative mx-auto h-full max-w-[1160px] border-x border-obsidian/[0.06]">
        {crosshairs && (
          <>
            <span className="arch-crosshair -left-[7px] top-0" />
            <span className="arch-crosshair -right-[7px] top-0" />
          </>
        )}

        {stamp && (
          <span className="hidden lg:inline-flex items-center gap-1.5 absolute right-5 top-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-obsidian/30">
            <span className="h-1 w-1 rounded-full bg-brand/45" />
            {stamp}
          </span>
        )}

        {numeral && (
          <span className="arch-ghost-numeral hidden lg:block absolute -right-2 top-6 font-display text-[132px] font-black leading-none tracking-tighter">
            {numeral}
          </span>
        )}
      </div>
    </div>
  );
}
