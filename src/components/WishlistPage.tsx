import React from 'react';
import { ChevronRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { MetalOption, Product } from '../types/jewellery';
import { ProductPhoto } from './JewelleryVisuals';
import { formatAed } from './ProductCard';

interface WishlistPageProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, metal: MetalOption, ringSize: string | undefined, qty: number) => void;
  onOpenProduct: (id: string) => void;
  onGoHome: () => void;
  onExploreCatalog: () => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOpenProduct,
  onGoHome,
  onExploreCatalog,
}) => {
  const savedProducts = CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 min-h-[70vh]">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#382B25]/75 mb-4">
        <button type="button" onClick={onGoHome} className="hover:text-[#2C221E] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2C221E] font-medium">Wishlist</span>
      </nav>

      <div className="pb-6 border-b border-[#2C221E]/12 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-medium text-[#2C221E]">
            Saved Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#382B25]/85">
            Your curated shortlist of Fededioro pieces.
          </p>
        </div>
        <span className="text-xs uppercase tracking-[0.08em] text-[#382B25]/75 tabular-nums">
          {savedProducts.length} Saved
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-10 p-10 rounded-2xl bg-[#F3EDE2] border border-[#2C221E]/10 text-center">
          <Heart className="w-8 h-8 text-[#C6A46A] mx-auto mb-3" />
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#2C221E]">
            Your Wishlist is Empty
          </h2>
          <p className="mt-2 text-sm text-[#382B25]/85 max-w-md mx-auto">
            Tap the heart icon on any ring, pendant, earring, or bracelet to save favourites here.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="btn-luxury btn-luxury-primary"
            >
              EXPLORE JEWELLERY
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid-product">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col bg-[#F3EDE2] rounded-xl overflow-hidden border border-[#2C221E]/10"
            >
              <div className="relative aspect-square bg-[#EAE2D6]">
                <button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  className="w-full h-full block cursor-pointer"
                >
                  <ProductPhoto product={product} className="w-full h-full" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#F8F5EF]/95 border border-[#2C221E]/12 flex items-center justify-center text-[#2C221E] hover:bg-[#FFFFFF] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#382B25]/75 truncate">
                  {product.origin} • {product.shape} • {product.carat}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  className="mt-1 text-left cursor-pointer"
                >
                  <h2 className="font-serif-luxury text-lg sm:text-xl font-medium text-[#2C221E] leading-snug">
                    {product.name}
                  </h2>
                </button>
                <p className="mt-1 text-sm font-semibold text-[#2C221E] tabular-nums">
                  {formatAed(product.priceAed)}
                </p>

                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart(
                        product,
                        product.defaultMetal,
                        product.ringSizes?.[2] || product.ringSizes?.[0],
                        1
                      )
                    }
                    className="btn-luxury btn-luxury-primary !w-full"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>ADD TO BAG</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};
