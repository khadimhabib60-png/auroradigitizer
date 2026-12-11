import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductVariant, Discount } from '../types';
import { api } from '../services/api';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discount: Discount | null;
  discountAmount: number;
  discountCode: string;
  shippingCost: number;
  tax: number;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  applyDiscount: (code: string) => Promise<{ success: boolean; message: string }>;
  removeDiscount: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tc_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [discount, setDiscount] = useState<Discount | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [discountCode, setDiscountCode] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('tc_cart', JSON.stringify(items));
  }, [items]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  // Recalculate discount if items change
  useEffect(() => {
    if (discount) {
      if (discount.minOrderAmount && subtotal < discount.minOrderAmount) {
        setDiscount(null);
        setDiscountAmount(0);
        setDiscountCode('');
      } else {
        const amt = discount.type === 'percent'
          ? (subtotal * (discount.value / 100))
          : Math.min(discount.value, subtotal);
        setDiscountAmount(Number(amt.toFixed(2)));
      }
    } else {
      setDiscountAmount(0);
    }
  }, [subtotal, discount]);

  // Shipping policy: Free shipping over $75, otherwise $7.95
  const shippingCost = subtotal > 75 || subtotal === 0 ? 0 : 7.95;
  // Estimated Texas state/local sales tax 7.25%
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = Number((taxableAmount * 0.0725).toFixed(2));
  const total = Number((taxableAmount + shippingCost + tax).toFixed(2));

  const addItem = (product: Product, variant: ProductVariant, quantity = 1) => {
    setItems(prev => {
      const existingIdx = prev.findIndex(item => item.variantId === variant.id);
      const unitPrice = product.price + (variant.priceModifier || 0);

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          productId: product.id,
          product,
          variantId: variant.id,
          variant,
          quantity,
          unitPrice
        }
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(variantId);
      return;
    }
    setItems(prev => prev.map(item => item.variantId === variantId ? { ...item, quantity } : item));
  };

  const removeItem = (variantId: string) => {
    setItems(prev => prev.filter(item => item.variantId !== variantId));
  };

  const clearCart = () => {
    setItems([]);
    setDiscount(null);
    setDiscountAmount(0);
    setDiscountCode('');
  };

  const applyDiscount = async (code: string) => {
    if (!code.trim()) return { success: false, message: 'Please enter a code' };
    try {
      const res = await api.validateDiscount(code.trim(), subtotal);
      if (res.valid && res.discount) {
        setDiscount(res.discount);
        setDiscountCode(res.discount.code);
        setDiscountAmount(res.discountAmount || 0);
        return {
          success: true,
          message: `Code ${res.discount.code} applied! Saved $${(res.discountAmount || 0).toFixed(2)}`
        };
      } else {
        return { success: false, message: res.error || 'Invalid promo code' };
      }
    } catch {
      return { success: false, message: 'Could not validate promo code' };
    }
  };

  const removeDiscount = () => {
    setDiscount(null);
    setDiscountAmount(0);
    setDiscountCode('');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        discountAmount,
        discountCode,
        shippingCost,
        tax,
        total,
        isCartOpen,
        setIsCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyDiscount,
        removeDiscount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
