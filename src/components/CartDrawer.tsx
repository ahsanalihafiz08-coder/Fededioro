import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_INFO, CATALOG_PRODUCTS } from '../data/catalog';
import { CartItem } from '../types/jewellery';
import { ProductPhoto } from './JewelleryVisuals';
import { formatAed } from './ProductCard';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemoveItem: (key: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOpenCheckout,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = CATALOG_PRODUCTS.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((v): v is { item: CartItem; product: (typeof CATALOG_PRODUCTS)[0] } => Boolean(v));

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.priceAed * entry.item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#2C221E]/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md bg-[#F8F5EF] h-full flex flex-col shadow-2xl border-l border-[#2C221E]/15"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2C221E]/12">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#2C221E]" />
            <h2 className="font-serif-luxury text-2xl font-medium text-[#2C221E]">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {detailedItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif-luxury text-2xl text-[#2C221E]">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[#382B25]/80">
                Explore our engagement rings and fine diamond jewellery to add pieces to your bag.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {detailedItems.map(({ item, product }) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#F3EDE2] border border-[#2C221E]/10"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EAE2D6] shrink-0">
                    <ProductPhoto
                      product={product}
                      metal={item.metal}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif-luxury text-lg font-medium text-[#2C221E] leading-tight">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#382B25]/65 hover:text-[#2C221E] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#382B25]/80">
                      {item.metal}
                      {item.ringSize ? ` · Size ${item.ringSize}` : ''}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center h-8 rounded-full border border-[#2C221E]/20 bg-[#F8F5EF] px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#2C221E] tabular-nums">
                        {formatAed(product.priceAed * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="p-5 bg-[#F3EDE2] border-t border-[#2C221E]/12 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.08em] text-[#382B25]/80">
                Subtotal
              </span>
              <span className="text-lg font-semibold text-[#2C221E] tabular-nums">
                {formatAed(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#382B25]/75">
              Complimentary insured delivery on eligible orders. Demo checkout — no online card payment collected.
            </p>
            <button
              type="button"
              onClick={onOpenCheckout}
              className="btn-luxury btn-luxury-primary !w-full"
            >
              PROCEED TO DEMO CHECKOUT
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  items,
  onClose,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryPreference, setDeliveryPreference] = useState('Insured Delivery');
  const [error, setError] = useState('');
  const [demoRef, setDemoRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setError('');
      setDemoRef(null);
    }
  }, [open]);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = CATALOG_PRODUCTS.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((v): v is { item: CartItem; product: (typeof CATALOG_PRODUCTS)[0] } => Boolean(v));

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.priceAed * entry.item.quantity,
    0
  );

  const handleConfirmDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please enter your name and telephone / WhatsApp number.');
      return;
    }
    setError('');
    const ref = `FDO-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setDemoRef(ref);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2C221E]/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Demo Checkout"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#F8F5EF] rounded-2xl border border-[#2C221E]/15 shadow-2xl p-6"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#2C221E]/12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#C6A46A] font-semibold">
              DEMO CHECKOUT · NO PAYMENT GATEWAY CONNECTED
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#2C221E]">
              Order Summary &amp; Boutique Confirmation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {demoRef ? (
          <div className="py-6 space-y-4">
            <div className="w-11 h-11 rounded-full bg-[#2C221E] text-[#F8F5EF] flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-medium text-[#2C221E]">
              Demo Order Summary Generated ({demoRef})
            </h3>
            <p className="text-sm text-[#382B25] leading-relaxed">
              This is a demonstration preview—no payment has been processed and no card details were collected. To complete your reservation with {BRAND_INFO.name}, contact us via WhatsApp ({BRAND_INFO.phoneDisplay}) or email {BRAND_INFO.emailDisplay}.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury btn-luxury-whatsapp"
              >
                CONFIRM VIA WHATSAPP
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-luxury btn-luxury-secondary"
              >
                RETURN TO STORE
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirmDemo} className="mt-4 space-y-4">
            <div className="p-3.5 rounded-xl bg-[#EAE2D6]/75 text-xs text-[#2C221E]">
              No payment gateway is connected. Do not enter payment card information. Submitting generates a local demo summary only.
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto">
              {detailedItems.map(({ item, product }) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-[#2C221E]/10"
                >
                  <div>
                    <p className="font-medium text-[#2C221E]">
                      {product.name} × {item.quantity}
                    </p>
                    <p className="text-[#382B25]/75">
                      {item.metal}
                      {item.ringSize ? ` · Size ${item.ringSize}` : ''}
                    </p>
                  </div>
                  <span className="font-semibold tabular-nums">
                    {formatAed(product.priceAed * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs uppercase tracking-[0.08em] text-[#382B25]">
                Total
              </span>
              <span className="text-lg font-semibold text-[#2C221E] tabular-nums">
                {formatAed(subtotal)}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.06em] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F3EDE2] border border-[#2C221E]/20 text-sm focus:outline-none focus:border-[#2C221E]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.06em] mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+32 473 ..."
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F3EDE2] border border-[#2C221E]/20 text-sm focus:outline-none focus:border-[#2C221E]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.06em] mb-1">
                  Handover Preference
                </label>
                <select
                  value={deliveryPreference}
                  onChange={(e) => setDeliveryPreference(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F3EDE2] border border-[#2C221E]/20 text-sm focus:outline-none focus:border-[#2C221E]"
                >
                  <option value="Insured Delivery">Insured Delivery</option>
                  <option value="Private Boutique Handover">
                    Private Arrangement via {BRAND_INFO.name}
                  </option>
                </select>
              </div>
            </div>

            {error && <p className="text-xs text-[#9E3B33]">{error}</p>}

            <button
              type="submit"
              className="btn-luxury btn-luxury-primary !w-full"
            >
              CREATE DEMO ORDER SUMMARY
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
