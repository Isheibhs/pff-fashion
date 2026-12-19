import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../../data/catalog';
import { CollectionSlug, ColorOption, Product, ViewRoute } from '../../types';
import { EditorialReveal } from '../motion/MotionPrimitives';
import { FashionButton } from '../ui/FashionButton';

interface CollectionsSectionProps {
  onSelectCollection: (slug: CollectionSlug) => void;
  onQuickView: (product: Product, preferredColor?: ColorOption) => void;
  onNavigate: (route: ViewRoute) => void;
}

export function CollectionsSection({ onSelectCollection, onQuickView, onNavigate }: CollectionsSectionProps) {
  const [arrivals, trending, essentials, seasonal] = COLLECTIONS;
  const spotlight = PRODUCTS.filter(p => p.isTrending).slice(0, 3);

  return (
    <div id="collections">
      <section className="collection-wrap">
        <EditorialReveal className="collection-row">
          <div className="collection-photo">
            <img src={arrivals.image} alt={arrivals.imageAlt} loading="lazy" />
          </div>
          <div className="collection-copy">
            <p className="eyebrow">01 / {arrivals.eyebrow}</p>
            <h2>{arrivals.title}</h2>
            <p>{arrivals.subtitle}</p>
            <p>{arrivals.description}</p>
            <FashionButton label={arrivals.cta} onClick={() => onNavigate('new-arrivals')} />
            <button type="button" className="editorial-link" onClick={() => onSelectCollection('new-arrivals')}>Filter catalog</button>
          </div>
        </EditorialReveal>
      </section>
      <section className="trending-section">
        <div className="collection-wrap">
          <EditorialReveal>
            <p className="eyebrow text-wine">02 / Collection edit</p>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="collection-title">{trending.title}</h2>
              <button type="button" className="editorial-link" onClick={() => onSelectCollection('trending')}>
                View the edit <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </EditorialReveal>
          <div className="trending-grid">
            <button type="button" className="text-left group" onClick={() => onSelectCollection('trending')}>
              <div className="collection-photo"><img src={trending.image} alt={trending.imageAlt} loading="lazy" /></div>
              <div className="trending-caption flex justify-between gap-2"><span>Collection image</span><ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></div>
            </button>
            {spotlight.map(product => (
              <button key={product.id} type="button" className="text-left group" onClick={() => onQuickView(product)}>
                <div className="collection-photo"><img src={product.image} alt={product.imageAlt} loading="lazy" /></div>
                <div className="trending-caption flex justify-between gap-2"><span>{product.name}</span><ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="essential-section">
        <div className="collection-wrap">
          <EditorialReveal className="collection-row">
            <div className="collection-copy">
              <p className="eyebrow">03 / {essentials.eyebrow}</p>
              <h2>{essentials.title}</h2>
              <p>{essentials.subtitle}</p>
              <p>{essentials.description}</p>
              <FashionButton label={essentials.cta} onClick={() => onSelectCollection('essentials')} />
            </div>
            <div className="collection-photo"><img src={essentials.image} alt={essentials.imageAlt} loading="lazy" /></div>
          </EditorialReveal>
        </div>
      </section>
      <section className="seasonal-section">
        <img src={seasonal.image} alt={seasonal.imageAlt} loading="lazy" />
        <div className="seasonal-shade" aria-hidden="true" />
        <div className="seasonal-copy">
          <p className="eyebrow">04 / {seasonal.seasonTag}</p>
          <h2>{seasonal.title}</h2>
          <p>{seasonal.description}</p>
          <FashionButton label={seasonal.cta} onClick={() => onSelectCollection('seasonal')} />
        </div>
      </section>
    </div>
  );
}
