interface PffLogoProps {
  tone?: 'dark' | 'light';
  showSubtitle?: boolean;
  className?: string;
}

export function PffLogo({
  tone = 'dark',
  showSubtitle = false,
  className = '',
}: PffLogoProps) {
  const ink = tone === 'light' ? 'text-[#F8F6F1]' : 'text-[#111110]';
  const sub = tone === 'light' ? 'text-[#F8F6F1]/70' : 'text-[#625E57]';
  const stroke = tone === 'light' ? '#F8F6F1' : '#111110';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${ink} ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1.25" y="1.25" width="21.5" height="21.5" stroke={stroke} strokeWidth="0.9" />
        <line x1="7" y1="6.5" x2="7" y2="17.5" stroke={stroke} strokeWidth="1.1" />
        <path d="M7 6.5H12.5C14.1 6.5 15.2 7.4 15.2 8.9C15.2 10.4 14.1 11.3 12.5 11.3H7" stroke={stroke} strokeWidth="1.0" />
        <line x1="15.5" y1="11.5" x2="18.5" y2="11.5" stroke={stroke} strokeWidth="0.9" />
        <line x1="15.5" y1="14.5" x2="17.8" y2="14.5" stroke={stroke} strokeWidth="0.9" />
        <line x1="15.5" y1="11.5" x2="15.5" y2="17.5" stroke={stroke} strokeWidth="0.9" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="text-[20px] sm:text-[22px] tracking-[0.28em] font-normal"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          PFF
        </span>
        {showSubtitle && (
          <span className={`text-[8px] uppercase tracking-[0.42em] mt-1 ${sub}`}>
            Fashion
          </span>
        )}
      </span>
    </span>
  );
}
