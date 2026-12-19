import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  CartItem,
  CollectionSlug,
  ColorOption,
  InfoModalKey,
  Product,
  ToastNotice,
  ViewRoute,
} from './types';
import { COLLECTIONS, PRODUCTS } from './data/catalog';
import { IntroLoader } from './components/ui/IntroLoader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { CartDrawer } from './components/layout/CartDrawer';
import { HeroSection } from './components/sections/HeroSection';
import { AtelierTicker } from './components/sections/AtelierTicker';
import { CollectionsSection } from './components/sections/CollectionsSection';
import { ProductGrid } from './components/product/ProductGrid';
import { QuickViewModal } from './components/product/QuickViewModal';
import { BrandStorySection } from './components/sections/BrandStorySection';
import { NewsletterBand } from './components/sections/NewsletterBand';
import { InfoModal } from './components/modals/InfoModal';
import { LegalPage, LegalRoute } from './components/sections/LegalPage';
import { ToastStack } from './components/ui/ToastStack';
import { EDITORIAL_EASE, EXIT_EASE } from './components/motion/MotionPrimitives';

const STORAGE_KEY = 'pff_fashion_bag_v1';

const ROUTE_LIST: ViewRoute[] = ['home', 'new-arrivals', 'men', 'women', 'collections', 'about', 'privacy', 'terms', 'cookies', 'refunds'];
const LEGAL_ROUTES: LegalRoute[] = ['privacy', 'terms', 'cookies', 'refunds'];

function readInitialRoute(): ViewRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return ROUTE_LIST.includes(hash as ViewRoute) ? (hash as ViewRoute) : 'home';
}

function readInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [activeRoute, setActiveRoute] = useState<ViewRoute>(readInitialRoute);
  const [collectionPreset, setCollectionPreset] = useState<CollectionSlug | 'all'>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(readInitialCart);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    color?: ColorOption;
  }>({ product: null });
  const [infoModal, setInfoModal] = useState<InfoModalKey>(null);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const catalogAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [cartItems]);

  useEffect(() => {
    const onHashChange = () => {
      const route = window.location.hash.slice(1) as ViewRoute;
      if (ROUTE_LIST.includes(route)) {
        setActiveRoute(route);
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastNotice, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const handleNavigate = useCallback((route: ViewRoute) => {
    setActiveRoute(route);
    setCollectionPreset('all');
    window.history.replaceState(null, '', route === 'home' ? '#home' : `#${route}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCollection = useCallback((slug: CollectionSlug) => {
    setCollectionPreset(slug);
    setActiveRoute('collections');
    window.history.replaceState(null, '', `#collections`);
    window.setTimeout(() => {
      catalogAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }, []);

  const handleScrollToCatalog = useCallback(() => {
    const el = document.getElementById('home-catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleAddToBag = useCallback(
    (product: Product, color: ColorOption, size: string, quantity = 1) => {
      const key = `${product.id}__${color.name}__${size}`;
      setCartItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            color,
            size,
            quantity,
            sku: product.sku,
          },
        ];
      });
      pushToast({
        message: 'Added to Shopping Bag',
        detail: `${product.name} · ${color.name} · Size ${size}`,
      });
    },
    [pushToast]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback(
    (key: string) => {
      setCartItems((prev) => {
        const removed = prev.find((item) => item.key === key);
        if (removed) {
          pushToast({
            message: 'Removed from Bag',
            detail: removed.name,
            undoLabel: 'Undo',
            onUndo: () => {
              setCartItems((current) =>
                current.some((c) => c.key === removed.key)
                  ? current
                  : [...current, removed]
              );
            },
          });
        }
        return prev.filter((item) => item.key !== key);
      });
    },
    [pushToast]
  );

  const handleClearBag = useCallback(() => {
    const snapshot = cartItems;
    setCartItems([]);
    if (snapshot.length > 0) {
      pushToast({
        message: 'Shopping Bag Cleared',
        undoLabel: 'Restore',
        onUndo: () => setCartItems(snapshot),
      });
    }
  }, [cartItems, pushToast]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const newArrivalsProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isNew || p.collections.includes('new-arrivals')),
    []
  );
  const menProducts = useMemo(() => PRODUCTS.filter((p) => p.gender === 'men'), []);
  const womenProducts = useMemo(() => PRODUCTS.filter((p) => p.gender === 'women'), []);
  const selectedCollectionMeta = useMemo(
    () => COLLECTIONS.find((c) => c.slug === collectionPreset),
    [collectionPreset]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col site-shell text-[#111110]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-[#111110] focus:text-[#F8F6F1] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.18em]"
        >
          Skip to main content
        </a>

        <IntroLoader
          visible={loaderVisible}
          onComplete={() => setLoaderVisible(false)}
        />

        <Navbar
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartCount}
        />

        <main id="main-content" className="flex-1">
          {LEGAL_ROUTES.includes(activeRoute as LegalRoute) ? (
            <LegalPage route={activeRoute as LegalRoute} />
          ) : <AnimatePresence mode="wait">
            {activeRoute === 'home' && (
              <motion.div
                key="view-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.28, ease: EXIT_EASE } }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <HeroSection
                  ready={!loaderVisible}
                  onNavigate={handleNavigate}
                  onScrollToCatalog={handleScrollToCatalog}
                />
                <AtelierTicker />
                <CollectionsSection
                  onSelectCollection={handleSelectCollection}
                  onQuickView={(product, color) => setQuickViewState({ product, color })}
                  onNavigate={handleNavigate}
                />
                <ProductGrid
                  id="home-catalog"
                  eyebrow="The Edit"
                  title="Featured Wardrobe"
                  subtitle="Architectural essentials and seasonal outerwear crafted in monochrome tones of obsidian, ivory, sand, and stone."
                  products={PRODUCTS}
                  onQuickView={(product, color) => setQuickViewState({ product, color })}
                  onQuickAdd={(product, color, size) => handleAddToBag(product, color, size, 1)}
                />
                <BrandStorySection />
                <NewsletterBand />
              </motion.div>
            )}

            {activeRoute === 'new-arrivals' && (
              <motion.div
                key="view-new-arrivals"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: EXIT_EASE } }}
                transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                className="pt-20 sm:pt-24"
              >
                <ProductGrid
                  id="new-arrivals-grid"
                  eyebrow="Latest Release · Edit 01"
                  title="New Arrivals"
                  subtitle="Fresh silhouettes shaped for quiet presence — structured wool overcoats, relaxed blazers, and fluid ivory trousers."
                  products={newArrivalsProducts}
                  onQuickView={(product, color) => setQuickViewState({ product, color })}
                  onQuickAdd={(product, color, size) => handleAddToBag(product, color, size, 1)}
                />
                <NewsletterBand />
              </motion.div>
            )}

            {activeRoute === 'men' && (
              <motion.div
                key="view-men"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: EXIT_EASE } }}
                transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                className="pt-20 sm:pt-24"
              >
                <ProductGrid
                  id="men-grid"
                  eyebrow="Menswear · Autumn / Winter 2026"
                  title="Men"
                  subtitle="Disciplined coats, unlined linen-wool tailoring, heavy merino knitwear, and pleated drape trousers."
                  products={menProducts}
                  initialGender="men"
                  showGenderToggle={false}
                  onQuickView={(product, color) => setQuickViewState({ product, color })}
                  onQuickAdd={(product, color, size) => handleAddToBag(product, color, size, 1)}
                />
                <NewsletterBand />
              </motion.div>
            )}

            {activeRoute === 'women' && (
              <motion.div
                key="view-women"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: EXIT_EASE } }}
                transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                className="pt-20 sm:pt-24"
              >
                <ProductGrid
                  id="women-grid"
                  eyebrow="Womenswear · Autumn / Winter 2026"
                  title="Women"
                  subtitle="Sculpted double-face cashmere, razor-sharp atelier blazers, fluid wool trousers, and architectural evening columns."
                  products={womenProducts}
                  initialGender="women"
                  showGenderToggle={false}
                  onQuickView={(product, color) => setQuickViewState({ product, color })}
                  onQuickAdd={(product, color, size) => handleAddToBag(product, color, size, 1)}
                />
                <NewsletterBand />
              </motion.div>
            )}

            {activeRoute === 'collections' && (
              <motion.div
                key="view-collections"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: EXIT_EASE } }}
                transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                className="pt-20 sm:pt-24"
              >
                <CollectionsSection
                  onSelectCollection={handleSelectCollection}
                  onQuickView={(product, color) => setQuickViewState({ product, color })}
                  onNavigate={handleNavigate}
                />
                <div ref={catalogAnchorRef} className="scroll-mt-24">
                  <ProductGrid
                    key={`col-${collectionPreset}`}
                    id="collection-grid"
                    eyebrow={selectedCollectionMeta ? selectedCollectionMeta.eyebrow : 'All Editions'}
                    title={selectedCollectionMeta ? selectedCollectionMeta.title : 'Complete Collection'}
                    subtitle={
                      selectedCollectionMeta
                        ? selectedCollectionMeta.subtitle
                        : 'Browse every garment across New Arrivals, Trending Now, Essential Collection, and Seasonal Collection.'
                    }
                    products={PRODUCTS}
                    initialCollection={collectionPreset}
                    onQuickView={(product, color) => setQuickViewState({ product, color })}
                    onQuickAdd={(product, color, size) => handleAddToBag(product, color, size, 1)}
                  />
                </div>
                <NewsletterBand />
              </motion.div>
            )}

            {activeRoute === 'about' && (
              <motion.div
                key="view-about"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: EXIT_EASE } }}
                transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
              >
                <BrandStorySection fullPage />
                <NewsletterBand />
              </motion.div>
            )}
          </AnimatePresence>}
        </main>

        <Footer onNavigate={handleNavigate} onOpenInfo={setInfoModal} />

        {/* Interactive Overlays */}
        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={(product) => setQuickViewState({ product })}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveItem}
          onClear={handleClearBag}
          onContinueShopping={() => handleNavigate('new-arrivals')}
        />

        <QuickViewModal
          product={quickViewState.product}
          initialColor={quickViewState.color}
          onClose={() => setQuickViewState({ product: null })}
          onAddToBag={handleAddToBag}
          onOpenSizeGuide={(key) => {
            setQuickViewState({ product: null });
            setInfoModal(key);
          }}
        />

        <InfoModal modalKey={infoModal} onClose={() => setInfoModal(null)} />

        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
