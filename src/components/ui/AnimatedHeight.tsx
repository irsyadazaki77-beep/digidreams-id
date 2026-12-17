import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface AnimatedHeightProps {
  children: ReactNode;
  className?: string;
}

/**
 * ResizeObserver height container inspired by Family.co dynamic drawer transitions.
 */
export function AnimatedHeight({ children, className = '' }: AnimatedHeightProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | 'auto'>('auto');

  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      const nextHeight = entries[0]?.contentRect?.height;
      if (typeof nextHeight === 'number' && nextHeight > 0) {
        setHeight(Math.ceil(nextHeight));
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      animate={{ height }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden ${className}`}
    >
      <div ref={innerRef}>{children}</div>
    </motion.div>
  );
}
