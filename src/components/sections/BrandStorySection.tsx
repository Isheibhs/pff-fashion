import { lazy, Suspense } from 'react';
import { EditorialReveal } from '../motion/MotionPrimitives';

const AtelierStudy = lazy(() => import('../ui/AtelierStudy'));

export function BrandStorySection({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section id="about" className="story-panel" style={fullPage ? { paddingTop: 'clamp(120px, 12vw, 180px)' } : undefined}>
      <EditorialReveal className="story-layout">
        <div className="story-photo">
          <img src="/images/brand-story.webp" alt="An atelier worker arranging dark fabric at a worktable" loading="lazy" />
        </div>
        <div className="story-copy collection-copy">
          <h2>The concept</h2>
          <p>PFF Fashion explores bold silhouettes, layered textures and contrasting forms through a fictional fashion collection.</p>
          <p>The products and campaign imagery are presented for demonstration. Product details and prices are illustrative.</p>
        </div>
      </EditorialReveal>
      {fullPage && <Suspense fallback={<p className="mt-8 text-muted">Loading the atelier study…</p>}><AtelierStudy /></Suspense>}
    </section>
  );
}
