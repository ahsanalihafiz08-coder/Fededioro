import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types/jewellery';
import { ProductPhoto } from './JewelleryVisuals';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickView: (product: Product) => void;
  priority?: boolean;
}

export function formatAed(amount: number): string {
  return `AED ${amount.toLocaleString('en-US')}`;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  priority = false,
}) => {
  const metadata = `${product.origin.toUpperCase()} • ${product.shape.toUpperCase()} • ${product.carat}`;

  return (
    <article className="group flex flex-col bg-[#F3EDE2] rounded-xl overflow-hidden border border-[#2C221E]/10 transition-transform duration-200 hover:-translate-y-0.5">
      {/* Top Image Frame */}
      <div className="relative aspect-[16/10] md:aspect-[4/3] w-full bg-[#EAE2D6] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="absolute inset-0 w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C221E]"
          aria-label={`View details for ${product.name}`}
        >
          <ProductPhoto
            product={product}
            priority={priority}
            className="w-full h-full group-hover:scale-[1.03]"
          />
        </button>

        {product.readyToShip && (
          <span className="pointer-events-none absolute top-1.5 left-1.5 md:top-2 md:left-2 bg-[#F8F5EF]/95 text-[#2C221E] text-[9px] md:text-[10px] font-medium uppercase tracking-[0.08em] px-2 md:px-2.5 py-0.5 rounded-full border border-[#2C221E]/12">
            Ready to Ship
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-7 h-7 md:w-9 md:h-9 rounded-full bg-[#F8F5EF]/95 border border-[#2C221E]/12 flex items-center justify-center text-[#2C221E] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 md:w-4 md:h-4 transition-colors ${
              isWishlisted ? 'fill-[#2C221E] text-[#2C221E]' : 'text-[#2C221E]'
            }`}
          />
        </button>
      </div>

      {/* Middle Metadata & Title */}
      <div className="flex flex-col flex-1 p-2 md:p-3.5">
        <p className="text-[9.5px] md:text-[11px] uppercase tracking-[0.08em] text-[#382B25]/75 truncate">
          {metadata}
        </p>

        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="mt-0.5 text-left cursor-pointer"
        >
          <h3 className="font-serif-luxury text-[13.5px] md:text-lg font-medium text-[#2C221E] leading-tight md:leading-snug line-clamp-1 md:line-clamp-2 group-hover:text-[#382B25]">
            {product.name}
          </h3>
        </button>

        {/* Bottom Price & Quick View */}
        <div className="mt-auto pt-1.5 md:pt-2.5 flex items-center justify-between gap-2 border-t border-[#2C221E]/10">
          <span className="text-[11.5px] md:text-sm font-semibold text-[#2C221E] tabular-nums whitespace-nowrap">
            {formatAed(product.priceAed)}
          </span>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-[9.5px] md:text-[11px] font-medium uppercase tracking-[0.08em] text-[#2C221E] underline underline-offset-4 hover:text-[#C6A46A] transition-colors whitespace-nowrap cursor-pointer"
          >
            QUICK VIEW
          </button>
        </div>
      </div>
    </article>
  );
};
