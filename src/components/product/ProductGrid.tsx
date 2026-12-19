import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CollectionSlug,
  ColorOption,
  Gender,
  Product,
  ProductCategory,
  SortOption,
} from '../../types';
import { PRODUCT_CATEGORIES } from '../../data/catalog';
import { ProductCard } from './ProductCard';
import { EDITORIAL_EASE, EditorialReveal } from '../motion/MotionPrimitives';

interface ProductGridProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  products: Product[];
  initialGender?: Gender | 'all';
  initialCollection?: CollectionSlug | 'all';
  showGenderToggle?: boolean;
  onQuickView: (product: Product, preferredColor?: ColorOption) => void;
  onQuickAdd: (product: Product, color: ColorOption, size: string) => void;
}

export function ProductGrid({
  id = 'catalog',
  eyebrow,
  title,
  subtitle,
  products,
  initialGender = 'all',
  initialCollection = 'all',
  showGenderToggle = true,
  onQuickView,
  onQuickAdd,
}: ProductGridProps) {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [genderFilter, setGenderFilter] = useState<Gender | 'all'>(initialGender);
  const [collectionFilter, setCollectionFilter] = useState<CollectionSlug | 'all'>(initialCollection);
  const [sort, setSort] = useState<SortOption>('featured');

  const availableCategories = useMemo(() => {
    const present = new Set(products.map((p) => p.category));
    return PRODUCT_CATEGORIES.filter((cat) => cat === 'All' || present.has(cat));
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (genderFilter !== 'all') {
      list = list.filter((p) => p.gender === genderFilter);
    }
    if (collectionFilter !== 'all') {
      list = list.filter((p) => p.collections.includes(collectionFilter));
    }
    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      default:
        break;
    }
    return list;
  }, [products, genderFilter, collectionFilter, category, sort]);

  const hasActiveFilter =
    category !== 'All' ||
    genderFilter !== initialGender ||
    collectionFilter !== initialCollection ||
    sort !== 'featured';

  const resetFilters = () => {
    setCategory('All');
    setGenderFilter(initialGender);
    setCollectionFilter(initialCollection);
    setSort('featured');
  };

  return (
    <section id={id} className="catalogue-section mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
      {/* Section Header */}
      <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-line">
        <div>
          <p className="text-[12px] text-wine">
            {eyebrow}
          </p>
          <h2
            className="mt-3 text-[38px] sm:text-[50px] lg:text-[56px] leading-[1.02] font-light text-ink"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-[14px] text-muted max-w-xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Gender Segmented Switch */}
        {showGenderToggle && (
          <div
            className="inline-flex items-center border border-line p-1 self-start lg:self-end"
            role="group"
            aria-label="Filter by department"
          >
            {(
              [
                { value: 'all', label: 'All' },
                { value: 'women', label: 'Women' },
                { value: 'men', label: 'Men' },
              ] as const
            ).map((opt) => {
              const active = genderFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGenderFilter(opt.value)}
                  aria-pressed={active}
                  className={`relative px-5 py-2 text-[13px] cursor-pointer transition-colors ${
                    active ? 'text-ivory' : 'text-secondary hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`gender-pill-${id}`}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 bg-wine"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </EditorialReveal>

      {/* Filter Bar: Categories + Sort */}
      <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line/70">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5" role="group" aria-label="Filter products by category">
          {availableCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`relative pb-1.5 text-[13px] cursor-pointer transition-colors ${
                  active ? 'text-ink font-medium' : 'text-muted hover:text-ink'
                }`}
              >
                {cat}
                {active && (
                  <motion.span
                    layoutId={`cat-underline-${id}`}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 bottom-0 h-px bg-wine"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 min-w-0 self-start md:self-auto">
          <span className="text-[13px] text-muted tabular-nums whitespace-nowrap">
            {filtered.length} Piece{filtered.length === 1 ? '' : 's'}
          </span>
          <label htmlFor={`sort-${id}`} className="sr-only">
            Sort products
          </label>
          <select
            id={`sort-${id}`}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="bg-transparent border border-line px-3 py-2 text-[13px] text-ink focus:outline-none focus:border-wine cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-line mt-10">
          <p
            className="text-[30px] text-ink"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            No silhouettes match this filter.
          </p>
          <p className="mt-2 text-[13px] text-muted">
            Try selecting another category or clearing your active filters.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-7 py-3 bg-wine text-ivory text-[13px] cursor-pointer hover:bg-burgundy transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
}
