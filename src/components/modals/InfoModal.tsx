import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { InfoModalKey } from '../../types';
import { INFO_MODALS, SIZE_TABLE } from '../../data/content';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';
import { useDialogKeyboard } from '../ui/useDialogKeyboard';

interface InfoModalProps {
  modalKey: InfoModalKey;
  onClose: () => void;
}

export function InfoModal({ modalKey, onClose }: InfoModalProps) {
  const dialogRef = useDialogKeyboard(Boolean(modalKey));
  useEffect(() => {
    if (!modalKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [modalKey, onClose]);

  const content = modalKey ? INFO_MODALS[modalKey] : null;

  return (
    <AnimatePresence>
      {content && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[78] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-[640px] max-h-[86dvh] overflow-y-auto glass-panel p-7 sm:p-10 text-ink"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center text-ink hover:opacity-60 transition-opacity cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
            </button>

            <p className="text-[12px] text-wine">
              {content.eyebrow}
            </p>
            <h2
              id="info-modal-title"
              className="mt-2.5 text-[34px] sm:text-[40px] leading-tight font-light"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.title}
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-secondary">
              {content.intro}
            </p>

            <div className="mt-7 space-y-5 border-t border-line pt-6">
              {content.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3 className="text-[13px] font-medium text-ink">
                    {sec.heading}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            {content.showSizeTable && (
              <div className="mt-6 overflow-x-auto border border-line">
                <table className="w-full text-left border-collapse text-[12px] tabular-nums">
                  <thead>
                    <tr className="bg-cream text-[12px] text-secondary">
                      <th className="py-3 px-4 font-medium">Size</th>
                      <th className="py-3 px-4 font-medium">Chest (cm/in)</th>
                      <th className="py-3 px-4 font-medium">Waist (cm/in)</th>
                      <th className="py-3 px-4 font-medium">Hip (cm/in)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {SIZE_TABLE.map((row) => (
                      <tr key={row.size}>
                        <td className="py-3 px-4 font-medium text-ink">{row.size}</td>
                        <td className="py-3 px-4 text-secondary">{row.chest}</td>
                        <td className="py-3 px-4 text-secondary">{row.waist}</td>
                        <td className="py-3 px-4 text-secondary">{row.hip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {content.footnote && (
              <p className="mt-6 pt-5 border-t border-line text-[13px] italic text-muted">
                {content.footnote}
              </p>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
