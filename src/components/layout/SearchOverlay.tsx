import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { Product } from '../../types';
import { PRODUCTS } from '../../data/catalog';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';
import { useDialogKeyboard } from '../ui/useDialogKeyboard';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

const SUGGESTED_QUERIES = ['Cashmere', 'Overcoat', 'Blazer', 'Trench', 'Ivory', 'Trousers', 'Obsidian'];

export function SearchOverlay({ open, onClose, onSelectProduct }: SearchOverlayProps) {
  const dialogRef = useDialogKeyboard(open);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.subtitle,
        p.category,
        p.gender,
        p.collections.join(' '),
        p.colors.map((c) => c.name).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[75]"
          role="dialog"
          aria-modal="true"
          aria-label="Search PFF Fashion catalog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="relative bg-[#F8F6F1] text-[#111110] border-b border-[#E2DDD3] shadow-2xl max-h-[90dvh] overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
              <div className="flex items-center justify-between gap-4 border-b border-[#111110] pb-4">
                <Search className="w-5 h-5 text-[#625E57] shrink-0" strokeWidth={1.4} aria-hidden="true" />
                <label htmlFor="pff-search-input" className="sr-only">
                  Search garments, materials, or colors
                </label>
                <input
                  id="pff-search-input"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search coats, cashmere, tailoring, ivory..."
                  className="w-full bg-transparent text-[22px] sm:text-[28px] font-light tracking-[0.01em] placeholder:text-[#8E877D] focus:outline-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-[11px] uppercase tracking-[0.16em] text-[#625E57] hover:text-[#111110] cursor-pointer whitespace-nowrap px-2"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="w-11 h-11 inline-flex items-center justify-center shrink-0 cursor-pointer hover:opacity-65 transition-opacity -mr-2"
                >
                  <X className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
                </button>
              </div>

              {/* Suggested terms */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#625E57] mr-2">
                  Suggested
                </span>
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className={`px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                      query.toLowerCase() === term.toLowerCase()
                        ? 'border-[#111110] bg-[#111110] text-[#F8F6F1]'
                        : 'border-[#E2DDD3] text-[#4A4742] hover:border-[#111110]'
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#625E57]">
                    {query.trim()
                      ? `${results.length} Result${results.length === 1 ? '' : 's'} for “${query.trim()}”`
                      : 'Curated Highlights'}
                  </p>
                </div>

                {results.length === 0 ? (
                  <div className="py-14 text-center border border-dashed border-[#D6CFC3]">
                    <p
                      className="text-[26px] text-[#111110]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      No garments found.
                    </p>
                    <p className="mt-2 text-[13px] text-[#625E57]">
                      Try searching by silhouette (“Coat”, “Blazer”), material (“Cashmere”, “Wool”), or tone (“Ivory”, “Obsidian”).
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="mt-6 px-6 py-2.5 border border-[#111110] text-[11px] uppercase tracking-[0.18em] cursor-pointer hover:bg-[#111110] hover:text-[#F8F6F1] transition-colors"
                    >
                      Reset Search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    {results.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(product);
                        }}
                        className="group text-left cursor-pointer"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#EFECE5]">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                        <div className="mt-3 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-[#111110] truncate">
                              {product.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#625E57] uppercase tracking-[0.1em]">
                              {product.gender} · {product.category}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#625E57] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111110]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-[13px] text-[#111110] tabular-nums">
                          ${product.price.toLocaleString()}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
