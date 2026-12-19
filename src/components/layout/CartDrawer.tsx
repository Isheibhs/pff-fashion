import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, Minus, Trash2, Info } from 'lucide-react';
import { CartItem } from '../../types';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';
import { useDialogKeyboard } from '../ui/useDialogKeyboard';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onRestore: (items: CartItem[]) => void;
  onContinueShopping: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onRestore,
  onContinueShopping,
}: CartDrawerProps) {
  const dialogRef = useDialogKeyboard(open);
  const [showDemoSummary, setShowDemoSummary] = useState(false);
  const [removedItems, setRemovedItems] = useState<CartItem[]>([]);

  useEffect(() => {
    if (!open) {
      setShowDemoSummary(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {open && (
        <div
          ref={dialogRef}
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
            className="fixed inset-y-0 right-0 w-full max-w-[440px] glass-panel bag-panel text-ink flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-line flex items-center justify-between">
              <div>
                <h2
                  className="text-[26px] leading-none font-normal"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Shopping Bag
                </h2>
                <p className="mt-1 text-[13px] text-muted tabular-nums">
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

            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-cream border-b border-line">
                <p className="text-[13px] text-secondary">
                  Demo bag only. No order or payment will be created.
                </p>
              </div>
            )}

            {removedItems.length > 0 && (
              <div className="px-6 py-3 border-b border-line flex items-center justify-between gap-3 text-sm">
                <span role="status">{removedItems.length === 1 ? 'Item removed.' : 'Bag cleared.'}</span>
                <button type="button" className="editorial-link text-wine" onClick={() => {
                  onRestore(removedItems);
                  setRemovedItems([]);
                }}>Restore</button>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p
                    className="text-[28px] text-ink"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Your bag is empty.
                  </p>
                  <p className="mt-2 text-[13px] text-muted max-w-[260px] leading-relaxed">
                    Explore our seasonal tailoring and permanent wardrobe essentials to curate your edit.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onContinueShopping();
                    }}
                    className="mt-7 px-8 py-3.5 bg-wine text-ivory text-[13px] cursor-pointer hover:bg-burgundy transition-colors"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-line">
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
                        <div className="w-[82px] aspect-[3/4] shrink-0 overflow-hidden bg-cream">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[13px] font-medium text-ink leading-snug">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                aria-label={`Remove ${item.name} from bag`}
                                onClick={() => { setRemovedItems([item]); onRemove(item.key); }}
                                className="p-1 text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} aria-hidden="true" />
                              </button>
                            </div>
                            <p className="mt-1 text-[13px] text-muted ">
                              {item.color.name} · Size {item.size}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-line">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-cream transition-colors cursor-pointer"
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
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-cream transition-colors cursor-pointer"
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
              <div className="px-6 py-5 border-t border-line bg-ivory space-y-4">
                <div className="space-y-2 text-[13px]">
                  <div className="flex items-center justify-between text-secondary">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-ink">
                      ${subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-muted text-[12px]">
                    <span>Shipping</span>
                    <span>Not available in demo</span>
                  </div>
                </div>

                {/* Transparent Non-Payment Disclosure */}
                <div className="p-3 bg-cream border border-sand flex items-start gap-2.5">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-wine" strokeWidth={1.5} aria-hidden="true" />
                  <p className="text-[13px] leading-relaxed text-secondary">
                    <strong className="font-medium text-ink">Demo Bag Only:</strong>{' '}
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
                      <div className="p-3.5 bg-wine text-ivory text-[12px] leading-relaxed space-y-1.5">
                        <p className="text-[12px] text-sand">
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
                    className="w-full h-12 bg-wine text-ivory text-[13px] cursor-pointer hover:bg-burgundy transition-colors"
                  >
                    {showDemoSummary ? 'Hide Bag Summary' : 'Preview Bag Summary (Demo)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setRemovedItems(items); onClear(); }}
                    className="w-full py-2 text-[13px] text-muted hover:text-ink cursor-pointer transition-colors"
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
