import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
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

function readInitialCollection(): CollectionSlug | 'all' {
  const selected = window.history.state?.collection as CollectionSlug | undefined;
  return window.location.hash === '#collections' && selected && COLLECTIONS.some(c => c.slug === selected)
    ? selected : 'all';
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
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
  const [activeRoute, setActiveRoute] = useState<ViewRoute>(readInitialRoute);
  const [collectionPreset, setCollectionPreset] = useState<CollectionSlug | 'all'>(readInitialCollection);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(readInitialCart);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    color?: ColorOption;
  }>({ product: null });
  const [infoModal, setInfoModal] = useState<InfoModalKey>(null);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeQuickView = useCallback(() => setQuickViewState({ product: null }), []);
  const closeInfo = useCallback(() => setInfoModal(null), []);

  const catalogAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [cartItems]);

  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash.slice(1);
      const route = (hash || 'home') as ViewRoute;
      if (ROUTE_LIST.includes(route)) {
        setActiveRoute(route);
        const selected = window.history.state?.collection as CollectionSlug | undefined;
        setCollectionPreset(selected && COLLECTIONS.some(c => c.slug === selected) ? selected : 'all');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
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
    if (window.location.hash !== `#${route}`) window.history.pushState({ collection: 'all' }, '', `#${route}`);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }, []);

  const handleSelectCollection = useCallback((slug: CollectionSlug) => {
    setCollectionPreset(slug);
    setActiveRoute('collections');
    window.history.pushState({ collection: slug }, '', '#collections');
    window.setTimeout(() => {
      if (window.location.hash === '#collections') {
        catalogAnchorRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      }
    }, 550);
  }, []);

  const handleScrollToCatalog = useCallback(() => {
    const el = document.getElementById('home-catalog');
    if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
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
      setCartItems(prev => prev.filter(item => item.key !== key));
    },
    []
  );

  const handleClearBag = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleRestoreItems = useCallback((items: CartItem[]) => {
    setCartItems(current => {
      const restored = [...current];
      for (const item of items) {
        const index = restored.findIndex(existing => existing.key === item.key);
        if (index < 0) restored.push(item);
        else restored[index] = { ...restored[index], quantity: restored[index].quantity + item.quantity };
      }
      return restored;
    });
  }, []);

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
      <div className="min-h-dvh flex flex-col site-shell text-ink">
        <a
          href="#main-content"
          onClick={event => {
            event.preventDefault();
            const main = document.getElementById('main-content');
            main?.focus();
            main?.scrollIntoView({ behavior: scrollBehavior() });
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-wine focus:text-ivory focus:px-4 focus:py-2 focus:text-xs"
        >
          Skip to main content
        </a>

        <Navbar
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartCount}
        />

        <main id="main-content" tabIndex={-1} className="flex-1">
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
                  ready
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
                  subtitle="Browse the tailoring, outerwear and wardrobe essentials in the PFF concept collection."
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
                  subtitle="Explore the latest additions to the PFF concept wardrobe."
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
                  subtitle="Explore the menswear edit of coats, tailoring, knitwear and trousers."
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
                  subtitle="Explore the womenswear edit of outerwear, tailoring and evening silhouettes."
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
          onClose={closeSearch}
          onSelectProduct={(product) => setQuickViewState({ product })}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={closeCart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveItem}
          onClear={handleClearBag}
          onRestore={handleRestoreItems}
          onContinueShopping={() => handleNavigate('new-arrivals')}
        />

        <QuickViewModal
          product={quickViewState.product}
          initialColor={quickViewState.color}
          onClose={closeQuickView}
          onAddToBag={handleAddToBag}
          onOpenSizeGuide={(key) => {
            setQuickViewState({ product: null });
            setInfoModal(key);
          }}
        />

        <InfoModal modalKey={infoModal} onClose={closeInfo} />

        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
