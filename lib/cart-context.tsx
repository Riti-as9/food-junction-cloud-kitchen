'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { MenuItem } from '@/types';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface CartLineItem {
  menuItem: MenuItem;
  quantity: number;
  spiceLevel?: 'mild' | 'medium' | 'hot' | 'extra-hot';
  addOns: AddOn[];
  specialInstructions?: string;
}

export interface AddOn {
  id: string;
  label: string;
  price: number; // cents
}

interface CartState {
  items: CartLineItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartLineItem }
  | { type: 'REMOVE_ITEM'; payload: string } // menuItem.id
  | { type: 'UPDATE_QTY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' };

interface CartContextValue {
  items: CartLineItem[];
  totalItems: number;
  subtotal: number; // cents
  addItem: (item: CartLineItem) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, quantity: number) => void;
  clearCart: () => void;
}

// ─── Reducer ────────────────────────────────────────────────────────────────

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.findIndex(
        (i) => i.menuItem.id === action.payload.menuItem.id
      );
      if (existing !== -1) {
        const updated = [...state.items];
        updated[existing] = {
          ...updated[existing],
          quantity: updated[existing].quantity + action.payload.quantity,
        };
        return { items: updated };
      }
      return { items: [...state.items, action.payload] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((i) => i.menuItem.id !== action.payload) };
    case 'UPDATE_QTY': {
      if (action.payload.quantity <= 0) {
        return { items: state.items.filter((i) => i.menuItem.id !== action.payload.id) };
      }
      return {
        items: state.items.map((i) =>
          i.menuItem.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, () => {
    if (typeof window === 'undefined') return { items: [] };
    try {
      const stored = localStorage.getItem('foodJunction_cart');
      return stored ? JSON.parse(stored) : { items: [] };
    } catch {
      return { items: [] };
    }
  });

  // Persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('foodJunction_cart', JSON.stringify(state));
    } catch {
      // storage unavailable — silent fail
    }
  }, [state]);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);

  const subtotal = state.items.reduce((sum, i) => {
    const addOnTotal = i.addOns.reduce((a, b) => a + b.price, 0);
    return sum + (i.menuItem.price + addOnTotal) * i.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalItems,
        subtotal,
        addItem: (item) => dispatch({ type: 'ADD_ITEM', payload: item }),
        removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
        updateQty: (id, quantity) =>
          dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
