import type { ReactNode } from 'react';

interface MonoBadgeProps {
  children: ReactNode;
  tone?: 'neutral' | 'brand' | 'sage' | 'dark';
  pulseDot?: boolean;
  className?: string;
}

const TONE_CLASSES = {
  neutral:
    'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)]',
  brand:
    'bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/30',
  sage: 'bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] border-[var(--accent-sage)]/30',
  dark: 'bg-[#0B172E] text-[#F4F7FB] border-white/15',
};

export function MonoBadge({
  children,
  tone = 'neutral',
  pulseDot = false,
  className = '',
}: MonoBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-2.5 py-1 border rounded-full font-mono text-[11px] uppercase tracking-[0.08em] font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {pulseDot && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}
