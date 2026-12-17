import type { ReactNode } from 'react';

interface SectionHeaderProps {
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'between';
  dark?: boolean;
  rightSlot?: ReactNode;
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'between',
  dark = false,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div
      className={`pb-6 mb-8 border-b ${
        dark ? 'border-white/15' : 'border-[var(--border-hairline)]'
      } ${
        align === 'between'
          ? 'flex flex-col lg:flex-row lg:items-end justify-between gap-4'
          : 'max-w-2xl'
      }`}
    >
      <div className="max-w-2xl">
        <div
          className={`font-mono text-[11px] uppercase tracking-[0.12em] font-semibold mb-2 ${
            dark ? 'text-[#3B82FF]' : 'text-[var(--accent-primary)]'
          }`}
        >
          {kicker}
        </div>
        <h2
          className={`font-serif text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.12] tracking-[-0.025em] ${
            dark ? 'text-[#F4F7FB]' : 'text-[var(--ink-primary)]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-sm sm:text-[15.5px] leading-relaxed mt-3 ${
              dark ? 'text-[#9FB3D4]' : 'text-[var(--ink-secondary)]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
