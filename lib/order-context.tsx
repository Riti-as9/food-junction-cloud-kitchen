'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartLineItem } from '@/lib/cart-context';

// ─── Types ────────────────────────────────────────────────────────────────────

export type PaymentMethod = 'card' | 'upi' | 'cod';

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'out-for-delivery'
  | 'delivered';

export interface CheckoutFormData {
  // Contact
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  // Delivery address
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  deliveryInstructions: string;
  // Payment
  paymentMethod: PaymentMethod;
  // Card fields (UI only, never sent anywhere)
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  cardName: string;
  // UPI
  upiId: string;
  // Order notes
  orderNotes: string;
}

export interface PlacedOrder {
  id: string;
  items: CartLineItem[];
  subtotal: number;       // cents
  deliveryFee: number;    // cents
  tax: number;            // cents
  total: number;          // cents
  status: OrderStatus;
  placedAt: string;       // ISO string — survives JSON serialisation
  estimatedDeliveryAt: string; // ISO string
  form: CheckoutFormData;
}

// ─── Reducer ─────────────────────────────────────────────────────────────────

interface OrderState {
  orders: PlacedOrder[];
  activeOrderId: string | null;
}

type OrderAction =
  | { type: 'PLACE_ORDER'; payload: PlacedOrder }
  | { type: 'SET_ACTIVE'; payload: string }
  | { type: 'ADVANCE_STATUS'; payload: string };

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'PLACE_ORDER':
      return {
        orders: [action.payload, ...state.orders],
        activeOrderId: action.payload.id,
      };
    case 'SET_ACTIVE':
      return { ...state, activeOrderId: action.payload };
    case 'ADVANCE_STATUS': {
      const progression: OrderStatus[] = [
        'placed',
        'confirmed',
        'preparing',
        'out-for-delivery',
        'delivered',
      ];
      return {
        ...state,
        orders: state.orders.map((o) => {
          if (o.id !== action.payload) return o;
          const idx = progression.indexOf(o.status);
          const next = progression[Math.min(idx + 1, progression.length - 1)];
          return { ...o, status: next };
        }),
      };
    }
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface OrderContextValue {
  orders: PlacedOrder[];
  activeOrder: PlacedOrder | null;
  placeOrder: (order: PlacedOrder) => void;
  getOrder: (id: string) => PlacedOrder | undefined;
  advanceStatus: (id: string) => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

const STORAGE_KEY = 'foodJunction_orders';

function loadFromStorage(): OrderState {
  if (typeof window === 'undefined') return { orders: [], activeOrderId: null };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { orders: [], activeOrderId: null };
  } catch {
    return { orders: [], activeOrderId: null };
  }
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, undefined, loadFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable — silent fail
    }
  }, [state]);

  const activeOrder =
    state.orders.find((o) => o.id === state.activeOrderId) ?? null;

  return (
    <OrderContext.Provider
      value={{
        orders: state.orders,
        activeOrder,
        placeOrder: (order) => dispatch({ type: 'PLACE_ORDER', payload: order }),
        getOrder: (id) => state.orders.find((o) => o.id === id),
        advanceStatus: (id) => dispatch({ type: 'ADVANCE_STATUS', payload: id }),
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used within OrderProvider');
  return ctx;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Generate a human-readable order ID like FF-2847 */
export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `FF-${num}`;
}
