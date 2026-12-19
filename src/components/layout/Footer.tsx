import { useState, FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { InfoModalKey, ViewRoute } from '../../types';
import { PffLogo } from '../ui/PffLogo';

interface FooterProps {
  onNavigate: (route: ViewRoute) => void;
  onOpenInfo: (key: InfoModalKey) => void;
}

export function Footer({ onNavigate, onOpenInfo }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Thank you — preview signup confirmed locally (not transmitted).');
    setEmail('');
  };

  return (
    <footer className="bg-[#0D0D0C] text-[#F4F1EA]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus-ring-light"
              aria-label="PFF Fashion Home"
            >
              <PffLogo tone="light" showSubtitle />
            </button>
            <p className="text-[13px] leading-relaxed text-[#F4F1EA]/70 max-w-xs">
              Contemporary silhouettes sculpted from natural fibres. Designed with restraint for quiet confidence across seasons.
            </p>
            <div className="flex items-center gap-5 pt-2 text-[11px] uppercase tracking-[0.18em] text-[#F4F1EA]/75">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors focus-ring-light"
                aria-label="PFF Fashion on Instagram (external placeholder)"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors focus-ring-light"
                aria-label="PFF Fashion on Pinterest (external placeholder)"
              >
                Pinterest
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors focus-ring-light"
                aria-label="PFF Fashion on TikTok (external placeholder)"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Shop Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#DFD7C8]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#F4F1EA]/75">
              {[
                { label: 'New Arrivals', route: 'new-arrivals' as ViewRoute },
                { label: 'Men', route: 'men' as ViewRoute },
                { label: 'Women', route: 'women' as ViewRoute },
                { label: 'Collections', route: 'collections' as ViewRoute },
                { label: 'About Us', route: 'about' as ViewRoute },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="editorial-link hover:text-white transition-colors cursor-pointer focus-ring-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#DFD7C8]">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#F4F1EA]/75">
              {[
                { label: 'Shipping & Returns', key: 'shipping' as InfoModalKey },
                { label: 'Size Guide', key: 'sizing' as InfoModalKey },
                { label: 'Care Instructions', key: 'care' as InfoModalKey },
                { label: 'FAQ', key: 'faq' as InfoModalKey },
              ].map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(link.key)}
                    className="editorial-link hover:text-white transition-colors cursor-pointer focus-ring-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#DFD7C8]">
                Concierge (Placeholder)
              </h3>
              <p className="text-[13px] text-[#F4F1EA]/75">
                <a
                  href="mailto:concierge@pfffashion.example"
                  className="editorial-link hover:text-white focus-ring-light"
                >
                  concierge@pfffashion.example
                </a>
              </p>
              <p className="text-[12px] text-[#F4F1EA]/55">
                Mon – Fri, 09:00 – 18:00 CET · International Inquiries
              </p>
            </div>

            <div className="space-y-3">
              <label
                htmlFor="footer-newsletter"
                className="block text-[10px] uppercase tracking-[0.24em] text-[#DFD7C8]"
              >
                Newsletter
              </label>
              <form onSubmit={handleSubmit} noValidate className="flex items-center border-b border-white/30 focus-within:border-white transition-colors pb-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="w-full bg-transparent text-[13px] text-[#F4F1EA] placeholder:text-[#F4F1EA]/45 focus:outline-none pr-3"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex items-center justify-center w-9 h-9 text-[#F4F1EA] hover:text-[#DFD7C8] transition-colors cursor-pointer shrink-0 focus-ring-light"
                >
                  {status === 'success' ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </form>
              {status !== 'idle' && (
                <p
                  role={status === 'error' ? 'alert' : 'status'}
                  className={`text-[11px] ${
                    status === 'error' ? 'text-[#E3A8A1]' : 'text-[#DFD7C8]'
                  }`}
                >
                  {message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#F4F1EA]/55">
          <p>
            © {new Date().getFullYear()} PFF Fashion. Demo storefront — no live payment or order processing.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer focus-ring-light"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer focus-ring-light"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
