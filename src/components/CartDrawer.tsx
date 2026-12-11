import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { ShoppingBag, X, Plus, Minus, Trash2, Tag, ArrowRight, Truck, Check, Scissors } from 'lucide-react';

interface CartDrawerProps {
  onNavigate: (view: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const {
    items,
    itemCount,
    subtotal,
    discount,
    discountAmount,
    discountCode,
    shippingCost,
    total,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    applyDiscount,
    removeDiscount
  } = useCart();

  const { showToast } = useNotification();
  const [promoInput, setPromoInput] = useState('');
  const [applyingPromo, setApplyingPromo] = useState(false);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 75;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    setApplyingPromo(true);
    const res = await applyDiscount(promoInput);
    setApplyingPromo(false);
    if (res.success) {
      showToast({ type: 'success', title: 'Promo Applied!', message: res.message });
      setPromoInput('');
    } else {
      showToast({ type: 'error', title: 'Invalid Code', message: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-xs">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-250">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-700" />
              <h3 className="font-display font-bold text-base text-stone-900">
                Your Shopping Cart ({itemCount})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-amber-50/70 border-b border-amber-200/60 text-xs">
            <div className="flex items-center justify-between text-amber-950 font-semibold mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-700" />
                {amountNeededForFreeShipping === 0 ? (
                  <span className="text-emerald-800 font-bold">You unlocked FREE US Standard Shipping!</span>
                ) : (
                  <span>Add <strong>${amountNeededForFreeShipping.toFixed(2)}</strong> more for FREE Shipping</span>
                )}
              </span>
              <span>{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full bg-amber-200/70 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-amber-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressToFreeShipping}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                  <ShoppingBag className="w-8 h-8 stroke-1" />
                </div>
                <h4 className="font-bold text-base text-stone-800">Your cart is empty</h4>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Explore our heavyweight streetwear hoodies, structured snapbacks, and custom embroidered patches.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigate('shop');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-stone-900 text-amber-400 text-xs font-bold hover:bg-stone-800 transition cursor-pointer"
                >
                  Browse Catalog
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex gap-3.5 p-3 rounded-xl border border-stone-200 bg-white hover:border-stone-300 transition"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 object-cover rounded-lg bg-stone-100 shrink-0 border border-stone-100"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h5 className="font-bold text-xs text-stone-900 line-clamp-1">
                        {item.product.title}
                      </h5>
                      <div className="text-[11px] text-stone-500 mt-0.5 space-x-2">
                        {item.variant.size && <span>Size: <strong className="text-stone-700">{item.variant.size}</strong></span>}
                        {item.variant.color && <span>• {item.variant.color}</span>}
                      </div>
                      <div className="text-xs font-mono font-bold text-stone-900 mt-1">
                        ${item.unitPrice.toFixed(2)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          className="p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold text-stone-800 min-w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          className="p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="text-stone-400 hover:text-rose-600 p-1 transition cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Inquiry */}
          {items.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3.5">
              {/* Batch Summary */}
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Selected Items:</span>
                  <span className="font-semibold text-stone-900">{itemCount} items</span>
                </div>
                <div className="flex justify-between">
                  <span>Production Status:</span>
                  <span className="font-semibold text-emerald-700">Contract Ready</span>
                </div>
              </div>

              {/* Inquiry Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigate('custom-quote');
                  }}
                  className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Scissors className="w-4 h-4" />
                  <span>Request Digitizing &amp; Decorating Quote</span>
                </button>

                <a
                  href={`https://wa.me/923172868938?text=Hi%20The%20Aurora%20Custom%20Digitizers!%20I%20have%20${itemCount}%20items%20in%20my%20batch%20and%20want%20to%20place%20an%20order.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Inquire via WhatsApp (03172868938)</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
