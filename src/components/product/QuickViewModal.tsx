import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, ChevronDown, Ruler } from 'lucide-react';
import { ColorOption, InfoModalKey, Product } from '../../types';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';
import { useDialogKeyboard } from '../ui/useDialogKeyboard';

interface QuickViewModalProps {
  product: Product | null;
  initialColor?: ColorOption;
  onClose: () => void;
  onAddToBag: (product: Product, color: ColorOption, size: string, quantity: number) => void;
  onOpenSizeGuide: (key: InfoModalKey) => void;
}

export function QuickViewModal({
  product,
  initialColor,
  onClose,
  onAddToBag,
  onOpenSizeGuide,
}: QuickViewModalProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const dialogRef = useDialogKeyboard(Boolean(product && selectedColor));
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [openAccordion, setOpenAccordion] = useState<'composition' | 'fit' | 'care' | null>('composition');

  useEffect(() => {
    if (!product) return;
    setSelectedColor(initialColor ?? product.colors[0]);
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setQuantity(1);
    setOpenAccordion('composition');

    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, initialColor, onClose]);

  return (
    <AnimatePresence>
      {product && selectedColor && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[76] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-[980px] max-h-[92dvh] overflow-y-auto bg-[#F8F6F1] text-[#111110] shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#F8F6F1]/90 backdrop-blur-sm flex items-center justify-center text-[#111110] hover:bg-[#111110] hover:text-[#F8F6F1] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            {/* Left: Large Studio Image */}
            <div className="md:col-span-6 bg-[#EFECE5] aspect-[3/4] md:aspect-auto md:min-h-[580px] relative overflow-hidden">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover object-top"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#F8F6F1]/92 px-3 py-1 text-[9px] uppercase tracking-[0.22em] text-[#111110]">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Right: Garment Details & Selector */}
            <div className="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#7D6D5B]">
                    {product.gender} · {product.category} · {product.sku}
                  </p>
                  <h2
                    id="quick-view-title"
                    className="mt-2.5 text-[32px] sm:text-[36px] leading-[1.06] font-light"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {product.name}
                  </h2>
                  <p className="mt-1.5 text-[13px] text-[#625E57]">{product.subtitle}</p>
                  <p className="mt-4 text-[20px] font-medium tabular-nums">
                    ${product.price.toLocaleString()}
                  </p>
                </div>

                <p className="text-[13px] leading-relaxed text-[#4A4742]">
                  {product.description}
                </p>

                {/* Color Swatch Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[#625E57]">Color</span>
                    <span className="text-[#111110] font-medium">{selectedColor.name}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((color) => {
                      const active = color.name === selectedColor.name;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedColor(color)}
                          aria-label={`Select color ${color.name}`}
                          aria-pressed={active}
                          className={`w-7 h-7 rounded-full p-[3px] border transition-colors cursor-pointer ${
                            active ? 'border-[#111110]' : 'border-[#D8D1C6] hover:border-[#8C8377]'
                          }`}
                        >
                          <span
                            className="block w-full h-full rounded-full border border-black/15"
                            style={{ backgroundColor: color.hex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[#625E57]">Size</span>
                    <button
                      type="button"
                      onClick={() => onOpenSizeGuide('sizing')}
                      className="inline-flex items-center gap-1.5 text-[#111110] underline underline-offset-4 hover:opacity-70 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                      Size Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={active}
                          className={`h-11 text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#111110] bg-[#111110] text-[#F8F6F1]'
                              : 'border-[#D8D1C6] text-[#111110] hover:border-[#111110]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity + Add to Bag */}
                <div className="flex items-stretch gap-3 pt-1">
                  <div className="inline-flex items-center border border-[#D8D1C6]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-12 inline-flex items-center justify-center hover:bg-[#EFECE5] transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-9 text-center text-[13px] tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-12 inline-flex items-center justify-center hover:bg-[#EFECE5] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(product, selectedColor, selectedSize, quantity);
                      onClose();
                    }}
                    className="flex-1 h-12 bg-[#111110] text-[#F8F6F1] text-[11px] uppercase tracking-[0.2em] cursor-pointer hover:bg-[#2A2926] transition-colors"
                  >
                    Add to Bag — ${(product.price * quantity).toLocaleString()}
                  </button>
                </div>

                {/* Craft Details Accordion */}
                <div className="divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] pt-1">
                  {(
                    [
                      { key: 'composition', label: 'Concept details', value: 'This is an illustrative design. Materials and origin are not verified.' },
                      { key: 'fit', label: 'Fit & Silhouette', value: product.fit },
                      { key: 'care', label: 'Care Instructions', value: 'For a real garment, follow its care label.' },
                    ] as const
                  ).map((row) => {
                    const isOpen = openAccordion === row.key;
                    return (
                      <div key={row.key}>
                        <button
                          type="button"
                          onClick={() => setOpenAccordion(isOpen ? null : row.key)}
                          aria-expanded={isOpen}
                          className="w-full py-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#111110] cursor-pointer"
                        >
                          <span>{row.label}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                              className="overflow-hidden"
                            >
                              <p className="pb-4 text-[12px] leading-relaxed text-[#625E57]">
                                {row.value}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
