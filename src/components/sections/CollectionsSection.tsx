import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../../data/catalog';
import { CollectionSlug, ColorOption, Product, ViewRoute } from '../../types';
import { EditorialReveal, HairlineRule, ParallaxFrame } from '../motion/MotionPrimitives';

interface CollectionsSectionProps {
  onSelectCollection: (slug: CollectionSlug) => void;
  onQuickView: (product: Product, preferredColor?: ColorOption) => void;
  onNavigate: (route: ViewRoute) => void;
}

export function CollectionsSection({
  onSelectCollection,
  onQuickView,
  onNavigate,
}: CollectionsSectionProps) {
  const [newArrivals, trending, essentials, seasonal] = COLLECTIONS;
  const trendingSpotlight = PRODUCTS.filter((p) => p.isTrending).slice(0, 3);

  return (
    <div id="collections" className="w-full">
      {/* 01 — NEW ARRIVALS: Asymmetric Editorial Split */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-6 lg:pr-8">
            <EditorialReveal>
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-[#7D6D5B]">
                <span className="tabular-nums">{newArrivals.index}</span>
                <span className="h-px w-8 bg-[#C8BFB0]" aria-hidden="true" />
                <span>{newArrivals.seasonTag}</span>
              </div>
              <h2
                className="mt-5 text-[42px] sm:text-[56px] lg:text-[64px] leading-[1.0] font-light text-[#111110]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {newArrivals.title}
              </h2>
              <p
                className="mt-4 text-[21px] sm:text-[24px] leading-snug italic font-light text-[#4A4742]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {newArrivals.subtitle}
              </p>
              <p className="mt-5 text-[14px] leading-relaxed text-[#625E57] max-w-md">
                {newArrivals.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('new-arrivals')}
                  className="group h-12 px-8 bg-[#111110] text-[#F8F6F1] text-[11px] uppercase tracking-[0.2em] inline-flex items-center gap-2.5 cursor-pointer hover:bg-[#2A2926] transition-colors"
                >
                  <span>{newArrivals.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCollection('new-arrivals')}
                  className="editorial-link text-[11px] uppercase tracking-[0.2em] text-[#111110] cursor-pointer py-1"
                >
                  Filter Catalog
                </button>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <EditorialReveal delay={0.12}>
              <button
                type="button"
                onClick={() => onNavigate('new-arrivals')}
                className="block w-full text-left group cursor-pointer"
                aria-label="Explore New Arrivals collection"
              >
                <ParallaxFrame
                  src={newArrivals.image}
                  alt={newArrivals.imageAlt}
                  className="aspect-[3/4] max-h-[720px] w-full"
                  imgClassName="object-top transition-transform duration-[1000ms] group-hover:scale-[1.03]"
                  offset={28}
                />
              </button>
            </EditorialReveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* 02 — TRENDING NOW: Campaign Lead + Editorial Triptych */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-[#7D6D5B]">
              <span className="tabular-nums">{trending.index}</span>
              <span className="h-px w-8 bg-[#C8BFB0]" aria-hidden="true" />
              <span>{trending.eyebrow}</span>
            </div>
            <h2
              className="mt-4 text-[42px] sm:text-[56px] leading-[1.0] font-light text-[#111110]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {trending.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCollection('trending')}
            className="editorial-link text-[11px] uppercase tracking-[0.2em] text-[#111110] self-start md:self-end cursor-pointer"
          >
            <span>{trending.cta}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Dominant Campaign Frame */}
          <EditorialReveal className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onSelectCollection('trending')}
              className="group relative block h-full min-h-[420px] w-full overflow-hidden bg-[#EFECE5] text-left cursor-pointer"
            >
              <img
                src={trending.image}
                alt={trending.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/10 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-7 text-[#F8F6F1]">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFD7C8]">
                  {trending.seasonTag}
                </p>
                <p
                  className="mt-2 text-[26px] leading-tight font-light"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {trending.subtitle}
                </p>
              </div>
            </button>
          </EditorialReveal>

          {/* 3 Spotlight Garments */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {trendingSpotlight.map((product, i) => (
              <EditorialReveal key={product.id} delay={0.08 * (i + 1)}>
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="group flex flex-col w-full h-full text-left cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE5]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="pt-3.5 space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6D5B]">
                      {product.gender} · {product.category}
                    </p>
                    <p className="text-[14px] font-medium text-[#111110] leading-snug group-hover:opacity-70 transition-opacity">
                      {product.name}
                    </p>
                    <p className="text-[13px] text-[#4A4742] tabular-nums">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                </button>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — ESSENTIAL COLLECTION: Quiet Luxury Warm Alabaster Band */}
      <section className="bg-[#EFECE5] border-y border-[#E2DDD3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <ParallaxFrame
                src={essentials.image}
                alt={essentials.imageAlt}
                className="aspect-[3/4] max-h-[680px] w-full"
                offset={24}
              />
            </EditorialReveal>
          </div>
          <div className="lg:col-span-6 lg:pl-8 space-y-6">
            <EditorialReveal delay={0.1}>
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-[#7D6D5B]">
                <span className="tabular-nums">{essentials.index}</span>
                <span className="h-px w-8 bg-[#B8AEA0]" aria-hidden="true" />
                <span>{essentials.seasonTag}</span>
              </div>
              <h2
                className="mt-5 text-[42px] sm:text-[56px] lg:text-[62px] leading-[1.0] font-light text-[#111110]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {essentials.title}
              </h2>
              <p
                className="mt-4 text-[21px] sm:text-[24px] leading-snug italic font-light text-[#4A4742]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {essentials.subtitle}
              </p>
              <p className="mt-5 text-[14px] leading-relaxed text-[#4A4742] max-w-md">
                {essentials.description}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#D8D1C6] py-5 max-w-md">
                {[
                  { label: 'Virgin Wool', note: 'Traceable Mills' },
                  { label: 'Grade-A', note: 'Cashmere' },
                  { label: 'GOTS', note: 'Organic Cotton' },
                ].map((spec) => (
                  <div key={spec.label}>
                    <p
                      className="text-[19px] text-[#111110]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {spec.label}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#625E57] mt-0.5">
                      {spec.note}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectCollection('essentials')}
                className="mt-8 group h-12 px-8 border border-[#111110] text-[#111110] text-[11px] uppercase tracking-[0.2em] inline-flex items-center gap-2.5 cursor-pointer hover:bg-[#111110] hover:text-[#F8F6F1] transition-colors"
              >
                <span>{essentials.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 04 — SEASONAL COLLECTION: Dramatic Dark Carbon Contrast Band */}
      <section className="relative bg-[#0D0D0C] text-[#F4F1EA] overflow-hidden">
        <div className="relative min-h-[580px] sm:min-h-[680px] flex items-end">
          <div className="absolute inset-0">
            <img
              src={seasonal.image}
              alt={seasonal.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0C] via-[#0D0D0C]/45 to-black/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0C]/85 via-[#0D0D0C]/35 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
            <EditorialReveal className="max-w-xl">
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-[#DFD7C8]">
                <span className="tabular-nums">{seasonal.index}</span>
                <span className="h-px w-8 bg-[#DFD7C8]/50" aria-hidden="true" />
                <span>{seasonal.seasonTag}</span>
              </div>
              <h2
                className="mt-5 text-[46px] sm:text-[64px] lg:text-[74px] leading-[0.98] font-light"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {seasonal.title}
              </h2>
              <p className="mt-5 text-[14px] sm:text-[15px] leading-relaxed text-[#F4F1EA]/80 max-w-md">
                {seasonal.description}
              </p>
              <button
                type="button"
                onClick={() => onSelectCollection('seasonal')}
                className="mt-8 group h-12 px-9 bg-[#F8F6F1] text-[#111110] text-[11px] uppercase tracking-[0.22em] inline-flex items-center gap-2.5 cursor-pointer hover:bg-[#DFD7C8] transition-colors focus-ring-light"
              >
                <span>{seasonal.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </EditorialReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
