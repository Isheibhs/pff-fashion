import { AnimatePresence, motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { ToastNotice } from '../../types';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

interface ToastStackProps {
  toasts: ToastNotice[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-5 right-5 z-[80] flex flex-col gap-2.5 max-w-[calc(100vw-2.5rem)] w-80 pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            className="pointer-events-auto bg-[#111110] text-[#F8F6F1] px-4 py-3.5 border border-white/10 shadow-xl flex items-start gap-3"
          >
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-[#DFD7C8]/60 text-[#DFD7C8]">
              <Check className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] tracking-[0.06em] uppercase font-medium leading-snug">
                {toast.message}
              </p>
              {toast.detail && (
                <p className="mt-1 text-[12px] text-[#F8F6F1]/70 truncate">
                  {toast.detail}
                </p>
              )}
              {toast.undoLabel && toast.onUndo && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onUndo?.();
                    onDismiss(toast.id);
                  }}
                  className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[#DFD7C8] underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
                >
                  {toast.undoLabel}
                </button>
              )}
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => onDismiss(toast.id)}
              className="text-[#F8F6F1]/60 hover:text-white transition-colors p-0.5 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
