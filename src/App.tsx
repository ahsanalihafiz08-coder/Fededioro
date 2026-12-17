import { useEffect, useState } from 'react';
import { CartDrawer, CheckoutModal } from './components/CartDrawer';
import { CollectionPage, INITIAL_FILTERS } from './components/CollectionPage';
import { FloatingControls } from './components/FloatingControls';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeSections } from './components/HomeSections';
import { ProductDetailPage } from './components/ProductDetailPage';
import { QuickViewModal } from './components/QuickViewModal';
import { ArticleModal, PolicyModal } from './components/ReadingModals';
import { WishlistPage } from './components/WishlistPage';
import { CATALOG_PRODUCTS } from './data/catalog';
import {
  AppView,
  CartItem,
  CurrencyCode,
  FilterState,
  JournalArticle,
  LanguageCode,
  LegalPolicyKey,
  MetalOption,
  Product,
  SortOption,
} from './types/jewellery';

const CART_STORAGE_KEY = 'rgd_cart_v1';
const WISHLIST_STORAGE_KEY = 'rgd_wishlist_v1';

export default function App() {
  const [view, setView] = useState<AppView>({ type: 'home' });
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [collectionMeta, setCollectionMeta] = useState({
    title: 'Fine Jewellery Collection',
    description:
      'Explore engagement rings, diamond pendants, earrings, and bracelets in natural and lab-grown diamonds.',
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [activePolicy, setActivePolicy] = useState<LegalPolicyKey | null>(null);

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('AED');

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Browser history sync for back/forward buttons
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      if (e.state && e.state.view) {
        setView(e.state.view as AppView);
        if (e.state.filters) setFilters(e.state.filters as FilterState);
        if (e.state.collectionMeta) setCollectionMeta(e.state.collectionMeta);
      } else {
        setView({ type: 'home' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (
    nextView: AppView,
    nextFilters?: FilterState,
    nextMeta?: { title: string; description: string }
  ) => {
    setView(nextView);
    if (nextFilters) setFilters(nextFilters);
    if (nextMeta) setCollectionMeta(nextMeta);
    try {
      window.history.pushState(
        {
          view: nextView,
          filters: nextFilters || filters,
          collectionMeta: nextMeta || collectionMeta,
        },
        ''
      );
    } catch {
      // Ignore restricted history state
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    navigate({ type: 'home' });
  };

  const handleOpenCollection = (
    partial: Partial<FilterState>,
    title?: string,
    description?: string
  ) => {
    const nextFilters: FilterState = { ...INITIAL_FILTERS, ...partial };
    const nextMeta = {
      title: title || 'Fine Jewellery Collection',
      description:
        description ||
        'Explore natural and lab-grown diamond jewellery crafted in Platinum and 18K Solid Gold.',
    };
    navigate({ type: 'collection' }, nextFilters, nextMeta);
  };

  const handleOpenProduct = (productId: string) => {
    navigate({ type: 'product', productId });
  };

  const handleScrollToSection = (sectionId: string) => {
    if (view.type !== 'home') {
      setView({ type: 'home' });
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    metal: MetalOption,
    ringSize: string | undefined,
    qty: number
  ) => {
    const key = `${product.id}__${metal}__${ringSize || 'std'}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { key, productId: product.id, metal, ringSize, quantity: qty }];
    });
  };

  const handleBuyNow = (
    product: Product,
    metal: MetalOption,
    ringSize: string | undefined,
    qty: number
  ) => {
    handleAddToCart(product, metal, ringSize, qty);
    setCheckoutOpen(true);
  };

  const handleUpdateCartQty = (key: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: qty } : i))
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((i) => i.key !== key));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const activeProduct =
    view.type === 'product'
      ? CATALOG_PRODUCTS.find((p) => p.id === view.productId) || CATALOG_PRODUCTS[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#2C221E]">
      <Header
        language={language}
        wishlistCount={wishlistIds.length}
        cartCount={totalCartCount}
        onGoHome={handleGoHome}
        onOpenCollection={handleOpenCollection}
        onScrollToSection={handleScrollToSection}
        onOpenWishlist={() => navigate({ type: 'wishlist' })}
        onOpenCart={() => setCartOpen(true)}
        onOpenProduct={handleOpenProduct}
      />

      {view.type === 'home' && (
        <HomeSections
          language={language}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={handleOpenProduct}
          onQuickView={(product) => setQuickViewProduct(product)}
          onOpenCollection={handleOpenCollection}
          onOpenArticle={(article) => setActiveArticle(article)}
        />
      )}

      {view.type === 'collection' && (
        <CollectionPage
          title={collectionMeta.title}
          description={collectionMeta.description}
          filters={filters}
          sortBy={sortBy}
          wishlistIds={wishlistIds}
          onUpdateFilters={setFilters}
          onUpdateSort={setSortBy}
          onClearFilters={() => setFilters(INITIAL_FILTERS)}
          onGoHome={handleGoHome}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={handleOpenProduct}
          onQuickView={(product) => setQuickViewProduct(product)}
        />
      )}

      {view.type === 'product' && activeProduct && (
        <ProductDetailPage
          product={activeProduct}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={(p, m, s, q) => {
            handleAddToCart(p, m, s, q);
          }}
          onBuyNow={handleBuyNow}
          onOpenProduct={handleOpenProduct}
          onQuickView={(product) => setQuickViewProduct(product)}
          onOpenCollection={() =>
            handleOpenCollection(
              { category: activeProduct.category },
              activeProduct.category
            )
          }
          onGoHome={handleGoHome}
        />
      )}

      {view.type === 'wishlist' && (
        <WishlistPage
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={(p, m, s, q) => {
            handleAddToCart(p, m, s, q);
            setCartOpen(true);
          }}
          onOpenProduct={handleOpenProduct}
          onGoHome={handleGoHome}
          onExploreCatalog={() =>
            handleOpenCollection({}, 'Fine Jewellery Collection')
          }
        />
      )}

      <Footer
        onOpenCollection={handleOpenCollection}
        onScrollToSection={handleScrollToSection}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      {/* Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onViewDetails={handleOpenProduct}
        onAddToCart={(p, m, s, q) => {
          handleAddToCart(p, m, s, q);
          setCartOpen(true);
        }}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onOpenCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        onClose={() => setCheckoutOpen(false)}
        onClearCart={() => setCartItems([])}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

      <FloatingControls
        language={language}
        currency={currency}
        onSelectLocale={(lang, curr) => {
          setLanguage(lang);
          setCurrency(curr);
        }}
        onOpenProduct={handleOpenProduct}
        onOpenCollection={handleOpenCollection}
        onScrollToSection={handleScrollToSection}
      />
    </div>
  );
}
