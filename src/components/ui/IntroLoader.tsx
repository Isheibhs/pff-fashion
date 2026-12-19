import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

interface IntroLoaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroLoader({ visible, onComplete }: IntroLoaderProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading PFF Fashion"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.75, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0D0C] text-[#F8F6F1]"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            >
              <motion.rect
                x="1.25"
                y="1.25"
                width="21.5"
                height="21.5"
                stroke="#F8F6F1"
                strokeWidth="0.75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
              />
              <motion.path
                d="M7 17.5V6.5H12.5C14.1 6.5 15.2 7.4 15.2 8.9C15.2 10.4 14.1 11.3 12.5 11.3H7"
                stroke="#F8F6F1"
                strokeWidth="0.95"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
              />
              <motion.path
                d="M15.5 17.5V11.5H18.5M15.5 14.5H17.8"
                stroke="#F8F6F1"
                strokeWidth="0.85"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EDITORIAL_EASE }}
              />
            </motion.svg>

            <div className="overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: EDITORIAL_EASE }}
                className="block text-[26px] tracking-[0.42em] pl-[0.42em] font-light"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                PFF
              </motion.span>
            </div>

            <div className="relative h-px w-32 bg-white/15 overflow-hidden mt-1">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[#F8F6F1]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-[9px] uppercase tracking-[0.38em] pl-[0.38em]"
            >
              Atelier Edit 2026
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
