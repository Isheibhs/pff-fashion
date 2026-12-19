import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ViewRoute } from '../../types';
import { EDITORIAL_EASE, MaskLine } from '../motion/MotionPrimitives';

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (route: ViewRoute) => void;
  onScrollToCatalog: () => void;
}

export function HeroSection({
  ready,
  onNavigate,
  onScrollToCatalog,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={containerRef}
      aria-label="PFF Fashion campaign hero"
      className="relative min-h-dvh w-full overflow-hidden bg-[#111110] text-[#F8F6F1] flex flex-col justify-end"
    >
      {/* Full-Screen Campaign Photograph with Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.img
          src="/images/hero-campaign.webp"
          alt="PFF Fashion campaign featuring tailored obsidian wool and sand-beige architectural outerwear inside a sunlit travertine limestone gallery"
          fetchPriority="high"
          initial={{ scale: 1.09, opacity: 0.7 }}
          animate={ready ? { scale: 1.0, opacity: 1 } : { scale: 1.09, opacity: 0.7 }}
          transition={{ duration: 1.6, ease: EDITORIAL_EASE }}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Restrained Contrast Scrim for Guaranteed Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/26 to-black/28"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/52 via-black/16 to-transparent"
      />

      {/* Editorial Foreground Content */}
      <motion.div
        style={{ opacity: copyOpacity, y: copyY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-24 pt-32"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#DFD7C8]"
          >
            Autumn / Winter Campaign · Collection 01
          </motion.p>

          <h1
            className="mt-5 text-[54px] sm:text-[78px] lg:text-[104px] leading-[0.94] font-light tracking-[-0.015em] text-[#F8F6F1]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {ready ? (
              <>
                <MaskLine immediate delay={0.18}>
                  DEFINE
                </MaskLine>
                <MaskLine immediate delay={0.3}>
                  YOUR <em className="italic font-light text-[#EAE4D7]">STYLE.</em>
                </MaskLine>
              </>
            ) : (
              <>
                <span className="block opacity-0">DEFINE</span>
                <span className="block opacity-0">YOUR STYLE.</span>
              </>
            )}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.85, delay: 0.48, ease: EDITORIAL_EASE }}
            className="mt-6 text-[15px] sm:text-[17px] leading-relaxed font-light text-[#F4F1EA]/90 max-w-lg"
          >
            Fashion is more than what you wear. It&rsquo;s how you express yourself.
          </motion.p>

          {/* Two Elegant CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.85, delay: 0.62, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('men')}
              className="group h-[52px] px-9 bg-[#F8F6F1] text-[#111110] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2.5 cursor-pointer hover:bg-[#DFD7C8] transition-colors focus-ring-light"
            >
              <span>SHOP MEN</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('women')}
              className="group h-[52px] px-9 border border-[#F8F6F1]/75 bg-black/15 backdrop-blur-[2px] text-[#F8F6F1] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2.5 cursor-pointer hover:bg-[#F8F6F1] hover:text-[#111110] transition-colors focus-ring-light"
            >
              <span>SHOP WOMEN</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={onScrollToCatalog}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 0.8 } : { opacity: 0 }}
          transition={{ delay: 0.95, duration: 0.6 }}
          aria-label="Scroll to collections"
          className="hidden md:flex absolute right-12 bottom-20 items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#F4F1EA]/80 hover:text-white cursor-pointer transition-colors focus-ring-light"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.4} aria-hidden="true" />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}
