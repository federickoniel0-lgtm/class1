import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, NicotineStrength, Product } from '../types/store';
import {
  calculateUkVatBreakdown,
  FREE_UK_SHIPPING_THRESHOLD,
  STANDARD_UK_SHIPPING_GBP,
} from '../utils/currency';

const CART_STORAGE_KEY = 'uvapecart_bag_v1';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    product: Product,
    flavour: string,
    nicotineStrength: NicotineStrength,
    quantity?: number,
  ) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotalGbp: number;
  shippingGbp: number;
  totalGbp: number;
  amountToFreeShipping: number;
  freeShippingProgressPct: number;
  vatBreakdown: { net: number; vat: number; gross: number };
  hasNicotineItems: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (
      product: Product,
      flavour: string,
      nicotineStrength: NicotineStrength,
      quantity = 1,
    ) => {
      const key = `${product.id}__${flavour}__${nicotineStrength}`;
      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            category: product.category,
            priceGbp: product.priceGbp,
            image: product.image,
            alt: product.alt,
            flavour,
            nicotineStrength,
            quantity,
            containsNicotine: product.containsNicotine && nicotineStrength !== '0mg',
          },
        ];
      });
      setIsDrawerOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const computed = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalGbp = items.reduce((sum, item) => sum + item.priceGbp * item.quantity, 0);
    const shippingGbp =
      subtotalGbp === 0 || subtotalGbp >= FREE_UK_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_UK_SHIPPING_GBP;
    const totalGbp = subtotalGbp + shippingGbp;
    const amountToFreeShipping = Math.max(0, FREE_UK_SHIPPING_THRESHOLD - subtotalGbp);
    const freeShippingProgressPct = Math.min(
      100,
      Math.round((subtotalGbp / FREE_UK_SHIPPING_THRESHOLD) * 100),
    );
    const vatBreakdown = calculateUkVatBreakdown(subtotalGbp);
    const hasNicotineItems = items.some((item) => item.containsNicotine);

    return {
      totalItems,
      subtotalGbp,
      shippingGbp,
      totalGbp,
      amountToFreeShipping,
      freeShippingProgressPct,
      vatBreakdown,
      hasNicotineItems,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        ...computed,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
