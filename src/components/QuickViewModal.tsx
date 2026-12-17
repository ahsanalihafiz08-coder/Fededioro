import React, { useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { MetalOption, Product } from '../types/jewellery';
import { ProductPhoto } from './JewelleryVisuals';
import { formatAed } from './ProductCard';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onViewDetails: (id: string) => void;
  onAddToCart: (product: Product, metal: MetalOption, ringSize: string | undefined, qty: number) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onViewDetails,
  onAddToCart,
}) => {
  const [selectedMetal, setSelectedMetal] = useState<MetalOption>('18K Yellow Gold');

  useEffect(() => {
    if (product) {
      setSelectedMetal(product.defaultMetal);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2C221E]/55 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F8F5EF] rounded-2xl border border-[#2C221E]/15 shadow-2xl p-5 sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#EAE2D6] flex items-center justify-center text-[#2C221E] hover:bg-[#C6A46A]/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          <div className="aspect-square rounded-xl overflow-hidden bg-[#EAE2D6]">
            <ProductPhoto
              product={product}
              metal={selectedMetal}
              priority
              className="w-full h-full"
            />
          </div>

          <div className="flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/75">
              {product.origin} · {product.shape} · {product.carat}
            </p>
            <h2 className="mt-1.5 font-serif-luxury text-2xl sm:text-3xl font-medium text-[#2C221E] pr-8">
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-[#2C221E] tabular-nums">
              {formatAed(product.priceAed)}
            </p>
            <p className="mt-3 text-sm text-[#382B25]/85 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Metal Options */}
            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2C221E] mb-2">
                Metal: {selectedMetal}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.metals.map((metal) => (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                      selectedMetal === metal
                        ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                        : 'bg-[#F3EDE2] text-[#2C221E] border-[#2C221E]/20'
                    }`}
                  >
                    {metal}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(
                    product,
                    selectedMetal,
                    product.ringSizes?.[2] || product.ringSizes?.[0],
                    1
                  );
                  onClose();
                }}
                className="btn-luxury btn-luxury-primary"
              >
                ADD TO CART
              </button>

              <button
                type="button"
                onClick={() => {
                  onViewDetails(product.id);
                  onClose();
                }}
                className="btn-luxury btn-luxury-secondary"
              >
                VIEW DETAILS
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-11 h-11 rounded-full border border-[#2C221E]/20 flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#2C221E] text-[#2C221E]' : 'text-[#2C221E]'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
