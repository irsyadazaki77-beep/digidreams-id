import { useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface RollingNumberProps {
  value: number;
  prefix?: string;
  className?: string;
}

/**
 * Reliable single-digit animated price counter inspired by Emil Kowalski / Family UI.
 * Animates only changed digits with AnimatePresence so values never clip or read garbled.
 */
export function RollingNumber({
  value,
  prefix = 'Rp ',
  className = '',
}: RollingNumberProps) {
  const prefersReduced = useReducedMotion();
  const formatted = useMemo(
    () => Math.max(0, Math.round(value)).toLocaleString('id-ID'),
    [value]
  );

  if (prefersReduced) {
    return (
      <span className={`tabular-nums whitespace-nowrap ${className}`}>
        {prefix}
        {formatted}
      </span>
    );
  }

  const chars = formatted.split('');

  return (
    <span
      className={`inline-flex items-baseline tabular-nums whitespace-nowrap ${className}`}
      aria-label={`${prefix}${formatted}`}
    >
      {prefix && <span className="mr-[0.22em]">{prefix}</span>}
      <span className="inline-flex items-baseline" aria-hidden="true">
        {chars.map((char, idx) => {
          const placeKey = `pos-${chars.length - 1 - idx}`;
          const isDigit = char >= '0' && char <= '9';
          if (!isDigit) {
            return (
              <span key={`${placeKey}-${char}`} className="inline-block px-[0.02em]">
                {char}
              </span>
            );
          }
          return (
            <span
              key={placeKey}
              className="relative inline-flex items-center justify-center h-[1.25em] min-w-[0.62em] overflow-hidden align-baseline"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${placeKey}-${char}`}
                  initial={{ y: '55%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-55%', opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block leading-none"
                >
                  {char}
                </motion.span>
              </AnimatePresence>
            </span>
          );
        })}
      </span>
    </span>
  );
}
