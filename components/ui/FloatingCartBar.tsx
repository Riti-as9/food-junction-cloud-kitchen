'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/utils';

// Hide the bar on pages where it's redundant
const HIDDEN_ON = ['/cart', '/checkout', '/order-confirmation'];

export default function FloatingCartBar() {
  const { items, totalItems, subtotal } = useCart();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  // Animate in when items appear
  useEffect(() => {
    if (mounted && totalItems > 0) {
      const t = setTimeout(() => setVisible(true), 50);
      return () => clearTimeout(t);
    } else {
      setVisible(false);
    }
  }, [mounted, totalItems]);

  if (!mounted) return null;

  // Don't render on cart/checkout/confirmation pages
  const isHidden = HIDDEN_ON.some((path) => pathname.startsWith(path));
  if (isHidden || totalItems === 0) return null;

  // Most-recently-added item's image for the avatar stack
  const previewItems = items.slice(-3).reverse();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none"
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      role="region"
      aria-live="polite"
      aria-label={`Cart: ${totalItems} items, ${formatPrice(subtotal)} subtotal`}
    >
      <div
        className={`pointer-events-auto w-full max-w-lg transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <Link
          href="/cart"
          className="flex items-center gap-4 bg-neutral-900 hover:bg-neutral-800 text-white rounded-2xl px-4 py-3.5 shadow-2xl shadow-black/40 transition-colors group"
        >
          {/* Avatar stack */}
          <div className="flex -space-x-2 shrink-0">
            {previewItems.map((item, i) => (
              <div
                key={`${item.menuItem.id}-${i}`}
                className="w-9 h-9 rounded-full border-2 border-neutral-800 overflow-hidden bg-neutral-700 shrink-0"
                style={{ zIndex: previewItems.length - i }}
              >
                <img
                  src={item.menuItem.image}
                  alt={item.menuItem.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Count + subtotal */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold leading-tight">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
            </p>
            <p className="text-xs text-neutral-400 mt-0.5 tabular-nums">
              {formatPrice(subtotal)} subtotal
            </p>
          </div>

          {/* CTA chip */}
          <div className="flex items-center gap-1.5 bg-amber-600 group-hover:bg-amber-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shrink-0">
            View Cart
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </Link>
      </div>
    </div>
  );
}
