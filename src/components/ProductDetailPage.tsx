import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCw,
} from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { MetalOption, Product } from '../types/jewellery';
import { ProductPhoto } from './JewelleryVisuals';
import { formatAed, ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, metal: MetalOption, ringSize: string | undefined, qty: number) => void;
  onBuyNow: (product: Product, metal: MetalOption, ringSize: string | undefined, qty: number) => void;
  onOpenProduct: (id: string) => void;
  onQuickView: (product: Product) => void;
  onOpenCollection: () => void;
  onGoHome: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onOpenProduct,
  onQuickView,
  onOpenCollection,
  onGoHome,
}) => {
  const [selectedMetal, setSelectedMetal] = useState<MetalOption>(product.defaultMetal);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.ringSizes?.[2] || product.ringSizes?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeAngle, setActiveAngle] = useState<'front' | 'angle' | 'detail'>('front');
  const [show360Notice, setShow360Notice] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openSpecIndex, setOpenSpecIndex] = useState<number | null>(0);

  useEffect(() => {
    setSelectedMetal(product.defaultMetal);
    setSelectedSize(product.ringSizes?.[2] || product.ringSizes?.[0]);
    setQuantity(1);
    setActiveAngle('front');
    setShow360Notice(false);
    setAddedFeedback(false);
    setOpenSpecIndex(0);
  }, [product]);

  const isWishlisted = wishlistIds.includes(product.id);

  const specRows = [
    { label: 'Diamond Details', value: product.specs.diamondDetails },
    { label: 'Metal & Material', value: product.specs.metalAndMaterial },
    { label: 'Dimensions & Weight', value: product.specs.dimensionsAndWeight },
    { label: 'Craftsmanship', value: product.specs.craftsmanship },
    { label: 'Certification', value: product.specs.certification },
    { label: 'Shipping & Returns', value: product.specs.shippingAndReturns },
  ];

  const relatedProducts = useMemo(
    () =>
      CATALOG_PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) => {
          const aScore = (a.category === product.category ? 2 : 0) + (a.origin === product.origin ? 1 : 0);
          const bScore = (b.category === product.category ? 2 : 0) + (b.origin === product.origin ? 1 : 0);
          return bScore - aScore;
        })
        .slice(0, 3),
    [product.id, product.category, product.origin]
  );

  const handleAdd = () => {
    onAddToCart(product, selectedMetal, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2600);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#382B25]/75 mb-6">
        <button type="button" onClick={onGoHome} className="hover:text-[#2C221E] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button
          type="button"
          onClick={onOpenCollection}
          className="hover:text-[#2C221E] cursor-pointer"
        >
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2C221E] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Split: Gallery Left, Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#EAE2D6] border border-[#2C221E]/10">
            <ProductPhoto
              product={product}
              metal={selectedMetal}
              viewAngle={activeAngle}
              priority
              className="w-full h-full"
            />
            {product.readyToShip && (
              <span className="absolute top-3.5 left-3.5 bg-[#F8F5EF]/95 text-[#2C221E] text-[10px] font-medium uppercase tracking-[0.08em] px-3 py-1 rounded-full border border-[#2C221E]/12">
                Ready to Ship
              </span>
            )}
            <button
              type="button"
              onClick={() => setShow360Notice((prev) => !prev)}
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8F5EF]/95 text-[#2C221E] border border-[#2C221E]/15 text-[11px] font-medium uppercase tracking-[0.08em] hover:bg-[#FFFFFF] cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>360° VIEW</span>
            </button>
          </div>

          {show360Notice && (
            <div className="p-3.5 rounded-xl bg-[#EAE2D6] border border-[#2C221E]/12 text-xs text-[#2C221E]">
              360° View Preview Unavailable — interactive 360-degree imagery is not yet attached for this item. Please inspect the studio angle thumbnails below.
            </div>
          )}

          {/* Thumbnail Navigation */}
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                { id: 'front', label: 'Studio Front' },
                { id: 'angle', label: 'Profile Angle' },
                { id: 'detail', label: 'Macro Detail' },
              ] as const
            ).map((thumb) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setActiveAngle(thumb.id)}
                className={`rounded-xl overflow-hidden border transition-colors cursor-pointer bg-[#F3EDE2] ${
                  activeAngle === thumb.id
                    ? 'border-[#2C221E] ring-1 ring-[#2C221E]'
                    : 'border-[#2C221E]/12 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="aspect-square overflow-hidden">
                  <ProductPhoto
                    product={product}
                    metal={selectedMetal}
                    viewAngle={thumb.id}
                    className="w-full h-full"
                  />
                </div>
                <span className="block py-1.5 text-[10px] uppercase tracking-[0.08em] text-[#2C221E] text-center">
                  {thumb.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-6 flex flex-col">
          <p className="text-xs uppercase tracking-[0.1em] text-[#382B25]/80">
            {product.origin} · {product.shape} · {product.carat}
            {product.setting ? ` · ${product.setting}` : ''}
          </p>

          <div className="mt-2 flex items-start justify-between gap-4">
            <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2C221E]">
              {product.name}
            </h1>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-11 h-11 rounded-full border border-[#2C221E]/20 flex items-center justify-center shrink-0 hover:bg-[#EAE2D6] cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 ${
                  isWishlisted ? 'fill-[#2C221E] text-[#2C221E]' : 'text-[#2C221E]'
                }`}
              />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <span className="text-xl sm:text-2xl font-semibold text-[#2C221E] tabular-nums">
              {formatAed(product.priceAed)}
            </span>
            <span className="text-xs text-[#382B25]/80 border-l border-[#2C221E]/20 pl-3">
              {product.availabilityLabel}
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-base text-[#382B25] leading-relaxed">
            {product.description}
          </p>

          {/* Metal Selection Pills */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2C221E] mb-2.5">
              Metal: <span className="font-normal text-[#382B25]">{selectedMetal}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.metals.map((metal) => (
                <button
                  key={metal}
                  type="button"
                  onClick={() => setSelectedMetal(metal)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    selectedMetal === metal
                      ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                      : 'bg-[#F3EDE2] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
                  }`}
                >
                  {metal}
                </button>
              ))}
            </div>
          </div>

          {/* Ring Size Selection */}
          {product.ringSizes && product.ringSizes.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2C221E] mb-2.5">
                Ring Size (EU): <span className="font-normal text-[#382B25]">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.ringSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] h-10 px-3 rounded-full text-xs font-medium border transition-colors cursor-pointer tabular-nums ${
                      selectedSize === size
                        ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                        : 'bg-[#F3EDE2] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center h-11 rounded-full border border-[#2C221E]/25 bg-[#F3EDE2] px-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="btn-luxury btn-luxury-primary"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <span>ADD TO CART</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onBuyNow(product, selectedMetal, selectedSize, quantity)}
              className="btn-luxury btn-luxury-secondary"
            >
              BUY NOW
            </button>
          </div>

          {addedFeedback && (
            <p className="mt-2.5 text-xs font-medium text-[#2C221E]">
              {product.name} ({selectedMetal}) added to your shopping bag.
            </p>
          )}

          {/* 6 Expandable Specification Accordions */}
          <div className="mt-8 border-t border-[#2C221E]/15 divide-y divide-[#2C221E]/15">
            {specRows.map((row, idx) => {
              const isOpen = openSpecIndex === idx;
              return (
                <div key={row.label}>
                  <button
                    type="button"
                    onClick={() => setOpenSpecIndex(isOpen ? null : idx)}
                    className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.06em] text-[#2C221E]">
                      {row.label}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#382B25] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 text-sm text-[#382B25]/85 leading-relaxed">
                      {row.value || 'Not provided'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 pt-12 border-t border-[#2C221E]/12">
        <h2 className="font-serif-luxury text-2xl sm:text-4xl font-medium text-[#2C221E] mb-6">
          You May Also Love
        </h2>
        <div className="grid-product">
          {relatedProducts.map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              isWishlisted={wishlistIds.includes(rel.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>
    </main>
  );
};
