import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ViewRoute } from '../../types';
import { FashionButton } from '../ui/FashionButton';

gsap.registerPlugin(useGSAP);
gsap.config({ autoSleep: 12 });

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (route: ViewRoute) => void;
  onScrollToCatalog: () => void;
}

export function HeroSection({ ready, onNavigate, onScrollToCatalog }: HeroSectionProps) {
  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);

  useGSAP(() => {
    if (!ready || reduced) return;
    const timeline = gsap.timeline({ defaults: { duration: .85, ease: 'power3.out' } });
    timeline.fromTo('.campaign-kicker', { opacity: 0, y: 12 }, { opacity: 1, y: 0 })
      .fromTo('.campaign-line', { opacity: .65, y: 24 }, { opacity: 1, y: 0, stagger: .1 }, '-=.55')
      .fromTo('.campaign-description, .campaign-actions', { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: .09 }, '-=.55');
  }, { scope: hero, dependencies: [ready, reduced], revertOnUpdate: true });

  return (
    <section ref={hero} className="campaign-hero" aria-label="PFF Fashion campaign">
      <motion.img
        className="campaign-photo"
        src="/images/hero-campaign.webp"
        alt="Two models in dark and sand-colored outerwear in a sunlit stone gallery"
        fetchPriority="high"
        style={reduced ? undefined : { y: photoY }}
      />
      <div className="campaign-shade" aria-hidden="true" />
      <div className="campaign-content">
        <p className="eyebrow campaign-kicker">PFF Fashion · Campaign 01</p>
        <h1><span className="campaign-line block">Define your</span><span className="campaign-line campaign-em block">style.</span></h1>
        <p className="campaign-description">An editorial collection of sculpted tailoring and considered layers.</p>
        <div className="campaign-actions">
          <FashionButton label="Explore women" onClick={() => onNavigate('women')} />
          <FashionButton label="Explore men" quiet onClick={() => onNavigate('men')} />
        </div>
      </div>
      <div className="campaign-glass">
        <div><span className="eyebrow">Campaign study</span><strong>Collection 01</strong></div>
        <button type="button" onClick={onScrollToCatalog} aria-label="Scroll to featured wardrobe"><ArrowDown size={19} aria-hidden="true" /></button>
      </div>
    </section>
  );
}
