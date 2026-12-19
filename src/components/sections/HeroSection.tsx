import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ViewRoute } from '../../types';

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (route: ViewRoute) => void;
  onScrollToCatalog: () => void;
}

export function HeroSection({ onNavigate, onScrollToCatalog }: HeroSectionProps) {
  return (
    <section className="campaign-hero" aria-label="PFF Fashion campaign">
      <div className="campaign-copy">
        <div className="campaign-index"><span> PFF / 01 </span><span>Fashion concept</span></div>
        <h1>DEFINE<br />YOUR<br /><span>STYLE.</span></h1>
        <p className="campaign-description">Explore the PFF Fashion collection.</p>
        <div className="campaign-actions">
          <button type="button" className="campaign-button primary" onClick={() => onNavigate('men')}>
            Shop men <ArrowUpRight aria-hidden="true" size={20} />
          </button>
          <button type="button" className="campaign-button" onClick={() => onNavigate('women')}>
            Shop women <ArrowUpRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>
      <div className="campaign-image">
        <img src="/images/hero-campaign.webp" alt="Fashion campaign concept with dark tailoring and sand-colored outerwear in a stone gallery" fetchPriority="high" />
        <div className="campaign-glass">
          <div><span className="campaign-label">Campaign study</span><strong>Collection 01</strong></div>
          <button type="button" onClick={onScrollToCatalog} aria-label="Explore featured wardrobe"><ArrowDown size={22} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
