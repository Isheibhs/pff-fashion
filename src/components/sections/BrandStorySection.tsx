import { BRAND_PILLARS } from '../../data/catalog';
import { EditorialReveal, HairlineRule, ParallaxFrame } from '../motion/MotionPrimitives';

export function BrandStorySection({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section
      id="about"
      className={`mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 ${
        fullPage ? 'pt-32 sm:pt-36 pb-20 sm:pb-28' : 'py-24 sm:py-32'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <EditorialReveal>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#7D6D5B]">
              The House of PFF
            </p>
            <h2
              className="mt-4 text-[42px] sm:text-[54px] leading-[1.02] font-light text-[#111110]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Clarity worn <em className="italic">close</em> to the body.
            </h2>
            <p className="mt-6 text-[14px] sm:text-[15px] leading-[1.78] text-[#4A4742]">
              PFF Fashion was conceived around a quiet conviction: true luxury does not shout for attention. It lives in the fall of unlined wool across the shoulder, the weight of organic cotton poplin, and the confidence of a silhouette stripped of excess.
            </p>
            <p className="mt-4 text-[14px] leading-[1.78] text-[#625E57]">
              Working across disciplined monochrome palettes of obsidian, ivory, warm sand, and mineral stone, every collection integrates seamlessly with the last — building an international wardrobe designed for permanence rather than passing spectacle.
            </p>

            <blockquote className="mt-9 pt-7 border-t border-[#E2DDD3]">
              <p
                className="text-[24px] sm:text-[27px] leading-[1.35] italic font-light text-[#111110]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                &ldquo;Restraint is not the absence of expression — it is the space that lets identity stand unmistakably clear.&rdquo;
              </p>
              <footer className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#7D6D5B]">
                PFF Fashion Design Manifesto
              </footer>
            </blockquote>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-7">
          <EditorialReveal delay={0.1}>
            <ParallaxFrame
              src="/images/brand-story.webp"
              alt="Master tailor inside a quiet PFF Fashion workshop inspecting wool patterns and draped navy suiting fabric"
              className="aspect-[4/3] w-full"
              imgClassName="object-top"
              offset={28}
            />
            <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#625E57]">
              <span>Atelier Study — Fabric & Drape</span>
              <span>Edition 01 · 2026</span>
            </div>
          </EditorialReveal>
        </div>
      </div>

      {/* Craftsmanship Pillars */}
      <div className="mt-20">
        <HairlineRule />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {BRAND_PILLARS.map((pillar, idx) => (
            <EditorialReveal key={pillar.number} delay={idx * 0.08} className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#7D6D5B] tabular-nums">
                {pillar.number}
              </p>
              <h3
                className="text-[28px] leading-tight font-light text-[#111110]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {pillar.title}
              </h3>
              <p className="text-[13px] leading-[1.75] text-[#625E57]">
                {pillar.description}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
