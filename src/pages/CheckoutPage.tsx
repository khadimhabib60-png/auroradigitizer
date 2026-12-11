import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { api } from '../services/api';
import { ShippingAddress, Order } from '../types';
import {
  CreditCard,
  Lock,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Tag,
  ArrowRight,
  ShoppingBag,
  PackageCheck,
  ChevronLeft
} from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (view: string, param?: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { items, subtotal, discount, discountAmount, discountCode, total, clearCart } = useCart();
  const { showToast } = useNotification();

  // Shipping Form State
  const [shipping, setShipping] = useState<ShippingAddress>({
    fullName: user?.name || '',
    company: user?.company || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: 'TX',
    postalCode: '',
    country: 'United States',
    phone: user?.phone || ''
  });

  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'priority' | 'overnight'>('standard');
  const [notes, setNotes] = useState('');

  // Payment mock state
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Shipping rate calculation
  const shippingRates = {
    standard: subtotal >= 75 ? 0 : 7.99,
    priority: 14.99,
    overnight: 29.99
  };
  const activeShippingCost = shippingRates[shippingMethod];
  const finalTotal = subtotal - discountAmount + activeShippingCost;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!shipping.fullName || !shipping.addressLine1 || !shipping.city || !shipping.postalCode) {
      showToast({
        type: 'error',
        title: 'Incomplete Address',
        message: 'Please fill out all required shipping fields.'
      });
      return;
    }

    if (!customerEmail) {
      showToast({
        type: 'error',
        title: 'Email Required',
        message: 'Please provide an email address for order confirmation.'
      });
      return;
    }

    setIsProcessing(true);
    try {
      const orderData: Partial<Order> = {
        user_id: user?.id || 'usr-guest',
        customerEmail,
        customerName: shipping.fullName,
        items: items.map(item => ({
          productId: item.productId,
          productTitle: item.product.title,
          variantId: item.variantId,
          variantName: `${item.variant.size || ''} ${item.variant.color || ''}`.trim(),
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          image: item.product.images[0]
        })),
        subtotal,
        discountAmount,
        discountCode,
        shippingCost: activeShippingCost,
        taxAmount: 0,
        total: finalTotal,
        paymentStatus: 'paid',
        paymentMethod: 'stripe_card',
        fulfillmentStatus: 'processing',
        shippingAddress: shipping,
        notes
      };

      const created = await api.createOrder(orderData);
      setCompletedOrder(created);
      clearCart();

      showToast({
        type: 'email',
        title: 'Order Placed Successfully!',
        message: `Order #${created.id} confirmed. Tracking confirmation sent to ${customerEmail}.`
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Checkout Error',
        message: err.message || 'Payment processing failed. Please try again.'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // If order was just placed, display the success receipt
  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-8">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
          <PackageCheck className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Payment Confirmed via Stripe
          </span>
          <h1 className="font-display text-3xl font-extrabold text-stone-900">
            Thank You For Your Order!
          </h1>
          <p className="text-xs text-stone-600">
            Order <strong className="font-mono text-stone-900">#{completedOrder.id}</strong> has been registered and is being prepared for fulfillment in our Dallas facility.
          </p>
        </div>

        {/* Order Receipt Box */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 text-left space-y-4 shadow-xs">
          <div className="flex justify-between border-b border-stone-200 pb-3 text-xs">
            <div>
              <span className="text-stone-500">Sent Confirmation To:</span>
              <div className="font-bold text-stone-900">{completedOrder.customerEmail}</div>
            </div>
            <div className="text-right">
              <span className="text-stone-500">Total Charged:</span>
              <div className="font-mono font-bold text-stone-900">${completedOrder.total.toFixed(2)}</div>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-stone-700">Order Items</div>
            {completedOrder.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs py-1.5 border-b border-stone-100 last:border-0">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.productTitle} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded-lg bg-stone-100" />
                  <div>
                    <div className="font-bold text-stone-900">{item.productTitle}</div>
                    <div className="text-stone-500 text-[11px]">{item.variantName} x {item.quantity}</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-stone-900">${(item.unitPrice * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-xs text-stone-500">
            <strong>Shipping Destination:</strong> {completedOrder.shippingAddress.addressLine1}, {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state} {completedOrder.shippingAddress.postalCode}
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('account')}
            className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-amber-400 font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
          >
            View in My Account &amp; Order Tracker
          </button>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="px-6 py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl transition cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // If cart is empty
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
        <h2 className="text-xl font-bold text-stone-800">Your Cart is Empty</h2>
        <p className="text-xs text-stone-500">
          Add some contract blanks, hoodies, or patches to your cart before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="px-5 py-2.5 bg-amber-600 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
        >
          Browse Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-5">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="text-xs text-stone-500 hover:text-stone-900 font-semibold flex items-center gap-1 mb-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Return to Shopping</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
            Secure Stripe Checkout
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>256-bit TLS Encrypted</span>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Shipping & Payment form */}
        <div className="lg:col-span-7 space-y-8">
          {/* Section 1: Contact & Shipping Details */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
            <h3 className="font-display font-bold text-base text-stone-900 flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-700" />
              <span>1. Shipping Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="font-semibold text-stone-700 block mb-1">Email for Tracking Updates *</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@business.com"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">Recipient Full Name *</label>
                <input
                  type="text"
                  required
                  value={shipping.fullName}
                  onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                  placeholder="Sarah Jenkins"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">Company / Brand (Optional)</label>
                <input
                  type="text"
                  value={shipping.company}
                  onChange={(e) => setShipping({ ...shipping, company: e.target.value })}
                  placeholder="Dallas Screenprint Co."
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-stone-700 block mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={shipping.addressLine1}
                  onChange={(e) => setShipping({ ...shipping, addressLine1: e.target.value })}
                  placeholder="1234 Industrial Blvd, Suite 200"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={shipping.city}
                  onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  placeholder="Dallas"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    placeholder="TX"
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1">Postal Code *</label>
                  <input
                    type="text"
                    required
                    value={shipping.postalCode}
                    onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                    placeholder="75201"
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2.5 text-xs text-stone-900 font-mono focus:outline-hidden focus:border-amber-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Speed Options */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-3">
            <h3 className="font-display font-bold text-base text-stone-900">
              2. Shipping Delivery Option
            </h3>
            <div className="space-y-2">
              <label
                className={`p-3.5 rounded-2xl border transition flex items-center justify-between cursor-pointer text-xs ${
                  shippingMethod === 'standard'
                    ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-500/20'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping_method"
                    checked={shippingMethod === 'standard'}
                    onChange={() => setShippingMethod('standard')}
                    className="accent-amber-600"
                  />
                  <div>
                    <div className="font-bold text-stone-900">US Standard Ground (3-5 Business Days)</div>
                    <div className="text-[11px] text-stone-500">Fulfilled from Dallas TX fulfillment center</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-stone-900">
                  {subtotal >= 75 ? <span className="text-emerald-700">FREE</span> : '$7.99'}
                </div>
              </label>

              <label
                className={`p-3.5 rounded-2xl border transition flex items-center justify-between cursor-pointer text-xs ${
                  shippingMethod === 'priority'
                    ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-500/20'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping_method"
                    checked={shippingMethod === 'priority'}
                    onChange={() => setShippingMethod('priority')}
                    className="accent-amber-600"
                  />
                  <div>
                    <div className="font-bold text-stone-900">US Priority Air (2 Business Days)</div>
                    <div className="text-[11px] text-stone-500">Expedited air transit via FedEx/UPS</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-stone-900">$14.99</div>
              </label>

              <label
                className={`p-3.5 rounded-2xl border transition flex items-center justify-between cursor-pointer text-xs ${
                  shippingMethod === 'overnight'
                    ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-500/20'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping_method"
                    checked={shippingMethod === 'overnight'}
                    onChange={() => setShippingMethod('overnight')}
                    className="accent-amber-600"
                  />
                  <div>
                    <div className="font-bold text-stone-900">US Overnight Express (Next Day 10:30 AM)</div>
                    <div className="text-[11px] text-stone-500">Guaranteed next morning delivery</div>
                  </div>
                </div>
                <div className="font-mono font-bold text-stone-900">$29.99</div>
              </label>
            </div>
          </div>

          {/* Section 3: Payment (Stripe Mocked Elements) */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-stone-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-700" />
                <span>3. Payment Information</span>
              </h3>
              <span className="text-[11px] text-stone-400 font-mono">Stripe Test Mode</span>
            </div>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 text-xs">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 font-mono focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1">Expiration (MM/YY)</label>
                  <input
                    type="text"
                    value={cardExp}
                    onChange={(e) => setCardExp(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2.5 text-xs text-stone-900 font-mono focus:outline-hidden focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1">Security CVC</label>
                  <input
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2.5 text-xs text-stone-900 font-mono focus:outline-hidden focus:border-amber-600"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Pay Action */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-5">
            <h3 className="font-display font-bold text-base text-stone-900 border-b border-stone-200 pb-3">
              Order Summary ({items.length} items)
            </h3>

            {/* Items list */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-3 text-xs">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded-lg bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-stone-900 truncate">{item.product.title}</div>
                    <div className="text-[11px] text-stone-500">
                      {item.variant.size || item.variant.color} • Qty: {item.quantity}
                    </div>
                  </div>
                  <div className="font-mono font-bold text-stone-900">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs border-t border-stone-200 pt-3 text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono font-semibold text-stone-900">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount ({discountCode}):</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping ({shippingMethod}):</span>
                <span className="font-mono font-semibold text-stone-900">
                  {activeShippingCost === 0 ? <span className="text-emerald-700 font-bold">FREE</span> : `$${activeShippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-extrabold text-stone-900">
                <span>Total Due:</span>
                <span className="font-mono text-xl text-amber-900">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{isProcessing ? 'Authorizing Payment...' : `Pay $${finalTotal.toFixed(2)} with Stripe`}</span>
            </button>

            <div className="text-[11px] text-stone-400 text-center">
              By placing this order you agree to ThreadCraft's commercial apparel fulfillment terms.
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
