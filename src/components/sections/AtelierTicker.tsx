import { MARQUEE_ITEMS } from '../../data/catalog';

export function AtelierTicker() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-wrapper overflow-hidden border-b border-[#E2DDD3] bg-[#F8F6F1] py-4 select-none"
      aria-label="Collection themes"
    >
      <div className="animate-pff-marquee items-center" aria-hidden="true">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 px-4 text-[10px] uppercase tracking-[0.3em] text-[#625E57] whitespace-nowrap"
          >
            <span>{item}</span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#B8AEA0]" />
          </span>
        ))}
      </div>
    </div>
  );
}
