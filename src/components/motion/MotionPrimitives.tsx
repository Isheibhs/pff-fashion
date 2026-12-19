import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const EXIT_EASE = [0.4, 0, 1, 1] as const;

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}: EditorialRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface MaskLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskLine({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: MaskLineProps) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={{ y: '108%', opacity: 0.01 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0.01 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offset?: number;
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  offset = 36,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#EFECE5] ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale: 1.09 }}
        className={`h-full w-full object-cover object-center will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

export function HairlineRule({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full ${dark ? 'bg-white/15' : 'bg-[#E2DDD3]'} ${className}`}
    />
  );
}
