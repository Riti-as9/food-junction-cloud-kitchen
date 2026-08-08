'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/utils';
import { DietaryBadge } from '@/components/ui/Badge';
import { DELIVERY_CONFIG } from '@/lib/constants';

// ─── Icons ────────────────────────────────────────────────────────────────────

function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

// ─── Quantity Stepper ─────────────────────────────────────────────────────────

function QtyStepper({ value, onDec, onInc }: { value: number; onDec: () => void; onInc: () => void }) {
  return (
    <div className="inline-flex items-center border border-neutral-200 rounded-lg overflow-hidden">
      <button
        onClick={onDec}
        className="w-11 h-11 flex items-center justify-center text-neutral-500 hover:bg-neutral-100 active:bg-neutral-200 transition-colors"
        aria-label="Decrease quantity"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
        </svg>
      </button>
      <span className="w-9 text-center text-sm font-semibold text-neutral-900 tabular-nums">{value}</span>
      <button
        onClick={onInc}
        className="w-11 h-11 flex items-center justify-center text-neutral-500 hover:bg-neutral-100 active:bg-neutral-200 transition-colors"
        aria-label="Increase quantity"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}

// ─── Free-delivery progress bar ───────────────────────────────────────────────

function DeliveryProgressBar({ subtotal }: { subtotal: number }) {
  const threshold = DELIVERY_CONFIG.freeDeliveryThreshold;
  if (subtotal >= threshold) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-green-700 font-medium">
        <span className="text-base">🎉</span>
        You've unlocked free delivery!
      </div>
    );
  }
  const remaining = threshold - subtotal;
  const pct = Math.min((subtotal / threshold) * 100, 100);
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 space-y-2">
      <p className="text-sm text-amber-800">
        Add <span className="font-semibold">{formatPrice(remaining)}</span> more for free delivery
      </p>
      <div className="h-1.5 bg-amber-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-amber-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ─── Empty Cart ───────────────────────────────────────────────────────────────

