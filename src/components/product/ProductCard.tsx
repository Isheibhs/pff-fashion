import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus } from 'lucide-react';
import { ColorOption, Product } from '../../types';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

interface ProductCardProps {
  product: Product;
  index: number;
  onQuickView: (product: Product, preferredColor?: ColorOption) => void;
  onQuickAdd: (product: Product, color: ColorOption, size: string) => void;
}

export function ProductCard({
  product,
  index,
  onQuickView,
  onQuickAdd,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);

  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index % 4, 3) * 0.055,
        ease: EDITORIAL_EASE,
      }}
      className="group flex flex-col"
    >
      {/* Portrait Studio Media Frame */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EFECE5]">
        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor)}
          aria-label={`Quick view ${product.name}`}
          className="block w-full h-full cursor-pointer text-left"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
        </button>

        {/* Minimal Editorial Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute top-3.5 left-3.5 bg-[#F8F6F1]/92 backdrop-blur-sm px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#111110]">
            {product.badge}
          </span>
        )}

        {/* Quick View Corner Icon (always subtle on touch, prominent on hover) */}
        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor)}
          aria-label={`Inspect ${product.name} details`}
          className="absolute top-3 right-3 w-9 h-9 bg-[#F8F6F1]/90 backdrop-blur-sm text-[#111110] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-300 hover:bg-[#111110] hover:text-[#F8F6F1] cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
        </button>

        {/* Hover Quick-Add Action Bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full sm:group-hover:translate-y-0 focus-within:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hidden sm:block">
          <div className="grid grid-cols-2 gap-1.5 bg-[#F8F6F1]/96 backdrop-blur-md p-1.5 border border-[#E2DDD3]">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedColor)}
              className="h-9 text-[10px] uppercase tracking-[0.16em] text-[#111110] hover:bg-[#EFECE5] transition-colors cursor-pointer"
            >
              Quick View
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product, selectedColor, defaultSize)}
              className="h-9 bg-[#111110] text-[#F8F6F1] text-[10px] uppercase tracking-[0.16em] hover:bg-[#2A2926] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" aria-hidden="true" />
              Add ({defaultSize})
            </button>
          </div>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="pt-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedColor)}
              className="text-left text-[14px] font-medium text-[#111110] leading-snug hover:opacity-70 transition-opacity cursor-pointer"
            >
              {product.name}
            </button>
            <span className="text-[13px] font-medium text-[#111110] tabular-nums shrink-0">
              ${product.price.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-[#625E57] leading-snug">
            {product.subtitle}
          </p>
        </div>

        {/* Swatches & Size Range */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Available colors for ${product.name}`}>
            {product.colors.map((color) => {
              const active = color.name === selectedColor.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  aria-pressed={active}
                  onClick={() => setSelectedColor(color)}
                  className={`w-4 h-4 rounded-full p-[2px] border transition-colors cursor-pointer ${
                    active ? 'border-[#111110]' : 'border-transparent hover:border-[#B8AEA0]'
                  }`}
                >
                  <span
                    className="block w-full h-full rounded-full border border-black/15"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
            <span className="ml-1 text-[10px] text-[#625E57] hidden xl:inline">
              {selectedColor.name}
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.12em] text-[#625E57]">
            {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
          </span>
        </div>

        {/* Mobile / Compact Always-Accessible Action Button */}
        <button
          type="button"
          onClick={() => onQuickAdd(product, selectedColor, defaultSize)}
          className="mt-1 sm:hidden w-full h-10 border border-[#111110]/25 text-[10px] uppercase tracking-[0.18em] text-[#111110] hover:bg-[#111110] hover:text-[#F8F6F1] transition-colors cursor-pointer"
        >
          Add to Bag · {defaultSize}
        </button>
      </div>
    </motion.article>
  );
}
