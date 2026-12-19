export function BrandStorySection({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section id="about" className={`story-panel mx-auto max-w-[1440px] px-6 lg:px-12 pb-20 ${fullPage ? 'pt-32' : 'pt-16'}`}>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="story-copy">
          <p className="campaign-label">PFF / About</p>
          <h2 className="mt-4 text-4xl sm:text-6xl">The concept</h2>
          <p className="mt-5 leading-relaxed">PFF Fashion explores bold silhouettes, layered textures and contrasting forms through a fictional fashion collection.</p>
          <p className="mt-4 leading-relaxed">The products and campaign imagery are presented for demonstration. Product details and prices are illustrative.</p>
        </div>
        <img src="/images/brand-story.webp" alt="Illustrative fashion atelier scene with fabric and patterns" loading="lazy" className="story-image" />
      </div>
    </section>
  );
}