function EmptyCart() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16">
      <div className="text-center max-w-sm px-6">
        <div className="w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-display font-semibold text-neutral-900 mb-3">Your cart is empty</h1>
        <p className="text-neutral-500 text-sm leading-relaxed mb-8">
          Looks like you haven't added anything yet. Browse our menu and find something delicious.
        </p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Browse Menu
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CartPage() {
  const { items, subtotal, totalItems, updateQty, removeItem } = useCart();
  const router = useRouter();

  const deliveryFee = subtotal >= DELIVERY_CONFIG.freeDeliveryThreshold ? 0 : DELIVERY_CONFIG.deliveryFee;
  const tax = Math.round(subtotal * DELIVERY_CONFIG.taxRate);
  const total = subtotal + deliveryFee + tax;
  const belowMinimum = subtotal < DELIVERY_CONFIG.minimumOrder;

  // Longest prep time across items drives the estimate
  const maxPrepTime = items.reduce(
    (max, i) => Math.max(max, i.menuItem.preparationTime),
    DELIVERY_CONFIG.estimatedPrepTime
  );
  const totalEstimate = maxPrepTime + DELIVERY_CONFIG.estimatedDeliveryTime;

  if (items.length === 0) return <EmptyCart />;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page heading */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900">
                Your Cart
              </h1>
              <p className="text-sm text-neutral-500 mt-0.5">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
            </div>
            <Link
              href="/menu"
              className="hidden sm:flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-700 font-medium transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Continue shopping
            </Link>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Left: Line items ── */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const addOnTotal = item.addOns.reduce((s, a) => s + a.price, 0);
              const lineTotal = (item.menuItem.price + addOnTotal) * item.quantity;

              return (
                <article
                  key={item.menuItem.id}
                  className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 sm:p-5 transition-shadow hover:shadow-md"
                >
                  <div className="flex gap-4">
                    {/* Thumbnail */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-semibold text-base sm:text-lg text-neutral-900 leading-snug">
                          {item.menuItem.name}
                        </h3>
                        <button
                          onClick={() => removeItem(item.menuItem.id)}
                          className="shrink-0 p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                          aria-label={`Remove ${item.menuItem.name}`}
                        >
                          <TrashIcon />
                        </button>
                      </div>

                      {/* Dietary */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.menuItem.dietary.map((tag) => (
                          <DietaryBadge key={tag} tag={tag} />
                        ))}
                      </div>

                      {/* Customisations */}
                      <div className="mt-1.5 space-y-0.5">
                        {item.spiceLevel && (
                          <p className="text-xs text-neutral-500">
                            🌶️ {item.spiceLevel.charAt(0).toUpperCase() + item.spiceLevel.slice(1).replace('-', ' ')} spice
                          </p>
                        )}
                        {item.addOns.length > 0 && (
                          <p className="text-xs text-neutral-500">
                            + {item.addOns.map((a) => a.label).join(', ')}
                          </p>
                        )}
                        {item.specialInstructions && (
                          <p className="text-xs text-neutral-400 italic">
                            "{item.specialInstructions}"
                          </p>
                        )}
                      </div>

                      {/* Qty + price row */}
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <QtyStepper
                          value={item.quantity}
                          onDec={() => updateQty(item.menuItem.id, item.quantity - 1)}
                          onInc={() => updateQty(item.menuItem.id, Math.min(10, item.quantity + 1))}
                        />
                        <div className="text-right">
                          {item.quantity > 1 && (
                            <p className="text-xs text-neutral-400 tabular-nums">
                              {formatPrice(item.menuItem.price + addOnTotal)} × {item.quantity}
                            </p>
                          )}
                          <p className="text-base font-bold text-neutral-900 tabular-nums">
                            {formatPrice(lineTotal)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Mobile continue link */}
            <Link
              href="/menu"
              className="sm:hidden flex items-center justify-center gap-1.5 text-sm text-amber-600 hover:text-amber-700 font-medium py-2 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Add more items
            </Link>
          </div>

          {/* ── Right: Order summary ── */}
          <aside className="lg:col-span-1 space-y-4 lg:sticky lg:top-24">

            {/* Free delivery progress */}
            <DeliveryProgressBar subtotal={subtotal} />

            {/* Summary card */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h2 className="font-display font-semibold text-lg text-neutral-900 mb-5">
                Order Summary
              </h2>

              {/* Line breakdown */}
              <div className="space-y-3 text-sm pb-4 border-b border-neutral-100">
                <div className="flex justify-between">
                  <span className="text-neutral-600">
                    Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                  </span>
                  <span className="font-medium text-neutral-900 tabular-nums">{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-600">Delivery fee</span>
                  {deliveryFee === 0 ? (
                    <span className="font-semibold text-green-600">Free</span>
                  ) : (
                    <span className="font-medium text-neutral-900 tabular-nums">{formatPrice(deliveryFee)}</span>
                  )}
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-600">Taxes &amp; fees (8%)</span>
                  <span className="font-medium text-neutral-900 tabular-nums">{formatPrice(tax)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center pt-4 pb-5">
                <span className="text-base font-bold text-neutral-900">Total</span>
                <span className="text-xl font-bold text-neutral-900 tabular-nums">{formatPrice(total)}</span>
              </div>

              {/* Minimum order warning */}
              {belowMinimum && (
                <div className="mb-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
                  Minimum order is {formatPrice(DELIVERY_CONFIG.minimumOrder)}.
                  Add {formatPrice(DELIVERY_CONFIG.minimumOrder - subtotal)} more to continue.
                </div>
              )}

              {/* CTA */}
              <button
                disabled={belowMinimum}
                onClick={() => router.push('/checkout')}
                className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all duration-150 text-base"
              >
                Proceed to Checkout
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>

              {/* Trust signals */}
              <div className="mt-5 pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-500">
                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <span>Estimated delivery: {totalEstimate}–{totalEstimate + 10} min</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldIcon />
                  <span>Secure checkout · No card details stored</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span>Card, UPI, or Cash on Delivery</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
