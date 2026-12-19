import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, Info } from 'lucide-react';
import { CartItem } from '../../types';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onContinueShopping: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onContinueShopping,
}: CartDrawerProps) {
  const [showDemoSummary, setShowDemoSummary] = useState(false);

  useEffect(() => {
    if (!open) {
      setShowDemoSummary(false);
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 350;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[75]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
            className="fixed inset-y-0 right-0 w-full max-w-[440px] bg-[#F8F6F1] text-[#111110] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E2DDD3] flex items-center justify-between">
              <div>
                <h2
                  className="text-[26px] leading-none font-normal"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Shopping Bag
                </h2>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#625E57] tabular-nums">
                  {itemCount} Piece{itemCount === 1 ? '' : 's'} Selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="w-11 h-11 inline-flex items-center justify-center -mr-2 cursor-pointer hover:opacity-65 transition-opacity"
              >
                <X className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            {/* Complimentary Shipping Indicator */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#EFECE5] border-b border-[#E2DDD3]">
                <p className="text-[11px] tracking-[0.04em] text-[#4A4742]">
                  {remaining === 0 ? (
                    <span>Complimentary international courier delivery unlocked (preview policy).</span>
                  ) : (
                    <span>
                      Add <strong className="font-medium tabular-nums">${remaining.toLocaleString()}</strong> more for complimentary courier preview.
                    </span>
                  )}
                </p>
                <div className="mt-2 h-[2px] w-full bg-[#D8D0C3] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: shippingProgress / 100 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full bg-[#111110]"
                  />
                </div>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p
                    className="text-[28px] text-[#111110]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Your bag is empty.
                  </p>
                  <p className="mt-2 text-[13px] text-[#625E57] max-w-[260px] leading-relaxed">
                    Explore our seasonal tailoring and permanent wardrobe essentials to curate your edit.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onContinueShopping();
                    }}
                    className="mt-7 px-8 py-3.5 bg-[#111110] text-[#F8F6F1] text-[11px] uppercase tracking-[0.2em] cursor-pointer hover:bg-[#2A2926] transition-colors"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2DDD3]">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24, transition: { duration: 0.25 } }}
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="py-5 first:pt-1 flex gap-4"
                      >
                        <div className="w-[82px] aspect-[3/4] shrink-0 overflow-hidden bg-[#EFECE5]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[13px] font-medium text-[#111110] leading-snug">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                aria-label={`Remove ${item.name} from bag`}
                                onClick={() => onRemove(item.key)}
                                className="p-1 text-[#625E57] hover:text-[#111110] transition-colors cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} aria-hidden="true" />
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] text-[#625E57] uppercase tracking-[0.1em]">
                              {item.color.name} · Size {item.size}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#D4CCC0]">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#EFECE5] transition-colors cursor-pointer"
                              >
                                <Minus className="w-3 h-3" aria-hidden="true" />
                              </button>
                              <span className="w-8 text-center text-[12px] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#EFECE5] transition-colors cursor-pointer"
                              >
                                <Plus className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </div>

                            <p className="text-[13px] font-medium tabular-nums">
                              ${(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer / Honest Demo Summary */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E2DDD3] bg-[#F8F6F1] space-y-4">
                <div className="space-y-2 text-[13px]">
                  <div className="flex items-center justify-between text-[#4A4742]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#111110]">
                      ${subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#625E57] text-[12px]">
                    <span>Estimated Shipping</span>
                    <span>{remaining === 0 ? 'Complimentary (Demo)' : 'Calculated at live checkout'}</span>
                  </div>
                </div>

                {/* Transparent Non-Payment Disclosure */}
                <div className="p-3 bg-[#EFECE5] border border-[#DFD7C8] flex items-start gap-2.5">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#7D6D5B]" strokeWidth={1.5} aria-hidden="true" />
                  <p className="text-[11px] leading-relaxed text-[#4A4742]">
                    <strong className="font-medium text-[#111110]">Demo Bag Only:</strong>{' '}
                    Live payment & checkout are intentionally disabled. No billing or card data is collected.
                  </p>
                </div>

                <AnimatePresence>
                  {showDemoSummary && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-3.5 bg-[#111110] text-[#F8F6F1] text-[12px] leading-relaxed space-y-1.5">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#DFD7C8]">
                          Bag Summary Preview (Not an Order)
                        </p>
                        <p>
                          {itemCount} curated piece{itemCount === 1 ? '' : 's'} totaling{' '}
                          <span className="tabular-nums font-medium">${subtotal.toLocaleString()}</span>.
                          Connect Stripe, Shopify, or Snipcart to enable real transactions on Vercel.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowDemoSummary((v) => !v)}
                    className="w-full h-12 bg-[#111110] text-[#F8F6F1] text-[11px] uppercase tracking-[0.2em] cursor-pointer hover:bg-[#2A2926] transition-colors"
                  >
                    {showDemoSummary ? 'Hide Bag Summary' : 'Preview Bag Summary (Demo)'}
                  </button>
                  <button
                    type="button"
                    onClick={onClear}
                    className="w-full py-2 text-[11px] uppercase tracking-[0.16em] text-[#625E57] hover:text-[#111110] cursor-pointer transition-colors"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
