import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ColorOption, Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product, preferredColor?: ColorOption) => void;
  onQuickAdd: (product: Product, color: ColorOption, size: string) => void;
}

export function ProductCard({ product, onQuickView, onQuickAdd }: ProductCardProps) {
  const [color, setColor] = useState(product.colors[0]);
  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
  return (
    <article className="product-card group">
      <div className="product-visual">
        <button type="button" className="product-image" onClick={() => onQuickView(product, color)} aria-label={`Quick view ${product.name}`}>
          <img src={product.image} alt={product.imageAlt} loading="lazy" />
        </button>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <div className="product-controls">
          <button type="button" onClick={() => onQuickView(product, color)}>Quick view <ArrowUpRight size={15} aria-hidden="true" /></button>
          <button type="button" onClick={() => onQuickAdd(product, color, defaultSize)} aria-label={`Add ${product.name}, size ${defaultSize}, to bag`}><Plus size={17} aria-hidden="true" /><span>{defaultSize}</span></button>
        </div>
      </div>
      <div className="product-meta">
        <div className="flex justify-between items-start gap-2">
          <button type="button" className="product-name" onClick={() => onQuickView(product, color)}>{product.name}</button>
          <span className="product-price">${product.price.toLocaleString()}</span>
        </div>
        <p className="product-subtitle">{product.category} · {product.gender === 'men' ? 'Men' : 'Women'}</p>
        <div className="product-swatches" role="group" aria-label={`Available colors for ${product.name}`}>
          {product.colors.map(option => (
            <button key={option.name} type="button" title={option.name} aria-label={`Select color ${option.name}`}
              aria-pressed={option.name === color.name} onClick={() => setColor(option)}>
              <span style={{ backgroundColor: option.hex }} />
            </button>
          ))}
          <span className="swatch-name">{color.name}</span>
        </div>
      </div>
    </article>
  );
}
