import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { ViewRoute } from '../../types';
import { PffLogo } from '../ui/PffLogo';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';
import { useDialogKeyboard } from '../ui/useDialogKeyboard';

interface NavbarProps {
  activeRoute: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

const NAV_ITEMS: { label: string; route: ViewRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'New Arrivals', route: 'new-arrivals' },
  { label: 'Men', route: 'men' },
  { label: 'Women', route: 'women' },
  { label: 'Collections', route: 'collections' },
  { label: 'About Us', route: 'about' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  onOpenSearch,
  onOpenCart,
  cartCount,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useDialogKeyboard(mobileOpen);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isTransparent = activeRoute === 'home' && !scrolled && !mobileOpen;

  const handleLinkClick = (route: ViewRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/45 via-black/20 to-transparent text-[#F8F6F1] border-b border-transparent'
            : 'bg-[#F8F6F1]/92 backdrop-blur-md text-[#111110] border-b border-[#E2DDD3]'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 cursor-pointer transition-opacity hover:opacity-70"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              aria-label="PFF Fashion Home"
              className={`cursor-pointer transition-opacity hover:opacity-75 ${
                isTransparent ? 'focus-ring-light' : ''
              }`}
            >
              <PffLogo tone="light" />
            </button>
          </div>

          {/* Center: Primary Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[11px] uppercase tracking-[0.18em] font-medium whitespace-nowrap cursor-pointer transition-opacity hover:opacity-100 ${
                    isActive ? 'opacity-100' : 'opacity-75'
                  } ${isTransparent ? 'focus-ring-light' : ''}`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className={`absolute left-0 right-0 bottom-0.5 h-px ${
                        isTransparent ? 'bg-[#F8F6F1]' : 'bg-[#111110]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Search & Bag */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search catalog"
              className={`inline-flex items-center justify-center w-11 h-11 cursor-pointer transition-opacity hover:opacity-65 ${
                isTransparent ? 'focus-ring-light' : ''
              }`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.4} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              className={`relative inline-flex items-center justify-center gap-1.5 min-w-[44px] h-11 px-2 cursor-pointer transition-opacity hover:opacity-65 ${
                isTransparent ? 'focus-ring-light' : ''
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.4} aria-hidden="true" />
              <motion.span
                key={cartCount}
                initial={{ scale: 1.35, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="text-[11px] tabular-nums font-medium"
                aria-hidden="true"
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className={`h-px w-full ${
            isTransparent ? 'bg-[#F8F6F1]/50' : 'bg-[#111110]/70'
          }`}
        />
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div ref={dialogRef} className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
              className="fixed inset-y-0 left-0 w-full max-w-[360px] bg-[#F8F6F1] text-[#111110] flex flex-col justify-between p-6 sm:p-8 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E2DDD3]">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('home')}
                    aria-label="PFF Fashion Home"
                    className="cursor-pointer"
                  >
                    <PffLogo tone="dark" showSubtitle />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-11 h-11 inline-flex items-center justify-center -mr-2 cursor-pointer hover:opacity-65 transition-opacity"
                  >
                    <X className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-8 flex flex-col divide-y divide-[#E2DDD3]/70">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeRoute === item.route;
                    return (
                      <motion.button
                        key={item.route}
                        type="button"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + idx * 0.045, duration: 0.45, ease: EDITORIAL_EASE }}
                        onClick={() => handleLinkClick(item.route)}
                        className="py-4 flex items-center justify-between text-left cursor-pointer group"
                      >
                        <span
                          className={`text-[28px] leading-none tracking-[0.02em] transition-transform duration-300 group-hover:translate-x-1.5 ${
                            isActive ? 'italic text-[#111110]' : 'text-[#4A4742]'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.label}
                        </span>
                        <span className="text-[11px] tracking-[0.2em] text-[#625E57] tabular-nums">
                          0{idx + 1}
                        </span>
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E2DDD3] space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSearch();
                  }}
                  className="w-full h-12 border border-[#111110]/20 flex items-center justify-center gap-2.5 text-[11px] uppercase tracking-[0.18em] cursor-pointer hover:border-[#111110] transition-colors"
                >
                  <Search className="w-4 h-4" strokeWidth={1.4} aria-hidden="true" />
                  Search Collection
                </button>
                <p className="text-[11px] text-[#625E57] leading-relaxed">
                  PFF Fashion concept. Interactive demonstration storefront.
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
