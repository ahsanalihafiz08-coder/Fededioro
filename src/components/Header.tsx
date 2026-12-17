import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  CATALOG_PRODUCTS,
  DIAMOND_SHAPES,
  RING_SETTINGS,
  SHOP_CATEGORIES,
  TRANSLATIONS,
} from '../data/catalog';
import { FilterState, LanguageCode, Product } from '../types/jewellery';
import { ProductPhoto } from './JewelleryVisuals';
import { formatAed } from './ProductCard';

interface HeaderProps {
  language: LanguageCode;
  wishlistCount: number;
  cartCount: number;
  onGoHome: () => void;
  onOpenCollection: (partial: Partial<FilterState>, title?: string, description?: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenProduct: (productId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  wishlistCount,
  cartCount,
  onGoHome,
  onOpenCollection,
  onScrollToSection,
  onOpenWishlist,
  onOpenCart,
  onOpenProduct,
}) => {
  const t = TRANSLATIONS[language];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedGroup, setExpandedGroup] = useState<string | null>('engagement');

  const trimmedQuery = searchTerm.trim().toLowerCase();
  const searchResults: Product[] = useMemo(() => {
    if (!searchOpen) return [];
    return trimmedQuery
      ? CATALOG_PRODUCTS.filter((p) =>
          `${p.name} ${p.category} ${p.origin} ${p.shape} ${p.setting ?? ''} ${p.shortDescription}`
            .toLowerCase()
            .includes(trimmedQuery)
        )
      : CATALOG_PRODUCTS.slice(0, 6);
  }, [searchOpen, trimmedQuery]);

