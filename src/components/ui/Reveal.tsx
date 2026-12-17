import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useRevealImmediate } from '../../context/revealStore';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 16, className = '' }: RevealProps) {
  const immediate = useRevealImmediate();

  const transition = {
    duration: immediate ? 0.24 : 0.36,
    ease: [0.22, 1, 0.36, 1] as const,
    delay: immediate ? Math.min(delay, 0.06) : Math.min(delay, 0.18),
  };

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
