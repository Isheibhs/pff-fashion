import { InfoModalKey, ViewRoute } from '../../types';
import { PffLogo } from '../ui/PffLogo';

interface FooterProps {
  onNavigate: (route: ViewRoute) => void;
  onOpenInfo: (key: InfoModalKey) => void;
}

export function Footer({ onNavigate, onOpenInfo }: FooterProps) {
  const legal = [
    ['privacy', 'Privacy Policy'], ['terms', 'Terms & Conditions'],
    ['cookies', 'Cookie Policy'], ['refunds', 'Refund Policy'],
  ];
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-12">
        <div className="grid gap-9 md:grid-cols-3">
          <div>
            <button type="button" onClick={() => onNavigate('home')} aria-label="PFF Fashion home">
              <PffLogo tone="light" showSubtitle />
            </button>
            <p className="mt-4 max-w-xs text-sm">PFF Fashion is a concept storefront. No orders or payments are processed.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="text-lg mb-3">Explore</h2>
            <div className="flex flex-col items-start gap-2">
              {([['new-arrivals', 'New Arrivals'], ['men', 'Men'], ['women', 'Women'], ['collections', 'Collections'], ['about', 'About Us']] as [ViewRoute, string][]).map(([route, label]) => (
                <button key={route} type="button" onClick={() => onNavigate(route)}>{label}</button>
              ))}
            </div>
          </nav>
          <nav aria-label="Policies">
            <h2 className="text-lg mb-3">Policies</h2>
            <div className="flex flex-col items-start gap-2">
              {legal.map(([route, label]) => <a key={route} href={'#' + route}>{label}</a>)}
              <button type="button" onClick={() => onOpenInfo('faq')}>FAQ</button>
              <button type="button" onClick={() => onOpenInfo('sizing')}>Size Guide</button>
            </div>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/40 pt-5 text-sm">© {new Date().getFullYear()} PFF Fashion · Demonstration</p>
      </div>
    </footer>
  );
}
