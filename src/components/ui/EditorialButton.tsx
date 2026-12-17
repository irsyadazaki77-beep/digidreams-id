import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type Variant = 'primary' | 'brand' | 'outline' | 'ghost';

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type ButtonVariantProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type EditorialButtonProps = ButtonVariantProps | AnchorVariantProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border border-[var(--ink-primary)] hover:opacity-95',
  brand:
    'bg-[var(--accent-primary)] text-white border border-[var(--accent-primary)] hover:bg-[var(--accent-hover)]',
  outline:
    'bg-[var(--bg-elevated)]/70 backdrop-blur-md text-[var(--ink-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface)]',
  ghost:
    'bg-transparent text-[var(--ink-secondary)] border border-transparent hover:text-[var(--ink-primary)]',
};

export function EditorialButton({
  variant = 'primary',
  children,
  className = '',
  ...props
}: EditorialButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.14);
    rawY.set(dy * 0.18);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full cursor-pointer';
  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  const innerContent = (
    <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-200 group-hover:translate-x-[1px]">
      {children}
    </span>
  );

  if ('href' in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return (
      <motion.div
        ref={ref}
        style={{ x, y }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.965 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        <a href={href} className={combined} {...rest}>
          {innerContent}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <button
        type="button"
        className={combined}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {innerContent}
      </button>
    </motion.div>
  );
}