  const toggleGroup = (key: string) => {
    setExpandedGroup((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {/* SECTION 01 — ANNOUNCEMENT BAR (Hidden on mobile, shown on md+ desktop) */}
      <div className="hidden md:block bg-[#2C221E] text-[#F8F5EF] px-4 py-2 text-center">
        <p className="text-[11px] sm:text-xs tracking-[0.04em] leading-snug">
          {t.announcement}
        </p>
      </div>

      {/* SECTION 02 — STICKY HEADER / NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#F8F5EF] border-b border-[#2C221E]/12">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Mobile Hamburger + Left-Aligned Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 -ml-1 flex items-center justify-center rounded-full text-[#2C221E] hover:bg-[#EAE2D6] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="font-serif-luxury text-[22px] sm:text-[25px] lg:text-[26px] font-semibold tracking-tight text-[#2C221E] whitespace-nowrap shrink-0 cursor-pointer text-left"
            >
              {BRAND_INFO.name}
            </button>
          </div>

          {/* Desktop Center: 7 Single-line Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 text-[13px] font-medium text-[#2C221E]"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenCollection(
                  { category: 'Rings' },
                  'Engagement Rings',
                  'Solitaire, halo, and multi-stone diamond rings crafted in Platinum and 18K Gold.'
                )
              }
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.engagement}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenCollection(
                  { category: 'All' },
                  'Fine Jewellery',
                  'Rings, diamond pendants, matched stud earrings, and tennis bracelets.'
                )
              }
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.jewellery}
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('diamond-shapes')}
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.diamonds}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenCollection(
                  { availability: 'ReadyToShip' },
                  'Ready-to-Ship Collection',
                  'Selected pieces prepared for prompt insured dispatch.'
                )
              }
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.collections}
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('bespoke-atelier')}
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.bespoke}
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('our-story')}
              className="whitespace-nowrap shrink-0 hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              {t.nav.story}
            </button>
          </nav>

          {/* Right Icons: Search, Wishlist, Shopping Bag */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery catalog"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#2C221E] hover:bg-[#EAE2D6] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#2C221E] hover:bg-[#EAE2D6] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#2C221E] text-[#F8F5EF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#2C221E] hover:bg-[#EAE2D6] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C6A46A] text-[#2C221E] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#2C221E]/45 transition-opacity"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile navigation"
            className="relative z-10 w-[85%] max-w-sm bg-[#F8F5EF] h-full overflow-y-auto flex flex-col border-r border-[#2C221E]/12 shadow-xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2C221E]/12">
              <span className="font-serif-luxury text-xl font-semibold text-[#2C221E]">
                {BRAND_INFO.name}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] text-[#2C221E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 divide-y divide-[#2C221E]/10 px-5 py-2">
              <button
                type="button"
                onClick={() => {
                  onGoHome();
                  setDrawerOpen(false);
                }}
                className="w-full py-3.5 text-left text-sm font-medium text-[#2C221E] cursor-pointer"
              >
                {t.nav.home}
              </button>

              {/* Expandable: Engagement Rings */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('engagement')}
                  className="w-full py-3.5 flex items-center justify-between text-sm font-medium text-[#2C221E] cursor-pointer"
                >
                  <span>{t.nav.engagement}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedGroup === 'engagement' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'engagement' && (
                  <div className="pb-3 pl-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenCollection({ category: 'Rings' }, 'All Engagement Rings');
                        setDrawerOpen(false);
                      }}
                      className="block w-full text-left py-1 text-xs uppercase tracking-wider text-[#382B25] font-medium cursor-pointer"
                    >
                      View All Rings
                    </button>
                    {RING_SETTINGS.map((setting) => (
                      <button
                        key={setting.id}
                        type="button"
                        onClick={() => {
                          onOpenCollection(
                            {
                              category: 'Rings',
                              setting: setting.id,
                              collectionGroup: `setting:${setting.id}`,
                            },
                            `${setting.label} Engagement Rings`
                          );
                          setDrawerOpen(false);
                        }}
                        className="block w-full text-left py-1 text-sm text-[#382B25]/85 hover:text-[#2C221E] cursor-pointer"
                      >
                        {setting.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Expandable: Jewellery */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('jewellery')}
                  className="w-full py-3.5 flex items-center justify-between text-sm font-medium text-[#2C221E] cursor-pointer"
                >
                  <span>{t.nav.jewellery}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedGroup === 'jewellery' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'jewellery' && (
                  <div className="pb-3 pl-3 space-y-2">
                    {SHOP_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onOpenCollection(
                            { category: cat.id, collectionGroup: `category:${cat.id}` },
                            cat.title,
                            cat.description
                          );
                          setDrawerOpen(false);
                        }}
                        className="block w-full text-left py-1 text-sm text-[#382B25]/85 hover:text-[#2C221E] cursor-pointer"
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Expandable: Diamonds */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('diamonds')}
                  className="w-full py-3.5 flex items-center justify-between text-sm font-medium text-[#2C221E] cursor-pointer"
                >
                  <span>{t.nav.diamonds}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedGroup === 'diamonds' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'diamonds' && (
                  <div className="pb-3 pl-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenCollection({ origin: 'Natural' }, 'Natural Diamonds');
                        setDrawerOpen(false);
                      }}
                      className="block w-full text-left py-1 text-sm text-[#382B25]/85 cursor-pointer"
                    >
                      Natural Diamonds
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenCollection({ origin: 'Lab Grown' }, 'Lab-Grown Diamonds');
                        setDrawerOpen(false);
                      }}
                      className="block w-full text-left py-1 text-sm text-[#382B25]/85 cursor-pointer"
                    >
                      Lab-Grown Diamonds
                    </button>
                    <div className="pt-1 grid grid-cols-3 gap-1.5">
                      {DIAMOND_SHAPES.map((shape) => (
                        <button
                          key={shape.id}
                          type="button"
                          onClick={() => {
                            onOpenCollection(
                              { shape: shape.id, collectionGroup: `shape:${shape.id}` },
                              `${shape.label} Cut Diamonds`
                            );
                            setDrawerOpen(false);
                          }}
                          className="text-left py-1 text-xs text-[#382B25]/80 hover:text-[#2C221E] cursor-pointer"
                        >
                          {shape.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Expandable: Collections */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('collections')}
                  className="w-full py-3.5 flex items-center justify-between text-sm font-medium text-[#2C221E] cursor-pointer"
                >
                  <span>{t.nav.collections}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedGroup === 'collections' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'collections' && (
                  <div className="pb-3 pl-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenCollection(
                          { availability: 'ReadyToShip' },
                          'Ready to Ship Selection'
                        );
                        setDrawerOpen(false);
                      }}
                      className="block w-full text-left py-1 text-sm text-[#382B25]/85 cursor-pointer"
                    >
                      Ready to Ship
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenCollection({}, 'Complete Collection');
                        setDrawerOpen(false);
                      }}
                      className="block w-full text-left py-1 text-sm text-[#382B25]/85 cursor-pointer"
                    >
                      Full Catalog
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onScrollToSection('bespoke-atelier');
                  setDrawerOpen(false);
                }}
                className="w-full py-3.5 text-left text-sm font-medium text-[#2C221E] cursor-pointer"
              >
                {t.nav.bespoke}
              </button>

              <button
                type="button"
                onClick={() => {
                  onScrollToSection('our-story');
                  setDrawerOpen(false);
                }}
                className="w-full py-3.5 text-left text-sm font-medium text-[#2C221E] cursor-pointer"
              >
                {t.nav.story}
              </button>
            </div>

            <div className="p-5 bg-[#EAE2D6]/60 border-t border-[#2C221E]/10 text-xs text-[#382B25] space-y-2.5">
              <div>
                <p className="font-medium text-[#2C221E]">{BRAND_INFO.name}</p>
                <p className="text-[11px] text-[#382B25]/85 mt-0.5">{BRAND_INFO.address}</p>
                <p className="pt-1 font-medium tabular-nums">{BRAND_INFO.phoneDisplay}</p>
              </div>

              <div className="pt-1 flex items-center gap-3" aria-label="Social and direct contact links">
                {/* 1. Instagram (Original Gradient Colors) */}
                <a
                  href={BRAND_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fededioro on Instagram"
                  className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#2C221E]/10 shadow-sm flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <defs>
                      <linearGradient id="ig-drawer-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FD5949" />
                        <stop offset="50%" stopColor="#D6249F" />
                        <stop offset="100%" stopColor="#285AEB" />
                      </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-drawer-grad)" />
                    <circle cx="12" cy="12" r="4.3" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
                    <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
                  </svg>
                </a>

                {/* 2. Facebook (Original Facebook Blue #1877F2) */}
                <a
                  href={BRAND_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fededioro on Facebook"
                  className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#2C221E]/10 shadow-sm flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="#1877F2" />
                    <path
                      d="M13.3 19v-6.2h2.1l.3-2.4h-2.4V8.8c0-.7.2-1.2 1.2-1.2h1.3V5.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H8.7v2.4h2.1V19h2.5z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </a>

                {/* 3. WhatsApp (Original WhatsApp Green #25D366) */}
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp (+32 473 24 04 15)"
                  className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#2C221E]/10 shadow-sm flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="#25D366" />
                    <path
                      d="M16.6 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.7.9-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.7-.7-1.2-1.5-1.4-1.8-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.1-.2.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.4.1.2 1.6 2.5 3.9 3.4 2.3.9 2.3.6 2.7.6.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </a>

                {/* 4. Email (Original Mail Color #EA4335) */}
                <a
                  href={BRAND_INFO.emailHref}
                  aria-label="Email info@fdo.be"
                  className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#2C221E]/10 shadow-sm flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="#EA4335" />
                    <path
                      d="M3.5 6.8L12 13.1l8.5-6.3"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2C221E]/50 flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
          onClick={() => setSearchOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search fine jewellery"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F8F5EF] rounded-2xl border border-[#2C221E]/15 shadow-2xl overflow-hidden mt-6"
          >
            <div className="flex items-center gap-3 px-4 sm:px-6 py-4 border-b border-[#2C221E]/12">
              <Search className="w-5 h-5 text-[#382B25]" />
              <input
                type="search"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search solitaire, emerald, lab grown, bracelet..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#2C221E] placeholder:text-[#382B25]/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/75">
                  {trimmedQuery
                    ? `${searchResults.length} matching pieces`
                    : 'Featured Selections'}
                </span>
                {trimmedQuery && searchResults.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenCollection(
                        { searchQuery: searchTerm.trim() },
                        `Search: "${searchTerm.trim()}"`
                      );
                      setSearchOpen(false);
                    }}
                    className="text-xs font-medium uppercase tracking-[0.08em] underline underline-offset-4 text-[#2C221E] cursor-pointer"
                  >
                    View All in Catalog
                  </button>
                )}
              </div>

              {searchResults.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#382B25]">
                  No pieces matched "{searchTerm}". Try searching by shape (Oval, Emerald) or category (Rings, Bracelets).
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onOpenProduct(item.id);
                        setSearchOpen(false);
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F3EDE2] hover:bg-[#EAE2D6] transition-colors text-left cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#EAE2D6]">
                        <ProductPhoto product={item} className="w-full h-full" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.06em] text-[#382B25]/70 truncate">
                          {item.origin} · {item.shape}
                        </p>
                        <p className="font-serif-luxury text-base font-medium text-[#2C221E] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-[#2C221E] tabular-nums">
                          {formatAed(item.priceAed)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
