'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useOrder, OrderStatus, PlacedOrder } from '@/lib/order-context';
import { formatPrice, cn } from '@/lib/utils';

// ─── Status stepper config ────────────────────────────────────────────────────

const STEPS: { status: OrderStatus; label: string; sub: string; icon: React.ReactNode }[] = [
  {
    status: 'placed',
    label: 'Order Placed',
    sub: 'We received your order',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    status: 'confirmed',
    label: 'Confirmed',
    sub: 'Kitchen accepted your order',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  {
    status: 'preparing',
    label: 'Preparing',
    sub: 'Chefs are cooking your meal',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
  },
  {
    status: 'out-for-delivery',
    label: 'Out for Delivery',
    sub: 'On the way to your address',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1" />
      </svg>
    ),
  },
  {
    status: 'delivered',
    label: 'Delivered',
    sub: 'Enjoy your meal!',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

const STATUS_ORDER: OrderStatus[] = ['placed', 'confirmed', 'preparing', 'out-for-delivery', 'delivered'];

// Simulated auto-advance delays (ms) for demo purposes
const AUTO_ADVANCE_DELAYS: Record<OrderStatus, number | null> = {
  placed: 3000,
  confirmed: 6000,
  preparing: 12000,
  'out-for-delivery': 18000,
  delivered: null,
};

// ─── Status Stepper ──────────────────────────────────────────────────────────

function StatusStepper({ currentStatus }: { currentStatus: OrderStatus }) {
  const currentIdx = STATUS_ORDER.indexOf(currentStatus);

  return (
    <div className="relative">
      {/* Connecting line */}
      <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-neutral-200 hidden sm:block" aria-hidden="true" />

      <div className="space-y-0">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < currentIdx;
          const isActive = idx === currentIdx;
          const isPending = idx > currentIdx;

          return (
            <div
              key={step.status}
              className={cn(
                'relative flex items-start gap-4 py-4 sm:py-5 sm:pl-2',
                idx < STEPS.length - 1 && 'border-b border-neutral-100 sm:border-0',
              )}
            >
              {/* Circle */}
              <div
                className={cn(
                  'relative z-10 flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-all duration-500',
                  isCompleted && 'bg-green-500 text-white',
                  isActive && 'bg-amber-600 text-white ring-4 ring-amber-100',
                  isPending && 'bg-neutral-100 text-neutral-400 border-2 border-neutral-200',
                )}
                aria-label={isCompleted ? `${step.label} (done)` : isActive ? `${step.label} (current)` : `${step.label} (pending)`}
              >
                {isCompleted ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.icon
                )}
              </div>

              {/* Text */}
              <div className="pt-1.5">
                <p className={cn(
                  'text-sm font-semibold leading-tight',
                  isActive && 'text-amber-700',
                  isCompleted && 'text-neutral-600',
                  isPending && 'text-neutral-400',
                )}>
                  {step.label}
                  {isActive && (
                    <span className="ml-2 inline-flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse inline-block" />
                      Now
                    </span>
                  )}
                </p>
                <p className={cn('text-xs mt-0.5', isActive ? 'text-neutral-600' : 'text-neutral-400')}>
                  {step.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Not Found ────────────────────────────────────────────────────────────────

function OrderNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-sm px-6">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="font-display text-xl font-semibold text-neutral-900 mb-2">Order not found</h2>
        <p className="text-sm text-neutral-500 mb-6">This order doesn't exist or may have been cleared.</p>
        <Link href="/menu" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
          Back to Menu
        </Link>
      </div>
    </div>
  );
}

// ─── Delivery Time Helper ─────────────────────────────────────────────────────

function formatDeliveryTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

// ─── Payment Method Label ─────────────────────────────────────────────────────

const PAYMENT_LABELS: Record<string, string> = {
  card: 'Credit / Debit Card',
  upi: 'UPI',
  cod: 'Cash on Delivery',
};

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrder, advanceStatus } = useOrder();

  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);

  // Hydrate from context (localStorage) on client
  useEffect(() => {
    setOrder(getOrder(orderId) ?? null);
  }, [orderId, getOrder]);

  // Auto-advance status for demo realism
  useEffect(() => {
    if (!order) return;
    const delay = AUTO_ADVANCE_DELAYS[order.status];
    if (delay == null) return;
    const timer = setTimeout(() => {
      advanceStatus(orderId);
      setOrder((prev) =>
        prev ? { ...prev, status: STATUS_ORDER[STATUS_ORDER.indexOf(prev.status) + 1] } : prev,
      );
    }, delay);
    return () => clearTimeout(timer);
  }, [order?.status, orderId, advanceStatus]);

  if (order === undefined) {
    // Still hydrating
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <svg className="animate-spin h-8 w-8 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      </div>
    );
  }

  if (!order) return <OrderNotFound />;

  const isDelivered = order.status === 'delivered';

  return (
    <div className="min-h-screen bg-neutral-50 pb-12">
      {/* Success banner */}
      <div className={cn('py-8 text-center transition-colors', isDelivered ? 'bg-green-600' : 'bg-amber-600')}>
        <div className="container-custom">
          <div className={cn('w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3', isDelivered ? 'bg-green-500' : 'bg-amber-500')}>
            {isDelivered ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-white">
            {isDelivered ? 'Order Delivered!' : 'Order Confirmed!'}
          </h1>
          <p className="text-amber-100 mt-1 text-sm">
            Order <strong className="text-white font-bold">{order.id}</strong>
            {!isDelivered && (
              <> · Estimated delivery by <strong className="text-white font-bold">{formatDeliveryTime(order.estimatedDeliveryAt)}</strong></>
            )}
          </p>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Stepper + address */}
          <div className="lg:col-span-2 space-y-6">

            {/* Status tracker */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h2 className="font-display font-semibold text-lg text-neutral-900 mb-1">Live Order Tracking</h2>
              <p className="text-xs text-neutral-400 mb-6">
                Status updates automatically — refresh if needed
              </p>
              <StatusStepper currentStatus={order.status} />
            </div>

            {/* Delivery address */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h2 className="font-display font-semibold text-lg text-neutral-900 mb-4">Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Delivering to</p>
                  <p className="text-sm font-medium text-neutral-900">
                    {order.form.firstName} {order.form.lastName}
                  </p>
                  <p className="text-sm text-neutral-600 mt-0.5">{order.form.addressLine1}</p>
                  {order.form.addressLine2 && <p className="text-sm text-neutral-600">{order.form.addressLine2}</p>}
                  <p className="text-sm text-neutral-600">{order.form.city}, {order.form.state} – {order.form.pincode}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Contact</p>
                  <p className="text-sm text-neutral-700">{order.form.phone}</p>
                  <p className="text-sm text-neutral-700">{order.form.email}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Payment</p>
                  <p className="text-sm text-neutral-700">{PAYMENT_LABELS[order.form.paymentMethod] ?? order.form.paymentMethod}</p>
                </div>
                {order.form.deliveryInstructions && (
                  <div>
                    <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Delivery Note</p>
                    <p className="text-sm text-neutral-600 italic">"{order.form.deliveryInstructions}"</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Order summary */}
          <aside className="lg:col-span-1 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h2 className="font-display font-semibold text-lg text-neutral-900 mb-5">Your Order</h2>

              <div className="space-y-4 pb-4 border-b border-neutral-100">
                {order.items.map((item) => {
                  const addOnTotal = item.addOns.reduce((s, a) => s + a.price, 0);
                  const lineTotal = (item.menuItem.price + addOnTotal) * item.quantity;
                  return (
                    <div key={item.menuItem.id} className="flex gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
                        <img src={item.menuItem.image} alt={item.menuItem.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <p className="text-sm font-medium text-neutral-900 leading-tight truncate">
                            {item.menuItem.name}
                            {item.quantity > 1 && <span className="text-neutral-400 ml-1">×{item.quantity}</span>}
                          </p>
                          <p className="text-sm font-semibold text-neutral-900 tabular-nums shrink-0">{formatPrice(lineTotal)}</p>
                        </div>
                        <div className="text-xs text-neutral-400 mt-0.5 space-y-0.5">
                          {item.spiceLevel && <p>🌶️ {item.spiceLevel}</p>}
                          {item.addOns.length > 0 && <p>+ {item.addOns.map(a => a.label).join(', ')}</p>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="py-3 space-y-2 text-sm border-b border-neutral-100">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span><span className="tabular-nums">{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery</span>
                  {order.deliveryFee === 0 ? <span className="text-green-600 font-semibold">Free</span> : <span className="tabular-nums">{formatPrice(order.deliveryFee)}</span>}
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Tax</span><span className="tabular-nums">{formatPrice(order.tax)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 font-bold text-neutral-900">
                <span>Total</span>
                <span className="text-lg tabular-nums">{formatPrice(order.total)}</span>
              </div>
            </div>

            <Link
              href="/menu"
              className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition-colors w-full"
            >
              Order Again
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/" className="flex items-center justify-center text-sm text-neutral-500 hover:text-neutral-700 font-medium py-2 transition-colors">
              Back to Home
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
