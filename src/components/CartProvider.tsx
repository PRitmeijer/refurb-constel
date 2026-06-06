'use client';

import React, { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react';
import { Laptop } from '@/data/laptops';

export interface CartItem {
  product: Laptop;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Laptop; quantity?: number }
  | { type: 'REMOVE_ITEM'; slug: string }
  | { type: 'UPDATE_QUANTITY'; slug: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; items: CartItem[] };

export interface CartNotification {
  product: Laptop;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (product: Laptop, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  notification: CartNotification | null;
  notifyCartAdd: (product: Laptop, quantity: number) => void;
  dismissNotification: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const qty = action.quantity ?? 1;
      const existing = state.items.find((i) => i.product.slug === action.product.slug);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.slug === action.product.slug
              ? { ...i, quantity: i.quantity + qty }
              : i
          ),
        };
      }
      return { items: [...state.items, { product: action.product, quantity: qty }] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((i) => i.product.slug !== action.slug) };
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) {
        return { items: state.items.filter((i) => i.product.slug !== action.slug) };
      }
      return {
        items: state.items.map((i) =>
          i.product.slug === action.slug ? { ...i, quantity: action.quantity } : i
        ),
      };
    case 'CLEAR_CART':
      return { items: [] };
    case 'LOAD_CART':
      return { items: action.items };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [notification, setNotification] = useState<CartNotification | null>(null);
  const dismissTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('rd-cart');
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[];
        dispatch({ type: 'LOAD_CART', items: parsed });
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('rd-cart', JSON.stringify(state.items));
  }, [state.items]);

  const addItem = useCallback((product: Laptop, quantity = 1) =>
    dispatch({ type: 'ADD_ITEM', product, quantity }), []);
  const removeItem = useCallback((slug: string) => dispatch({ type: 'REMOVE_ITEM', slug }), []);
  const updateQuantity = useCallback((slug: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QUANTITY', slug, quantity }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);

  const dismissNotification = useCallback(() => setNotification(null), []);

  const notifyCartAdd = useCallback((product: Laptop, quantity: number) => {
    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    setNotification({ product, quantity });
    dismissTimerRef.current = setTimeout(() => setNotification(null), 3500);
  }, []);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        notification,
        notifyCartAdd,
        dismissNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
